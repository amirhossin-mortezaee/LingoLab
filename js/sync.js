/* LingoLab — automatic LAN sync (laptop hub + Android client) */
(function (window) {
  'use strict';
  const LL = (window.LL = window.LL || {});
  const MERGE = window.LLSyncMerge;
  const KEY = 'lingolab.sync';
  const DEVICE_KEY = 'lingolab.device';
  const TICK = 12000;

  let hub = '';
  let hubInfo = null;
  let lastPing = 0;
  let busy = false;
  let timer = 0;
  let lastSync = 0;
  let discovering = false;
  let status = { state: 'idle', text: 'سینک آماده است.', at: 0, hub: '' };

  function readCfg() {
    try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; }
  }
  function writeCfg(c) {
    try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) { /* ignore */ }
  }
  function cfg() {
    const c = readCfg();
    return {
      enabled: c.enabled !== false,
      manual: c.manual || '',
      autoUrl: c.autoUrl || ''
    };
  }
  function deviceId() {
    let id = '';
    try { id = localStorage.getItem(DEVICE_KEY) || ''; } catch (e) { /* ignore */ }
    if (!id) {
      id = 'd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
      try { localStorage.setItem(DEVICE_KEY, id); } catch (e) { /* ignore */ }
    }
    return id;
  }
  function normalize(u) {
    let s = String(u || '').trim();
    if (!s) return '';
    if (!/^https?:\/\//i.test(s)) s = 'http://' + s;
    s = s.replace(/\/+$/, '');
    // `192.168.1.5` should mean the launcher's default port, not :80.
    const hostPart = s.replace(/^https?:\/\//i, '');
    if (!/^\[[^\]]+\](?::\d+)?$/.test(hostPart) && !/^[^/]+:\d+(?:\/|$)/.test(hostPart)) {
      s += ':8123';
    }
    return s;
  }
  function isAndroidApp() { return !!(window.AndroidSync && typeof window.AndroidSync.discover === 'function'); }
  function isWebPage() { return !isAndroidApp() && location.protocol !== 'file:'; }

  function setStatus(state, text, extra) {
    status = { state: state, text: text, at: Date.now(), hub: hub };
    if (extra) status.detail = extra;
    document.dispatchEvent(new CustomEvent('ll-sync-status', { detail: status }));
  }

  function fetchJson(url, opts, ms) {
    opts = opts || {};
    return new Promise(function (resolve, reject) {
      let done = false;
      const t = setTimeout(function () {
        if (done) return;
        done = true;
        reject(new Error('timeout'));
      }, ms || 4500);
      fetch(url, opts).then(function (r) {
        if (!r.ok) throw new Error('http ' + r.status);
        return r.json();
      }).then(function (j) {
        if (done) return;
        done = true;
        clearTimeout(t);
        resolve(j);
      }).catch(function (e) {
        if (done) return;
        done = true;
        clearTimeout(t);
        reject(e);
      });
    });
  }

  function ping(candidate, ms) {
    return fetchJson(candidate + '/api/sync/ping', { cache: 'no-store' }, ms || 2500).then(function (j) {
      if (!j || j.app !== 'lingolab-sync') return false;
      hubInfo = j;
      return true;
    }).catch(function () { return false; });
  }

  function ensureHub() {
    const c = cfg();
    const candidates = [];
    if (c.manual) candidates.push(normalize(c.manual));
    if (!c.manual && isWebPage()) candidates.push(location.origin);
    if (!c.manual && c.autoUrl) candidates.push(normalize(c.autoUrl));
    if (hub && candidates.indexOf(hub) < 0) candidates.unshift(hub);

    return candidates.reduce(function (p, cand) {
      return p.then(function (ok) {
        if (ok) return true;
        return ping(cand).then(function (good) {
          if (good) { hub = cand; lastPing = Date.now(); return true; }
          return false;
        });
      });
    }, Promise.resolve(false)).then(function (ok) {
      if (ok) return true;
      if (isAndroidApp()) {
        // A stale saved address must never stop automatic discovery.
        setStatus('searching', 'در جست‌وجوی لپ‌تاپ در شبکه…');
        discover();
      } else if (!isWebPage()) {
        setStatus('off', 'برای سینک، لینگولب را از روی لپ‌تاپ باز کن.');
      }
      return false;
    });
  }

  function discover() {
    if (!isAndroidApp() || discovering) return;
    discovering = true;
    try { window.AndroidSync.discover(4500); }
    catch (e) { discovering = false; setStatus('error', 'جست‌وجوی لپ‌تاپ انجام نشد.'); }
    setTimeout(function () { discovering = false; }, 5200);
  }

  function appliedBefore(merged) {
    try { return JSON.stringify(merged) === JSON.stringify(LL.Store.s); } catch (e) { return false; }
  }

  function syncNow() {
    if (busy) return Promise.resolve(false);
    if (!cfg().enabled) { setStatus('off', 'سینک خاموش است.'); return Promise.resolve(false); }
    if (!LL.Store || !LL.Store.s) return Promise.resolve(false);
    busy = true;
    setStatus('syncing', 'در حال سینک…');
    return ensureHub().then(function (ok) {
      if (!ok) {
        if (!isAndroidApp()) {
          if (isWebPage()) {
            setStatus('offline', 'سرور سینک پیدا نشد. مطمئن شو پنجره‌ی «لینگولب.cmd» باز است و آدرس فعلی را از آن بردار.');
          } else {
            setStatus('offline', 'لپ‌تاپ در شبکه پیدا نشد. مطمئن شو لینگولب روی لپ‌تاپ باز است و هر دو در یک وای‌فای هستند.');
          }
        } else if (!discovering) {
          setStatus('offline', 'لپ‌تاپ در شبکه پیدا نشد. آدرس دستی را چک کن یا «پیدا کن» را بزن.');
        }
        return false;
      }
      return fetchJson(hub + '/api/sync/push', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ device: deviceId(), state: LL.Store.s, at: new Date().toISOString() })
      }, 8000).then(function (res) {
        if (!res || !res.ok || !res.state) throw new Error('bad sync response');
        if (res.lan || res.client) hubInfo = Object.assign({}, hubInfo || {}, res);
        const merged = MERGE ? MERGE(LL.Store.s, res.state) : res.state;
        if (!appliedBefore(merged)) {
          LL.Store.s = merged;
          LL.Store.save();
          if (LL.UI) LL.UI.refreshTop();
          document.dispatchEvent(new CustomEvent('ll-sync-applied'));
        }
        lastSync = Date.now();
        setStatus('synced', 'سینک شد · ' + new Date(lastSync).toLocaleTimeString('fa-IR'));
        return true;
      });
    }).catch(function (e) {
      setStatus('error', 'سینک نشد؛ اتصال شبکه را چک کن.', e && e.message);
      return false;
    }).then(function (v) {
      busy = false;
      return v;
    }, function () {
      busy = false;
      return false;
    });
  }

  function start() {
    stop();
    if (!cfg().enabled) { setStatus('off', 'سینک خاموش است.'); return; }
    syncNow();
    timer = setInterval(function () {
      if (document.visibilityState === 'hidden') return;
      syncNow();
    }, TICK);
    setTimeout(function () {
      if (isAndroidApp() && !hub) discover();
    }, 900);
  }

  function stop() {
    if (timer) { clearInterval(timer); timer = 0; }
  }

  function setManual(url) {
    const u = normalize(url);
    const c = cfg();
    c.manual = u;
    if (!u) c.autoUrl = '';
    writeCfg(c);
    hub = u;
    hubInfo = null;
    lastPing = 0;
    if (u) {
      setStatus('searching', 'اتصال به لپ‌تاپ…');
      syncNow();
    } else {
      setStatus('idle', 'آدرس دستی پاک شد.');
    }
    return u;
  }

  function setEnabled(on) {
    const c = cfg();
    c.enabled = !!on;
    writeCfg(c);
    if (c.enabled) start(); else stop();
  }

  function statusText() {
    if (status.state === 'synced' && lastSync) {
      return 'سینک شد · ' + new Date(lastSync).toLocaleTimeString('fa-IR');
    }
    return status.text;
  }

  window.__syncFound = function (payload) {
    discovering = false;
    let d = payload;
    try { if (typeof d === 'string') d = JSON.parse(d); } catch (e) { d = null; }
    if (!d || !d.host || !d.port) {
      setStatus('offline', 'لپ‌تاپ در شبکه پیدا نشد. آدرس دستی را وارد کن یا لینگولب را روی لپ‌تاپ باز کن.');
      return;
    }
    const u = 'http://' + d.host + ':' + d.port;
    const c = cfg();
    // Keep the field in sync with the address that actually answered, even if a stale manual IP was saved.
    if (c.manual && c.manual !== u) c.manual = u;
    else if (!c.manual) c.autoUrl = u;
    writeCfg(c);
    const field = document.querySelector('.sync-addr');
    if (field && document.activeElement !== field) field.value = u;
    hub = u;
    hubInfo = null;
    lastPing = Date.now();
    setStatus('searching', 'لپ‌تاپ پیدا شد؛ در حال سینک…');
    syncNow();
  };

  LL.Sync = {
    init: function () {
      deviceId();
      document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'visible' && cfg().enabled) syncNow();
      });
      window.addEventListener('online', function () { if (cfg().enabled) syncNow(); });
      start();
    },
    start: start,
    stop: stop,
    now: syncNow,
    discover: discover,
    setManual: setManual,
    clearManual: function () { return setManual(''); },
    setEnabled: setEnabled,
    enabled: function () { return cfg().enabled; },
    manual: function () { return cfg().manual; },
    autoUrl: function () { return cfg().autoUrl; },
    url: function () { return hub; },
    status: function () {
      return {
        state: status.state, text: statusText(), at: lastSync, hub: hub, enabled: cfg().enabled,
        device: deviceId(), lan: (hubInfo && hubInfo.lan) || [], client: (hubInfo && hubInfo.client) || '',
        port: (hubInfo && hubInfo.port) || 0
      };
    },
    available: function () { return isAndroidApp() || isWebPage(); },
    isAndroid: isAndroidApp,
    _device: deviceId
  };
})(window);

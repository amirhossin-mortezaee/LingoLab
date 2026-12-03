/* LingoLab — auto update check (web/PWA + Android app) */
(function (window, document) {
  'use strict';
  const LL = (window.LL = window.LL || {});
  // Absolute URL so the Android app (bundled copy of the site) and local servers still
  // reach the live metadata. GitHub Pages sends Access-Control-Allow-Origin: *.
  const META_URL = 'https://amirhossin-mortezaee.github.io/LingoLab/version.json';
  const CHECK_EVERY = 6 * 60 * 60 * 1000; // 6h
  const KEY = 'lingolab.update';

  const V = { latest: null, checkedAt: 0, error: '', busy: false };

  function isAndroid() {
    return !!(window.AndroidUpdate && typeof window.AndroidUpdate.versionCode === 'function');
  }
  function installCode() {
    try { if (isAndroid()) return Number(window.AndroidUpdate.versionCode()) || 0; } catch (e) { /* ignore */ }
    return 0;
  }
  function cmp(a, b) {
    const pa = String(a || '0').split('.').map((n) => parseInt(n, 10) || 0);
    const pb = String(b || '0').split('.').map((n) => parseInt(n, 10) || 0);
    for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
      const x = pa[i] || 0, y = pb[i] || 0;
      if (x !== y) return x > y ? 1 : -1;
    }
    return 0;
  }
  function readCache() {
    try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; }
  }
  function writeCache(m) {
    try { localStorage.setItem(KEY, JSON.stringify(Object.assign(readCache(), { latest: m }))); } catch (e) { /* ignore */ }
  }

  /** true when the server has a newer Android APK for this install. */
  function newer() {
    const m = V.latest;
    if (!m || !m.android) return false;
    if (isAndroid()) {
      const mine = installCode();
      if (mine) return Number(m.android.code || 0) > mine;
    }
    return cmp(m.version, LL.VERSION) > 0;
  }

  function check() {
    if (V.busy) return Promise.resolve(false);
    V.busy = true;
    const url = META_URL + '?t=' + Date.now();
    return fetch(url, { cache: 'no-store' })
      .then((r) => { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
      .then((m) => {
        if (!m || !m.version) throw new Error('bad version.json');
        V.latest = m;
        V.checkedAt = Date.now();
        V.error = '';
        writeCache(m);
        document.dispatchEvent(new CustomEvent('ll-update', { detail: { latest: m, newer: newer() } }));
        return newer();
      })
      .catch((e) => {
        V.error = (e && e.message) || 'network';
        const c = readCache();
        if (c.latest) V.latest = c.latest;
        return false;
      })
      .then((v) => { V.busy = false; return v; });
  }

  /** Where the file for this platform lives. */
  function downloadUrl() {
    const m = V.latest || {};
    if (isAndroid()) return (m.android && (m.android.apk || m.android.url)) || '';
    if (location.protocol === 'file:') return m.offline || '';
    return m.page || '';
  }

  /** Starts the install. Android hands the APK to the system installer. */
  function start() {
    const m = V.latest;
    if (!m) return false;
    if (isAndroid() && m.android && window.AndroidUpdate.download) {
      document.body.classList.add('updating');
      const ok = window.AndroidUpdate.download(m.android.apk, m.android.url, m.version);
      if (ok) {
        if (LL.UI) LL.UI.toast('دانلود نسخه‌ی ' + (LL.faNum ? LL.faNum(m.version) : m.version) + ' شروع شد…', '', 4000);
        if (window.LL.renderUpdate) LL.renderUpdate();
        return true;
      }
    }
    document.body.classList.remove('updating');
    const url = downloadUrl();
    if (!url) return false;
    window.open(url, '_blank');
    return true;
  }

  function done() {
    document.body.classList.remove('updating');
    if (window.LL.renderUpdate) LL.renderUpdate();
  }

  function canSelfInstall() {
    return isAndroid() || ('serviceWorker' in navigator && location.protocol === 'https:');
  }

  /**
   * The service worker is cache-first, so a plain reload keeps serving the old copy.
   * Drop the registration + caches, then reload once so everything is fetched fresh.
   */
  function reloadWithWorker() {
    document.body.classList.add('updating');
    const done = () => setTimeout(() => location.reload(), 200);
    const jobs = [];
    if ('serviceWorker' in navigator) {
      jobs.push(navigator.serviceWorker.getRegistrations()
        .then((regs) => Promise.all(regs.map((r) => r.unregister().catch(() => {}))))
        .catch(() => {}));
    }
    if (window.caches && caches.keys) {
      jobs.push(caches.keys()
        .then((names) => Promise.all(names.filter((n) => n.indexOf('lingolab') === 0).map((n) => caches.delete(n))))
        .catch(() => {}));
    }
    Promise.all(jobs).then(done, done);
  }

  LL.Update = {
    check: check,
    start: start,
    newer: newer,
    finished: done,
    canSelfInstall: canSelfInstall,
    reload: reloadWithWorker,
    isAndroid: isAndroid,
    latest: () => V.latest,
    state: () => ({ latest: V.latest, checkedAt: V.checkedAt, error: V.error, busy: V.busy, newer: newer(), installed: LL.VERSION, code: installCode() }),
    init() {
      const c = readCache();
      if (c.latest) V.latest = c.latest;
      if (!V.latest) setTimeout(check, 2500);
      else check();
      setInterval(() => { if (document.visibilityState === 'visible') check(); }, CHECK_EVERY);
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && Date.now() - V.checkedAt > 60 * 60 * 1000) check();
      });
    }
  };
})(window, document);

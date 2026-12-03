/* LingoLab — deterministic merge for LAN sync (browser + Node) */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.LLSyncMerge = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function clone(x) { return x == null ? x : JSON.parse(JSON.stringify(x)); }
  function num(x) { return typeof x === 'number' && isFinite(x) ? x : 0; }
  function maxNum(a, b) { return Math.max(num(a), num(b)); }
  function maxStr(a, b) { return String(a || '') >= String(b || '') ? (a || '') : (b || ''); }
  function minStr(a, b) {
    if (!a) return b || '';
    if (!b) return a;
    return String(a) <= String(b) ? a : b;
  }

  function maxMap(a, b) {
    a = a || {}; b = b || {};
    var out = {}, k;
    for (k in a) if (Object.prototype.hasOwnProperty.call(a, k)) out[k] = num(a[k]);
    for (k in b) if (Object.prototype.hasOwnProperty.call(b, k)) out[k] = Math.max(out[k] || 0, num(b[k]));
    return out;
  }

  function mergeLesson(x, y) {
    x = x || {}; y = y || {};
    var o = Object.assign({}, y, x);
    o.tries = maxNum(x.tries, y.tries);
    o.best = maxNum(x.best, y.best);
    o.stars = maxNum(x.stars, y.stars);
    o.done = !!(x.done || y.done);
    o.at = maxStr(x.at, y.at);
    return o;
  }

  function mergeSrs(x, y) {
    x = x || {}; y = y || {};
    var a = num(x.b), b = num(y.b);
    var pick = a > b ? x : b > a ? y : (num(x.n) >= num(y.n) ? x : y);
    var o = Object.assign({}, y, x);
    o.b = Math.max(a, b);
    o.n = maxNum(x.n, y.n);
    o.l = maxNum(x.l, y.l);
    o.due = pick.due || maxStr(x.due, y.due);
    o.a = maxStr(x.a, y.a);
    return o;
  }

  function mergeObj(a, b, fn) {
    a = a || {}; b = b || {};
    var out = {}, k;
    Object.keys(b).forEach(function (key) { out[key] = clone(b[key]); });
    Object.keys(a).forEach(function (key) {
      out[key] = out[key] ? fn(a[key], out[key]) : clone(a[key]);
    });
    return out;
  }

  function mergeDaily(x, y) {
    if (!x) return clone(y);
    if (!y) return clone(x);
    var da = x.date || '', db = y.date || '';
    if (da !== db) return clone(da > db ? x : y);
    return { date: da, lesson: maxNum(x.lesson, y.lesson), review: !!(x.review || y.review), lab: !!(x.lab || y.lab) };
  }

  function mergeBadges(x, y) {
    x = x || {}; y = y || {};
    var out = {}, k;
    Object.keys(y).forEach(function (key) { out[key] = y[key]; });
    Object.keys(x).forEach(function (key) {
      out[key] = out[key] ? (String(x[key]) <= String(out[key]) ? x[key] : out[key]) : x[key];
    });
    return out;
  }

  function mergeSpeech(x, y) {
    if (!x) return clone(y);
    if (!y) return clone(x);
    var o = {};
    o.attempts = maxNum(x.attempts, y.attempts);
    o.sum = maxNum(x.sum, y.sum);
    o.best = maxNum(x.best, y.best);
    o.prompts = {};
    var p = x.prompts || {}, q = y.prompts || {};
    Object.keys(q).forEach(function (k) { o.prompts[k] = clone(q[k]); });
    Object.keys(p).forEach(function (k) {
      var a = p[k] || {}, b = o.prompts[k] || {};
      o.prompts[k] = { tries: maxNum(a.tries, b.tries), best: maxNum(a.best, b.best), last: maxNum(a.last, b.last) };
    });
    o.days = maxMap(x.days, y.days);
    return o;
  }

  function merge(local, remote) {
    if (!local) return clone(remote);
    if (!remote) return clone(local);
    var a = clone(local), b = clone(remote), out = a;
    var aSync = a.sync || {}, bSync = b.sync || {};
    var ar = aSync.resetAt || '', br = bSync.resetAt || '';
    // A newer reset/restore wins unless the other side has real progress after it.
    if (ar && (!br || ar > br) && ar >= (bSync.updatedAt || '')) return a;
    if (br && (!ar || br > ar) && br >= (aSync.updatedAt || '')) {
      var resetState = clone(b);
      if (a.settings) resetState.settings = clone(a.settings);
      return resetState;
    }
    out.v = Math.max(num(a.v) || 1, num(b.v) || 1);
    out.created = minStr(a.created, b.created);
    out.name = a.name || b.name || '';
    out.onboarded = !!(a.onboarded || b.onboarded);
    out.xp = maxNum(a.xp, b.xp);
    out.xpSkill = maxMap(a.xpSkill, b.xpSkill);
    out.xpDay = maxMap(a.xpDay, b.xpDay);
    out.days = maxMap(a.days, b.days);
    out.streak = {
      cur: maxNum(a.streak && a.streak.cur, b.streak && b.streak.cur),
      best: maxNum(a.streak && a.streak.best, b.streak && b.streak.best),
      last: maxStr(a.streak && a.streak.last, b.streak && b.streak.last)
    };
    out.daily = mergeDaily(a.daily, b.daily);
    out.lessons = mergeObj(a.lessons, b.lessons, mergeLesson);
    out.active = Object.assign({}, b.active || {}, a.active || {});
    out.srs = mergeObj(a.srs, b.srs, mergeSrs);
    out.badges = mergeBadges(a.badges, b.badges);
    out.speech = mergeSpeech(a.speech, b.speech);
    out.counters = maxMap(a.counters, b.counters);
    out.settings = clone(a.settings || b.settings || {});
    out.lastLesson = a.lastLesson || b.lastLesson || '';
    out.sync = Object.assign({}, b.sync || {}, a.sync || {});
    out.sync.updatedAt = maxStr(a.sync && a.sync.updatedAt, b.sync && b.sync.updatedAt);
    out.sync.resetAt = maxStr(a.sync && a.sync.resetAt, b.sync && b.sync.resetAt);
    return out;
  }

  return merge;
});

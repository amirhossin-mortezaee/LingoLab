/* dev-only auto-player for browser tests — not part of the app */
(function () {
  var B = window.__bot = window.__bot || { log: [], err: null, done: false, runs: 0, timer: null };
  var LL = window.LL;
  function txt(e) { return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; }
  function q(s) { return document.querySelector(s); }
  function all(s) { return [].slice.call(document.querySelectorAll(s)); }
  function click(e) { if (!e || e.disabled) return false; e.click(); B.runs++; return true; }
  function btn(t, scope) { var l = all((scope || '') + ' button'); for (var i = 0; i < l.length; i++) if (txt(l[i]) === t) return l[i]; return null; }
  function stop() { if (B.timer) { clearInterval(B.timer); B.timer = null; } }
  function note(m) { B.log.push(m); if (B.log.length > 60) B.log.shift(); }
  function first(a) { return Array.isArray(a) ? a[0] : a; }
  function tick() {
    try {
      var R = LL.Run, s = R.cur;
      if (!s) return;
      if (q('.result')) { B.done = true; B.summary = txt(q('.result')).slice(0, 400); note('result'); stop(); return; }
      var nx = q('.feedback .fb-next');
      if (nx) { click(nx); return; }
      var st = s.steps[s.i];
      if (!st) return;
      var key = s.id + ':' + s.i + ':' + st.t;
      if (B.key !== key) { B.key = key; B.acted = {}; }
      var good = q('.recorder .fallback .btn.good') || q('.rec-rate .btn.good');
      if (good) { click(good); return; }
      var recs = all('.recorder').filter(function (r) { return !r.querySelector('.rec-tools .btn.good') && !r.querySelector('.rec-rate'); });
      if (recs.length) { var rr = recs[recs.length - 1]; if (!rr.dataset.botclick) { rr.dataset.botclick = '1'; click(rr.querySelector('.rec-btn')); return; } }
      var startRole = all('.card .btn.primary').filter(function (b) { return /شروع بازی/.test(txt(b)); })[0];
      if (startRole) { click(startRole); return; }
      var startQ = all('.card .btn.primary').filter(function (b) { return /سؤال/.test(txt(b)); })[0];
      if (startQ) { click(startQ); return; }
      var qa = all('.qa-item');
      if (qa.length && st.questions) {
        var k = all('.qa-item.done').length;
        if (k < st.questions.length && qa[k]) {
          var ans = st.questions[k].opts[st.questions[k].a];
          var ob = [].slice.call(qa[k].querySelectorAll('.opt')).filter(function (b) { return txt(b) === ans; });
          if (ob[0]) click(ob[0]);
        }
        return;
      }
      var tfRows = all('.tf-row');
      if (tfRows.length && st.items) {
        var d = all('.tf-row.done').length;
        if (d < st.items.length) click(tfRows[d].querySelector(st.items[d].v ? '.tf-btn.yes' : '.tf-btn.no'));
        return;
      }
      var opts = all('.opts .opt');
      var list = st.opts || (st.t === 'listenpair' ? st.pair : null);
      if (opts.length && list) {
        var want = String(list[st.a]);
        for (var oi = 0; oi < opts.length; oi++) if (txt(opts[oi]) === want) { click(opts[oi]); return; }
        return;
      }
      var chips = all('.chip:not(.placed)');
      if (chips.length && st.items && st.cats) {
        var ch = chips[0], x = txt(ch), cat = -1;
        for (var j = 0; j < st.items.length; j++) if (st.items[j].x === x) cat = st.items[j].c;
        click(ch);
        var boxes = all('.sort-box');
        if (boxes[cat]) click(boxes[cat]);
        return;
      }
      var grid = q('.match-grid');
      if (grid && st.pairs) {
        var left = all('.match-col')[0], right = all('.match-col')[1];
        var li = left && left.querySelector('.match-item:not(.ok)');
        if (li) {
          var pi = li.getAttribute('data-i');
          click(li);
          var ri = right && right.querySelector('[data-i="' + pi + '"]:not(.ok)');
          if (ri) click(ri);
        }
        return;
      }
      if (q('.scram-bank') && st.words) {
        var lineTokens = all('.scram-line .token');
        if (lineTokens.length) { lineTokens.forEach(function (x) { x.click(); }); return; }
        var target = String(st.a || st.words.join(' ')).split(/\s+/);
        for (var ti = 0; ti < target.length; ti++) {
          var cand = all('.token.bank').filter(function (x) { return txt(x) === target[ti]; });
          if (cand[0]) cand[0].click();
        }
        return;
      }
      var blanks = all('.blank');
      if (blanks.length) {
        var raw = Array.isArray(st.a) ? st.a : [st.a];
        blanks.forEach(function (inp, i) {
          if (inp.disabled) return;
          var a = raw[i] != null ? raw[i] : raw[raw.length - 1];
          inp.value = first(a);
          inp.dispatchEvent(new Event('input', { bubbles: true }));
        });
        var cbtn = btn('بررسی', '.input-row');
        if (cbtn) click(cbtn);
        return;
      }
      var inp = q('.answer-input');
      if (inp && !inp.disabled) {
        inp.value = st.t === 'dict' ? (st.say || '') : first(st.a);
        inp.dispatchEvent(new Event('input', { bubbles: true }));
        var tb = btn('بررسی', '.input-row');
        if (tb) click(tb);
        return;
      }
      var hid = q('.typing-hidden');
      if (hid && st.text) {
        hid.value = st.text;
        hid.dispatchEvent(new Event('input', { bubbles: true }));
        return;
      }
      var ta = q('.writing');
      if (ta && st.model) {
        if (!B.acted.wrote) {
          ta.value = st.model;
          ta.dispatchEvent(new Event('input', { bubbles: true }));
          B.acted.wrote = 1;
          var wb = btn('بررسی');
          if (wb) click(wb);
        } else {
          var wg = q('.write-out .btn.good');
          if (wg) click(wg);
        }
        return;
      }
      var foot = q('.lesson-foot .btn.primary');
      if (foot) { click(foot); return; }
    } catch (e) { B.err = String(e && e.stack || e); }
  }
  B.start = function () { if (window.LL && LL.Mic) LL.Mic.supported = false; B.done = false; B.err = null; B.summary = ''; B.key = null; B.acted = {}; stop(); B.timer = setInterval(tick, 160); };
  B.stop = stop;
})();

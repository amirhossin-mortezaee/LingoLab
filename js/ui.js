/* LingoLab — UI shell and shared components */
(function (window, document) {
  'use strict';
  const LL = (window.LL = window.LL || {});
  const h = LL.h, clear = LL.clear, faNum = LL.faNum;

  const ICONS = {
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V10"/>',
    path: '<circle cx="6" cy="19" r="2.5"/><circle cx="12" cy="12" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8 17l3-3M13.5 10.5l2.5-2.5"/>',
    review: '<path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    more: '<circle cx="5" cy="12" r="1.7" fill="currentColor"/><circle cx="12" cy="12" r="1.7" fill="currentColor"/><circle cx="19" cy="12" r="1.7" fill="currentColor"/>',
    speaker: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.6 5.4a9.5 9.5 0 0 1 0 13.2"/>',
    mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><path d="M12 17v4"/><path d="M8 21h8"/>',
    play: '<path d="M7 4.5v15l12-7.5z" fill="currentColor" stroke="none"/>',
    stop: '<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" stroke="none"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    arrowL: '<path d="M15 18l-6-6 6-6"/>',
    arrowR: '<path d="M9 18l6-6-6-6"/>',
    star: '<path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z"/>',
    flame: '<path d="M12 22c4.4 0 7.5-3 7.5-7.2 0-3.1-1.8-5.6-3.6-7.5-.3 1.9-1.2 3.3-2.6 4.2.3-3.2-.9-6.4-3.3-8.5C9 6 6.5 9.3 6.5 14.8 6.5 19 7.6 22 12 22z"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    chevD: '<path d="M6 9l6 6 6-6"/>',
    turtle: '<path d="M3 12.5c2-4 5-6 9-6s7 2 9 6c-2 3.5-5 5-9 5s-7-1.5-9-5z"/><path d="M12 6.5V4M5 9l-2-1.5M19 9l2-1.5M5 16l-1.5 2M19 16l1.5 2"/>'
  };
  function icon(name, size) {
    const s = size || 22;
    return h('span', { class: 'icon', html: `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>` });
  }

  const UI = (LL.UI = {
    viewEl: null, topEl: null, tabEl: null,
    mount() {
      const app = document.getElementById('app');
      clear(app);
      this.viewEl = h('main', { class: 'view', id: 'view' });
      this.topEl = h('div', { class: 'top-stats' });
      this.tabEl = h('nav', { class: 'tabbar', 'aria-label': 'منوی اصلی' });
      app.append(
        h('header', { class: 'topbar' },
          h('a', { class: 'brand', href: '#/home' }, h('span', { class: 'brand-logo', text: 'L' }), h('span', { class: 'brand-name', text: 'لینگولب' })),
          this.topEl),
        this.viewEl,
        this.tabEl);
      this.buildTabs();
      this.applyTheme();
      this.refreshTop();
    },
    buildTabs() {
      const t = this.tabEl;
      clear(t);
      const tabs = [
        ['home', 'خانه', 'home'], ['path', 'مسیر', 'path'], ['review', 'مرور', 'review', () => LL.SRS.due().length], ['dict', 'واژه‌نامه', 'book'], ['more', 'بیشتر', 'more']
      ];
      for (const [id, title, ic, badge] of tabs) {
        const a = h('a', { class: 'tab', href: '#/' + id, 'data-tab': id }, icon(ic, 23), h('span', { text: title }));
        if (badge) a.append(h('span', { class: 'tab-badge', 'data-badge': id }));
        t.append(a);
      }
    },
    setTab(name) {
      document.body.classList.toggle('focus', name === 'lesson');
      for (const a of this.tabEl.querySelectorAll('.tab')) a.classList.toggle('on', a.dataset.tab === name);
      this.refreshTop();
    },
    applyTheme() {
      const t = LL.Store.s.settings.theme;
      const dark = t === 'dark' || (t === 'auto' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
      document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    },
    view() { return this.viewEl; },
    refreshTop() {
      if (!this.topEl || !LL.Store.s) return;
      const s = LL.Store.s, lv = LL.levelOf(s.xp);
      clear(this.topEl).append(
        h('span', { class: 'stat streak' + (s.streak.cur > 0 ? ' hot' : ''), title: 'زنجیره‌ی روزها' }, icon('flame', 18), faNum(s.streak.cur)),
        h('span', { class: 'stat', title: 'امتیاز' }, icon('bolt', 18), faNum(s.xp)),
        h('span', { class: 'stat lvl', title: lv.title }, 'سطح ' + faNum(lv.level)));
      const due = this.tabEl && this.tabEl.querySelector('[data-badge="review"]');
      if (due) { const n = LL.SRS.due().length; due.textContent = n ? faNum(n) : ''; due.classList.toggle('show', n > 0); }
    },
    inLesson(on) { document.body.classList.toggle('focus', !!on); },

    /* ── feedback ── */
    toast(msg, kind, ms) {
      const t = h('div', { class: 'toast ' + (kind || '') }, msg);
      document.getElementById('overlay').append(t);
      requestAnimationFrame(() => t.classList.add('in'));
      setTimeout(() => { t.classList.remove('in'); setTimeout(() => t.remove(), 300); }, ms || 2600);
    },
    xpToast(n) {
      if (!n) return;
      const t = h('div', { class: 'xp-toast' }, '+' + faNum(n), icon('bolt', 16));
      document.getElementById('overlay').append(t);
      setTimeout(() => t.remove(), 1100);
    },
    badgeToast(b) {
      const t = h('div', { class: 'badge-toast' }, h('span', { class: 'badge-toast-icon', text: b.icon }), h('div', {}, h('b', { text: 'نشان جدید: ' + b.title }), h('small', { text: b.desc })));
      document.getElementById('overlay').append(t);
      requestAnimationFrame(() => t.classList.add('in'));
      LL.Audio.sfx('win');
      setTimeout(() => { t.classList.remove('in'); setTimeout(() => t.remove(), 300); }, 4200);
    },
    modal(opts) {
      const root = document.getElementById('overlay');
      const close = () => { box.classList.remove('in'); setTimeout(() => wrap.remove(), 180); if (opts.onClose) opts.onClose(); };
      const box = h('div', { class: 'modal', role: 'dialog', 'aria-modal': 'true' },
        h('div', { class: 'modal-head' }, h('h3', { text: opts.title || '' }), h('button', { class: 'icon-btn', 'aria-label': 'بستن', onclick: close }, icon('x', 20))),
        h('div', { class: 'modal-body' }, opts.body || ''),
        opts.actions && opts.actions.length ? h('div', { class: 'modal-actions' }, opts.actions.map((a) => h('button', { class: 'btn ' + (a.kind || ''), onclick: () => (a.onClick ? a.onClick(close) : close()) }, a.label))) : null);
      const wrap = h('div', { class: 'modal-backdrop', onclick: (e) => { if (e.target === wrap && !opts.sticky) close(); } }, box);
      root.append(wrap);
      requestAnimationFrame(() => wrap.classList.add('in'));
      return close;
    },
    confetti() {
      const colors = ['#6c5ce7', '#00cec9', '#fdcb6e', '#e17055', '#00b894', '#0984e3', '#e84393'];
      const box = h('div', { class: 'confetti' });
      for (let i = 0; i < 60; i++) {
        const c = h('i', { style: { left: Math.random() * 100 + '%', background: colors[i % colors.length], animationDelay: Math.random() * 0.7 + 's', animationDuration: 1.4 + Math.random() * 1.2 + 's', transform: 'rotate(' + Math.random() * 360 + 'deg)' } });
        if (i % 3 === 0) c.style.borderRadius = '50%';
        if (i % 4 === 0) c.style.width = '8px', (c.style.height = '16px');
        box.append(c);
      }
      document.getElementById('overlay').append(box);
      setTimeout(() => box.remove(), 3000);
    },

    /* ── components ── */
    speakBtn(text, o) {
      o = o || {};
      const b = h('button', { class: 'speak ' + (o.big ? 'big ' : '') + (o.label ? 'labeled ' : ''), type: 'button', 'aria-label': 'پخش صدا', title: 'گوش کن' },
        icon('speaker', o.big ? 30 : 18), o.label ? h('span', { text: o.label }) : null);
      b.addEventListener('click', (e) => { e.stopPropagation(); LL.Audio.say(text, o.rate ? { rate: o.rate } : undefined); });
      return b;
    },
    slowBtn(text) {
      const b = h('button', { class: 'speak slow', type: 'button', 'aria-label': 'آهسته پخش کن', title: 'آهسته‌تر گوش کن' }, icon('turtle', 20));
      b.addEventListener('click', (e) => { e.stopPropagation(); LL.Audio.saySlow(text); });
      return b;
    },
    /** English text with a play button in front of it. */
    sayLine(text, o) {
      o = o || {};
      return h('div', { class: 'sayline' }, this.speakBtn(text, o), h('span', { class: 'en-text', dir: 'ltr' }, text), o.slow ? this.slowBtn(text) : null);
    },
    stars(n, total) {
      const w = h('span', { class: 'stars' });
      for (let i = 0; i < (total || 3); i++) { const s = icon('star', 18); s.classList.add(i < n ? 'on' : 'off'); w.append(s); }
      return w;
    },
    progress() {
      const fill = h('div', { class: 'bar-fill' });
      const el = h('div', { class: 'bar' }, fill);
      return { el, set(f) { fill.style.width = Math.round(LL.clamp(f, 0, 1) * 100) + '%'; } };
    },
    skillTag(skill) {
      const m = LL.SKILL_META[skill];
      return m ? h('span', { class: 'skill-tag', style: { '--c': m.color } }, h('span', { text: m.icon }), m.fa) : null;
    },
    /** Pronunciation line: Latin respelling always, Persian letters when enabled in settings. */
    pron(v) {
      const s = LL.Store.s.settings;
      const box = h('div', { class: 'pron' });
      if (v.ipa) box.append(h('span', { class: 'ipa', dir: 'ltr' }, '/' + v.ipa + '/'));
      if (v.pr) box.append(h('span', { class: 'latin', dir: 'ltr' }, v.pr));
      if (s.fin && v.prFa) box.append(h('span', { class: 'fin' }, v.prFa));
      return box;
    },
    vocabCard(v, o) {
      o = o || {};
      const card = h('div', { class: 'vocab-card' },
        h('div', { class: 'vocab-top' },
          v.emoji ? h('span', { class: 'vocab-emoji', text: v.emoji }) : null,
          h('div', { class: 'vocab-word' },
            h('div', { class: 'word-line', dir: 'ltr' }, h('b', { class: 'w' }, v.w), v.pos ? h('span', { class: 'pos' }, v.pos) : null),
            this.pron(v)),
          h('div', { class: 'vocab-audio' }, this.speakBtn(v.say || v.w, { big: true }), this.slowBtn(v.say || v.w))),
        h('div', { class: 'vocab-fa' }, v.fa),
        v.ex ? h('div', { class: 'vocab-ex' }, h('div', { class: 'ex-en', dir: 'ltr' }, h('span', { text: v.ex }), this.speakBtn(v.ex)), v.exFa ? h('div', { class: 'ex-fa' }, v.exFa) : null) : null,
        o.extra);
      return card;
    },
    empty(icon_, title, text, action) {
      return h('div', { class: 'empty' }, h('div', { class: 'empty-icon', text: icon_ }), h('h3', { text: title }), text ? h('p', { text }) : null, action || null);
    },

    /* ── on-screen English keyboard ── */
    osk(input, o) {
      o = o || {};
      const kb = h('div', { class: 'osk' + (o.class ? ' ' + o.class : ''), dir: 'ltr' });
      let shift = false, sym = false;
      const rows = [['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'], ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'], ['shift', 'z', 'x', 'c', 'v', 'b', 'n', 'm', 'back'], ['sym', 'space', 'enter']];
      const symRows = [['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'], ['-', '=', "'", '"', ':', ';', ',', '.', '?', '!'], ['sym', '@', '#', '&', '(', ')', '+', 'back'], ['sym', 'space', 'enter']];
      const type = (ch) => {
        if (!input) return;
        const start = input.selectionStart == null ? input.value.length : input.selectionStart;
        const end = input.selectionEnd == null ? input.value.length : input.selectionEnd;
        const val = shift && /[a-z]/.test(ch) ? ch.toUpperCase() : ch;
        input.value = input.value.slice(0, start) + val + input.value.slice(end);
        const pos = start + val.length;
        try { input.setSelectionRange(pos, pos); } catch (e) { /* ignore */ }
        input.dispatchEvent(new Event('input', { bubbles: true }));
        if (shift && o.autoLower !== false) { shift = false; render(); }
        if (o.onKey) o.onKey(val);
        if (o.focus !== false) input.focus();
      };
      const special = (k) => {
        if (k === 'back') {
          const start = input.selectionStart == null ? input.value.length : input.selectionStart;
          const end = input.selectionEnd == null ? input.value.length : input.selectionEnd;
          input.value = start === end ? input.value.slice(0, Math.max(0, start - 1)) + input.value.slice(end) : input.value.slice(0, start) + input.value.slice(end);
          try { input.setSelectionRange(Math.max(0, start - 1), Math.max(0, start - 1)); } catch (e) { /* ignore */ }
          input.dispatchEvent(new Event('input', { bubbles: true }));
          if (o.onKey) o.onKey('Backspace');
          if (o.focus !== false) input.focus();
        } else if (k === 'shift') { shift = !shift; render(); }
        else if (k === 'sym') { sym = !sym; render(); }
        else if (k === 'space') { type(' '); }
        else if (k === 'enter') { if (o.onEnter) o.onEnter(); else type('\n'); }
      };
      function render() {
        clear(kb);
        for (const row of (sym ? symRows : rows)) {
          const r = h('div', { class: 'osk-row' });
          for (const k of row) {
            const isSpecial = k.length > 1;
            const label = k === 'shift' ? '⇧' : k === 'back' ? '⌫' : k === 'sym' ? (sym ? 'ABC' : '۱۲۳') : k === 'space' ? '' : k === 'enter' ? '↵' : shift && k.length === 1 && /[a-z]/.test(k) ? k.toUpperCase() : k;
            const key = h('button', { type: 'button', class: 'osk-key ' + k + (isSpecial ? ' sp' : '') + ((k === 'shift' && shift) || (k === 'sym' && sym) ? ' on' : ''), 'data-k': k, text: label });
            key.addEventListener('pointerdown', (e) => { e.preventDefault(); isSpecial ? special(k) : type(k); });
            r.append(key);
          }
          kb.append(r);
        }
      }
      // light up the key when typed on the physical keyboard
      if (input) input.addEventListener('keydown', (e) => {
        const k = e.key === ' ' ? 'space' : e.key === 'Backspace' ? 'back' : e.key === 'Enter' ? 'enter' : e.key === 'Shift' ? 'shift' : e.key.length === 1 ? e.key.toLowerCase() : null;
        const el = k && kb.querySelector(`[data-k="${k}"]`);
        if (el) { el.classList.add('hit'); setTimeout(() => el.classList.remove('hit'), 120); }
      });
      render();
      // let a caller ask for the numbers/punctuation layer (e.g. the typing exercise)
      kb.setSym = (on) => { on = !!on; if (on === sym) return false; sym = on; render(); return true; };
      return kb;
    }
  });
  LL.icon = icon;
})(window, document);

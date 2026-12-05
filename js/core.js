/* LingoLab — core: helpers, state store, badges, content registry, router */
(function (window, document) {
  'use strict';
  const LL = (window.LL = window.LL || {});

  const SKILLS = ['reading', 'writing', 'listening', 'speaking'];
  LL.SKILLS = SKILLS;
  LL.SKILL_META = {
    reading: { fa: 'خوندن', en: 'Reading', icon: 'book', color: '#f59e0b' },
    writing: { fa: 'نوشتن', en: 'Writing', icon: 'pencil', color: '#ec4899' },
    listening: { fa: 'شنیدن', en: 'Listening', icon: 'headphones', color: '#0ea5e9' },
    speaking: { fa: 'حرف زدن', en: 'Speaking', icon: 'mic', color: '#10b981' }
  };
  LL.ASSET = 'assets/audio/';

  /* ───────── DOM helpers ───────── */
  function append(e, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) { c.forEach((x) => append(e, x)); return; }
    /* Authored strings may still carry an emoji token; render the matching 3D
       icon tile instead (and drop pictographs we have no icon for), so no
       colour emoji ever reaches the screen. */
    if (typeof c === 'string' && LL.richParts) {
      const rich = LL.richParts(c);
      if (rich) {
        rich.forEach((p) => {
          if (typeof p === 'string') e.append(document.createTextNode(p));
          else e.append(LL.Icon(p.icon, p.size || 0));
        });
        return;
      }
    }
    e.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  const SVG_TAGS = ['svg', 'circle', 'path', 'g', 'line', 'rect', 'polyline', 'polygon', 'text', 'defs', 'linearGradient', 'stop', 'ellipse'];
  /** h('div', { class: 'card', onclick: fn }, child, [more children]) */
  function h(tag, props) {
    const e = SVG_TAGS.includes(tag) ? document.createElementNS('http://www.w3.org/2000/svg', tag) : document.createElement(tag);
    if (props) {
      for (const k in props) {
        const v = props[k];
        if (v == null || v === false) continue;
        if (k === 'class') { if (e instanceof SVGElement) e.setAttribute('class', v); else e.className = v; }
        else if (k === 'html') e.innerHTML = v; // authored content only — never user input
        else if (k === 'text') { if (LL.richParts && LL.richParts(v)) append(e, v); else e.textContent = v; }
        else if (k === 'dir') e.dir = v;
        else if (k === 'dataset') Object.assign(e.dataset, v);
        else if (k === 'style' && typeof v === 'object') {
          // custom properties (--c and friends) must go through setProperty;
          // assigning them on the style object silently does nothing.
          for (const p in v) { if (p.indexOf('--') === 0) e.style.setProperty(p, v[p]); else e.style[p] = v[p]; }
        }
        else if (k.startsWith('on') && typeof v === 'function') e.addEventListener(k.slice(2).toLowerCase(), v);
        else if (v === true) e.setAttribute(k, '');
        else e.setAttribute(k, String(v));
      }
    }
    for (let i = 2; i < arguments.length; i++) append(e, arguments[i]);
    return e;
  }
  function clear(e) { while (e.firstChild) e.removeChild(e.firstChild); return e; }

  // Wraps runs of Latin text in <span class="en"> so mixed Persian/English renders in the right order.
  const LATIN = /[A-Za-z0-9$][A-Za-z0-9'’\-–.,!?;:()"“”/&%…]*(?:[ \u060C·→/–—…]+[A-Za-z0-9$][A-Za-z0-9'’\-–.,!?;:()"“”/&%…]*)*/g;
  const FA_TEXT = /[\u0600-\u06FF]/;
  function autoDir(root) {
    if (!(root instanceof Element)) return root;
    // عناصری که تمام متنشان انگلیسی است (مثل c<b>a</b>t) یک‌جا LTR می‌شوند؛
    // وگرنه هر تکّه جدا ایزوله می‌شود و حرف‌ها برعکس درمی‌آیند.
    for (const el of root.querySelectorAll('span,b,i,em,strong,small,u,a,code,q,s')) {
      const txt = el.textContent;
      if (!/[A-Za-z]/.test(txt) || FA_TEXT.test(txt) || el.closest('[dir="ltr"]')) continue;
      const disp = getComputedStyle(el).display;
      if (disp === 'inline' || disp === 'inline-block') el.setAttribute('dir', 'ltr');
    }
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(n) {
        if (!/[A-Za-z0-9]/.test(n.nodeValue)) return NodeFilter.FILTER_REJECT;
        const p = n.parentElement;
        if (!p || p.closest('script,style,textarea,[data-raw],[dir="ltr"]')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const n of nodes) {
      const s = n.nodeValue;
      const frag = document.createDocumentFragment();
      let last = 0;
      s.replace(LATIN, (m, idx) => {
        if (idx > last) frag.append(s.slice(last, idx));
        frag.append(h('span', { class: 'en', dir: 'ltr' }, m));
        last = idx + m.length;
      });
      if (last < s.length) frag.append(s.slice(last));
      n.parentNode.replaceChild(frag, n);
    }
    // تکّه‌های لاتین که فقط با نشانه‌گذاری از هم جدا شده‌اند (a car، a bus.) باید یک بازه‌ی
    // LTR باشند؛ وگرنه RTL آن‌ها را راست‌به‌چپ می‌چیند و عبارت برعکس درمی‌آید.
    const INLINE = 'span,b,i,em,strong,small,u,a,code,q,s';
    const isUnit = (n) => n.nodeType === 1 && n.matches(INLINE) && n.getAttribute('dir') === 'ltr' && /[A-Za-z]/.test(n.textContent) && !FA_TEXT.test(n.textContent);
    const isNeutral = (n) => n.nodeType === 3 && !/[A-Za-z0-9\u0621-\u064A\u0660-\u0669\u06F0-\u06F9]/.test(n.nodeValue);
    for (const el of [root].concat(Array.from(root.querySelectorAll('*')))) {
      if (el === root ? false : el.closest('[dir="ltr"]')) continue;
      if (/^(script|style|textarea)$/i.test(el.tagName)) continue;
      let node = el.firstChild;
      while (node) {
        if (!isUnit(node) && !isNeutral(node)) { node = node.nextSibling; continue; }
        const start = node;
        let units = 0, neutrals = 0, end = null;
        while (node && (isUnit(node) || isNeutral(node))) {
          if (isUnit(node)) units++; else neutrals++;
          end = node; node = node.nextSibling;
        }
        if (units && units + neutrals > 1) {
          const wrap = h('span', { dir: 'ltr' });
          el.insertBefore(wrap, start);
          let x = start;
          const stop = end.nextSibling;
          while (x && x !== stop) { const next = x.nextSibling; wrap.append(x); x = next; }
        }
      }
    }
    return root;
  }

  /* ───────── text helpers ───────── */
  const faNum = (n) => String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);
  const pad = (n) => String(n).padStart(2, '0');
  const dateKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const addDays = (key, n) => {
    const [y, m, d] = key.split('-').map(Number);
    return dateKey(new Date(y, m - 1, d + n));
  };
  const slug = (s) => String(s).toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const hasPersian = (s) => /[\u0600-\u06FF]/.test(String(s));

  /** Normalises a learner's answer for comparison (case, punctuation, digit scripts, spacing). */
  function norm(s) {
    return String(s == null ? '' : s)
      .replace(/[\u0660-\u0669\u06F0-\u06F9]/g, (d) => String.fromCharCode(d.charCodeAt(0) - (d.charCodeAt(0) >= 0x6F0 ? 0x6F0 : 0x660) + 48))
      .replace(/[’‘`]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/[.,!?;:"()]/g, '')
      .replace(/\s+/g, ' ')
      .toLowerCase()
      .trim();
  }
  function lev(a, b) {
    if (a === b) return 0;
    const m = a.length, n = b.length;
    if (!m) return n;
    if (!n) return m;
    let prev = new Array(n + 1);
    for (let j = 0; j <= n; j++) prev[j] = j;
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }
  /** Compares against one or more accepted answers. Returns 'exact' | 'near' | 'wrong'. */
  function judge(input, answers, cs) {
    const list = (Array.isArray(answers) ? answers : [answers]).map(String);
    const x = cs ? String(input).trim() : norm(input);
    let best = Infinity;
    for (const a of list) {
      const y = cs ? a.trim() : norm(a);
      if (x === y) return 'exact';
      if (!cs) best = Math.min(best, lev(x, y));
    }
    return !cs && best <= 1 && x.length >= 5 ? 'near' : 'wrong';
  }
  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  function sample(arr, n, filter) {
    const pool = filter ? arr.filter(filter) : arr;
    return shuffle(pool).slice(0, n);
  }
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  Object.assign(LL, { h, clear, autoDir, faNum, dateKey, addDays, slug, hasPersian, norm, judge, lev, shuffle, pick, sample, clamp });

  /* ───────── state store ───────── */
  const Store = (LL.Store = {
    KEY: 'lingolab.v2',
    s: null,
    persistent: true,
    defaults() {
      return {
        v: 1,
        created: new Date().toISOString(),
        settings: { rate: 0.9, voice: '', teacher: 'f', fin: false, theme: 'auto', design: 'aurora', dailyMin: 30, autoPlay: true, osk: 'auto', sfx: true, startStage: 'a1', autoPass: true, passScore: 90, skipUpdate: '' },
        xp: 0,
        xpSkill: { reading: 0, writing: 0, listening: 0, speaking: 0 },
        xpDay: {},
        lessons: {},
        active: {},
        streak: { cur: 0, best: 0, last: '' },
        days: {},
        srs: {},
        badges: {},
        daily: { date: '', lesson: 0, review: false, lab: false },
        counters: { recordings: 0, writings: 0, reviews: 0 },
        speech: { attempts: 0, sum: 0, best: 0, prompts: {}, days: {} },
        sync: { updatedAt: '', resetAt: '' },
        lastLesson: '',
        onboarded: false
      };
    },
    load() {
      const d = this.defaults();
      let raw = null;
      try { raw = localStorage.getItem(this.KEY); } catch (e) { this.persistent = false; }
      if (raw) {
        try {
          const p = JSON.parse(raw);
          this.s = Object.assign(d, p);
          this.s.settings = Object.assign(d.settings, p.settings || {});
          this.s.xpSkill = Object.assign(d.xpSkill, p.xpSkill || {});
          this.s.counters = Object.assign(d.counters, p.counters || {});
          this.s.streak = Object.assign(d.streak, p.streak || {});
          this.s.daily = Object.assign(d.daily, p.daily || {});
          this.s.speech = Object.assign(d.speech, p.speech || {});
          if (!this.s.speech.prompts) this.s.speech.prompts = {};
          if (!this.s.speech.days) this.s.speech.days = {};
          this.s.sync = Object.assign({ updatedAt: '', resetAt: '' }, this.s.sync || {});
        } catch (e) {
          this.s = d;
        }
      } else this.s = d;
      // roll the daily plan over
      const t = dateKey();
      if (this.s.daily.date !== t) this.s.daily = { date: t, lesson: 0, review: false, lab: false };
      // a streak that was broken yesterday is over
      const st = this.s.streak;
      if (st.last && st.last !== t && st.last !== addDays(t, -1)) st.cur = 0;
      return this.s;
    },
    save() {
      try { localStorage.setItem(this.KEY, JSON.stringify(this.s)); }
      catch (e) { this.persistent = false; }
    },
    reset() {
      try { localStorage.removeItem(this.KEY); } catch (e) { /* ignore */ }
      const now = new Date().toISOString();
      this.s = this.defaults();
      this.s.sync = { updatedAt: now, resetAt: now };
      this.save();
    },
    mark(reset) {
      if (!this.s.sync) this.s.sync = { updatedAt: '', resetAt: '' };
      const now = new Date().toISOString();
      this.s.sync.updatedAt = now;
      if (reset) this.s.sync.resetAt = now;
    },
    export() {
      return JSON.stringify({ app: 'lingolab', v: 1, exported: new Date().toISOString(), state: this.s }, null, 1);
    },
    import(text) {
      const p = JSON.parse(text);
      if (!p || p.app !== 'lingolab' || !p.state) throw new Error('فایل پشتیبان معتبر نیست.');
      this.s = Object.assign(this.defaults(), p.state);
      this.s.settings = Object.assign(this.defaults().settings, this.s.settings || {});
      this.s.counters = Object.assign(this.defaults().counters, this.s.counters || {});
      this.s.speech = Object.assign(this.defaults().speech, this.s.speech || {});
      if (!this.s.speech.prompts) this.s.speech.prompts = {};
      if (!this.s.speech.days) this.s.speech.days = {};
      this.s.sync = Object.assign({ updatedAt: '', resetAt: '' }, this.s.sync || {});
      this.mark(true);
      this.save();
      LL.Audio && LL.Audio.pick();
      return true;
    },
    after() {
      this.mark(false);
      this.checkBadges();
      this.save();
      if (LL.UI) LL.UI.refreshTop();
    },
    /* progress */
    lesson(id) { return this.s.lessons[id] || null; },
    isDone(id) { const l = this.s.lessons[id]; return !!(l && l.done); },
    doneCount() { return Object.values(this.s.lessons).filter((l) => l.done).length; },
    lessonDone(id, pct, stars, extra) {
      const rec = this.s.lessons[id] || { tries: 0, best: 0, stars: 0, done: false };
      Object.assign(rec, { tries: rec.tries + 1, done: true, best: Math.max(rec.best, pct), stars: Math.max(rec.stars, stars), at: new Date().toISOString() }, extra || {});
      this.s.lessons[id] = rec;
      delete this.s.active[id];
      this.s.lastLesson = id;
      this.touchDay();
      this.after();
      return rec;
    },
    nextLesson() {
      const order = LL.Data.order;
      let lastIdx = order.indexOf(this.s.lastLesson);
      // A brand-new learner starts at the chosen level (default A1), not at the alphabet.
      if (lastIdx < 0 && !this.doneCount()) {
        const start = this.s.settings.startStage || 'a1';
        const first = order.find((id) => LL.Data.lesson[id] && LL.Data.lesson[id].stage === start);
        if (first) lastIdx = order.indexOf(first) - 1;
      }
      const next = order.slice(lastIdx + 1).find((id) => !this.isDone(id));
      if (next) return next;
      return order.find((id) => !this.isDone(id)) || order[order.length - 1] || null;
    },
    stageProgress(stageId) {
      const ids = LL.Data.order.filter((id) => LL.Data.lesson[id] && LL.Data.lesson[id].stage === stageId);
      const done = ids.filter((id) => this.isDone(id)).length;
      return { done, total: ids.length, pct: ids.length ? Math.round((done / ids.length) * 100) : 0 };
    },
    /* streak */
    touchDay() {
      const t = dateKey(), st = this.s.streak;
      if (st.last !== t) {
        st.cur = st.last === addDays(t, -1) ? st.cur + 1 : 1;
        st.last = t;
        st.best = Math.max(st.best, st.cur);
      }
      if (!this.s.days[t]) this.s.days[t] = 1;
    },
    /* xp */
    addXP(n, skill) {
      n = Math.round(n);
      if (n <= 0) return 0;
      const s = this.s;
      s.xp += n;
      if (skill && s.xpSkill[skill] != null) s.xpSkill[skill] += n;
      const t = dateKey();
      s.xpDay[t] = (s.xpDay[t] || 0) + n;
      if (s.days[t]) s.days[t] = Math.max(s.days[t], s.xpDay[t]);
      this.after();
      if (LL.UI) LL.UI.xpToast(n);
      return n;
    },
    xpToday() { return this.s.xpDay[dateKey()] || 0; },
    goalXP() { return this.s.settings.dailyMin * 15; },
    /* daily plan */
    dailyGoalLessons() { return Math.max(1, Math.round(this.s.settings.dailyMin / 10)); },
    markBlock(kind, n) {
      const d = this.s.daily;
      if (kind === 'lesson') d.lesson += n || 1;
      else d[kind] = true;
      this.touchDay();
      this.save();
    },
    bump(name, n) { this.s.counters[name] = (this.s.counters[name] || 0) + (n || 1); this.mark(false); this.save(); }
  });

  /* ───────── level ───────── */
  const LEVEL_TITLES = ['تازه‌کار', 'کنجکاو', 'پرتلاش', 'هوشمند', 'جسور', 'حرفه‌ای', 'فرهیخته', 'نابغه', 'قهرمان', 'افسانه‌ای', 'کهکشانی', 'استاد'];
  LL.levelOf = function (xp) {
    let level = 1, need = 100, base = 0;
    while (xp >= base + need) { base += need; level++; need = 100 + (level - 1) * 40; }
    return { level, title: LEVEL_TITLES[Math.min(level - 1, LEVEL_TITLES.length - 1)], into: xp - base, need };
  };

  /* ───────── badges ───────── */
  const done = (s) => Store.doneCount();
  LL.BADGES = [
    { id: 'first', icon: 'seed', title: 'اولین قدم', desc: 'اولین درس رو تموم کردی', test: (s) => done(s) >= 1 },
    { id: 'l10', icon: 'rocket', title: 'ده تا', desc: '۱۰ درس تمام شد', test: (s) => done(s) >= 10 },
    { id: 'l50', icon: 'star', title: 'نیمه‌ی راه', desc: '۵۰ درس تمام شد', test: (s) => done(s) >= 50 },
    { id: 'l100', icon: 'medal', title: 'صد درس', desc: '۱۰۰ درس تمام شد', test: (s) => done(s) >= 100 },
    { id: 'all', icon: 'crown', title: 'کل مسیر', desc: 'همه‌ی درس‌های مسیر تموم شد', test: (s) => LL.Data.order.length > 0 && done(s) >= LL.Data.order.length },
    { id: 's3', icon: 'flame', title: 'سه روز پشت‌سرهم', desc: '۳ روز زنجیره', test: (s) => s.streak.best >= 3 },
    { id: 's7', icon: 'flame', title: 'یک هفته!', desc: '۷ روز زنجیره', test: (s) => s.streak.best >= 7 },
    { id: 's30', icon: 'flame', title: 'سی روز', desc: '۳۰ روز زنجیره', test: (s) => s.streak.best >= 30 },
    { id: 's100', icon: 'rainbow', title: 'صد روز', desc: '۱۰۰ روز زنجیره', test: (s) => s.streak.best >= 100 },
    { id: 'xp1', icon: 'bolt', title: 'هزار امتیاز', desc: 'به ۱۰۰۰ امتیاز رسیدی', test: (s) => s.xp >= 1000 },
    { id: 'xp5', icon: 'bolt', title: 'پنج هزار', desc: 'به ۵۰۰۰ امتیاز رسیدی', test: (s) => s.xp >= 5000 },
    { id: 'xp20', icon: 'bolt', title: 'بیست هزار', desc: 'به ۲۰۰۰۰ امتیاز رسیدی', test: (s) => s.xp >= 20000 },
    { id: 'w100', icon: 'books', title: 'صد کلمه', desc: '۱۰۰ کلمه یاد گرفتی', test: (s) => Object.keys(s.srs).length >= 100 },
    { id: 'w500', icon: 'books', title: 'پانصد کلمه', desc: '۵۰۰ کلمه یاد گرفتی', test: (s) => Object.keys(s.srs).length >= 500 },
    { id: 'w1500', icon: 'books', title: 'هزار و پانصد کلمه', desc: '۱۵۰۰ کلمه یاد گرفتی', test: (s) => Object.keys(s.srs).length >= 1500 },
    { id: 'perfect', icon: 'check', title: 'بی‌غلط', desc: 'یک درس رو بدون هیچ اشتباهی تموم کردی', test: (s) => Object.values(s.lessons).some((l) => l.done && l.best >= 100) },
    { id: 'mic10', icon: 'mic', title: 'صدات شنیده شد', desc: '۱۰ بار با میکروفون تمرین کردی', test: (s) => s.counters.recordings >= 10 },
    { id: 'mic50', icon: 'mic', title: 'گوینده', desc: '۵۰ بار با میکروفون تمرین کردی', test: (s) => s.counters.recordings >= 50 },
    { id: 'spk10', icon: 'target', title: 'تصحیح‌گیر', desc: '۱۰ بار صحبتت را تصحیح کردی', test: (s) => s.speech && s.speech.attempts >= 10 },
    { id: 'spk90', icon: 'sparkles', title: 'تلفظ درخشان', desc: 'یک جمله را با امتیاز ۹۰ یا بیشتر گفتی', test: (s) => s.speech && s.speech.best >= 90 },
    { id: 'write5', icon: 'pencil', title: 'نویسنده', desc: '۵ متن آزاد نوشتی', test: (s) => s.counters.writings >= 5 },
    { id: 'rev100', icon: 'brain', title: 'حافظه‌ی قوی', desc: '۱۰۰ مرور انجام دادی', test: (s) => s.counters.reviews >= 100 },
    { id: 'rev500', icon: 'brain', title: 'فراموش‌نکردنی', desc: '۵۰۰ مرور انجام دادی', test: (s) => s.counters.reviews >= 500 },
    ...SKILLS.map((k) => ({ id: 'sk-' + k, icon: LL.SKILL_META[k].icon, title: LL.SKILL_META[k].fa + ' رو جمع کردی', desc: '۱۰۰۰ امتیاز در مهارت ' + LL.SKILL_META[k].fa, test: (s) => s.xpSkill[k] >= 1000 }))
  ];
  Store.checkBadges = function () {
    const fresh = [];
    const all = LL.BADGES.concat(
      LL.Data.stages.filter((st) => st.badge !== false).map((st) => ({
        id: 'st-' + st.id, icon: st.icon || 'trophy', title: 'فاتح ' + st.title,
        desc: 'همه‌ی درس‌های مرحله‌ی «' + st.title + '» تموم شد',
        test: (s) => { const p = Store.stageProgress(st.id); return p.total > 0 && p.done >= p.total; }
      }))
    );
    for (const b of all) {
      if (this.s.badges[b.id]) continue;
      let ok = false;
      try { ok = b.test(this.s); } catch (e) { /* ignore */ }
      if (ok) { this.s.badges[b.id] = new Date().toISOString(); fresh.push(b); }
    }
    if (fresh.length && LL.UI) fresh.forEach((b, i) => setTimeout(() => LL.UI.badgeToast(b), 900 * i));
    return fresh;
  };

  /* ───────── content registry ───────── */
  const Data = (LL.Data = {
    stages: [], stage: {}, unit: {}, lessons: [], lesson: {}, packs: [], order: [], vocab: [], vocabById: {}, errors: [], warnings: [],
    stage(def) {
      def.units = (def.units || []).map((u) => ({ id: u.id, title: u.title, en: u.en || '', lessons: (u.lessons || []).slice() }));
      this.stages.push(def);
      this.stage[def.id] = def;
    },
    addLessons(arr) { this.lessons = this.lessons.concat(arr); },
    addPacks(arr) { this.packs = this.packs.concat(arr); },
    /** Loads data files in order with plain <script> tags (works from file:// too). */
    load(files, done) {
      let i = 0;
      const next = () => {
        if (i >= files.length) return done();
        const f = files[i++];
        const s = document.createElement('script');
        s.src = f + '?v=' + LL.VERSION;
        s.async = false;
        s.onload = next;
        s.onerror = () => { this.warnings.push('فایل محتوا هنوز نوشته نشده: ' + f); console.warn('[LingoLab] data file not found yet', f); next(); };
        document.head.appendChild(s);
      };
      next();
    },
    finalize() {
      const errs = this.errors, warns = this.warnings;
      this.lessons.forEach((l) => { if (!this.lesson[l.id]) this.lesson[l.id] = l; else errs.push('درس تکراری: ' + l.id); });
      for (const st of this.stages) {
        st.units.forEach((u, ui) => {
          u.stage = st.id; u.index = ui; u.all = u.lessons.slice(); this.unit[u.id] = u;
        });
      }
      for (const l of this.lessons) {
        const u = this.unit[l.unit];
        if (!u) { errs.push('درس ' + l.id + ' به واحد ناشناخته وصل است: ' + l.unit); continue; }
        l.stage = u.stage;
        if (!u.all.includes(l.id)) u.all.push(l.id);
      }
      // thematic packs become generated lessons inside their stage
      for (const p of this.packs) {
        const st = this.stage[p.stage];
        if (!st) { errs.push('پک «' + p.id + '» به مرحله‌ی ناشناخته وصل است'); continue; }
        const size = p.chunk || 8;
        const chunks = [];
        for (let i = 0; i < p.items.length; i += size) chunks.push(p.items.slice(i, i + size));
        const unit = { id: 'pk-' + p.id, title: p.title, en: p.en || '', stage: st.id, lessons: [], pack: p, all: [] };
        chunks.forEach((items, ci) => {
          const id = 'pk-' + p.id + '-' + (ci + 1);
          const lesson = LL.Gen.packLesson(p, unit, id, ci, chunks.length, items);
          unit.lessons.push(id); unit.all.push(id);
          this.lessons.push(lesson); this.lesson[id] = lesson;
        });
        this.unit[unit.id] = unit;
        const at = p.after ? st.units.findIndex((u) => u.id === p.after) : -1;
        st.units.splice(at >= 0 ? at + 1 : st.units.length, 0, unit);
      }
      for (const st of this.stages) {
        let n = 0;
        for (const u of st.units) {
          u.all.sort((a, b) => (u.lessons.indexOf(a) + 1 || 9e9) - (u.lessons.indexOf(b) + 1 || 9e9));
          const defined = u.all.filter((id) => this.lesson[id]);
          if (!defined.length && u.all.length) warns.push('واحد «' + u.title + '» (' + u.id + ') هنوز محتوا ندارد');
          for (const id of u.all) {
            const l = this.lesson[id];
            if (!l) { if (defined.length) errs.push('درس ' + id + ' تعریف نشده'); continue; }
            l.n = ++n; l.stage = st.id; l.unit = u.id;
            if (!l.title && this.titles && this.titles[id]) { l.title = this.titles[id][0]; l.en = this.titles[id][1]; }
            this.order.push(id);
          }
        }
        st.total = n;
      }
      this.order.forEach((id, i) => { this.lesson[id].idx = i; });
      this.index();
      if (warns.length) console.info('[LingoLab] content not written yet:', warns);
      if (errs.length) console.warn('[LingoLab] content problems:', errs);
      return errs;
    },
    /** Global vocabulary index: one entry per distinct word (first occurrence wins). */
    index() {
      this.vocab = []; this.vocabById = {};
      const seen = {};
      const reg = (item, lessonId, stage, cat) => {
        const key = norm(item.w).replace(/\s+/g, ' ');
        const id = lessonId + ':' + slug(key);
        let v = seen[key];
        if (!v) {
          v = { id, key, w: item.w, fa: item.fa, pr: item.pr || '', prFa: item.prFa || '', ipa: item.ipa || '', ex: item.ex || '', exFa: item.exFa || '',
                pos: item.pos || '', lesson: lessonId, stage, cat: cat || '' };
          seen[key] = v; this.vocab.push(v);
        }
        this.vocabById[id] = v;
        return v.id;
      };
      for (const id of this.order) {
        const l = this.lesson[id];
        l.vocabIds = [];
        for (const st of l.steps) {
          if (st.t !== 'vocab') continue;
          st.items = st.items.map((it) => (typeof it === 'string' ? { w: it, fa: '' } : it));
          for (const it of st.items) { const vid = reg(it, id, l.stage, it.cat || l.cat); if (!l.vocabIds.includes(vid)) l.vocabIds.push(vid); }
        }
        l.skillSet = [...new Set(l.steps.map((s) => s.skill).filter(Boolean))];
        if (!l.minutes) l.minutes = Math.max(4, Math.round(l.steps.filter((s) => s.t !== 'info').length * 0.7));
      }
      this.vocab.forEach((v, i) => { v.i = i; });
    },
    lessonsOf(unitId) { const u = this.unit[unitId]; return u ? u.all.slice() : []; },
    lessonsOfStage(stageId) { return this.order.filter((id) => this.lesson[id].stage === stageId); }
  });
  LL.VERSION = '1.6.0';
  LL.VERSION_CODE = 10600;

  /* ───────── router ───────── */
  const Router = (LL.Router = {
    routes: {},
    current: '',
    go(path) {
      if (location.hash === '#/' + path) this.run();
      else location.hash = '/' + path;
    },
    start() {
      window.addEventListener('hashchange', () => this.run());
      this.run();
    },
    run() {
      const raw = location.hash.replace(/^#\/?/, '') || 'home';
      const seg = raw.split('/').map((s) => decodeURIComponent(s));
      const name = seg[0] || 'home';
      const page = this.routes[name] || this.routes.home;
      if (LL.Run) LL.Run.leave();
      this.current = name + (seg[1] ? '/' + seg[1] : '');
      LL.UI.setTab(name);
      const view = LL.UI.view();
      clear(view);
      try {
        page(view, seg.slice(1));
      } catch (e) {
        console.error(e);
        view.append(h('div', { class: 'card' }, h('h3', { text: 'یک مشکلی پیش آمد' }), h('p', { text: 'این صفحه باز نشد. لطفاً صفحه رو دوباره بارگذاری کن.' }), h('pre', { class: 'err' }, String(e && e.message))));
      }
      window.scrollTo(0, 0);
    }
  });
})(window, document);

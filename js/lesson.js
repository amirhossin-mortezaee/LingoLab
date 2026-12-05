/* LingoLab — session runner: lessons, exams, labs and reviews all run through this */
(function (window, document) {
  'use strict';
  const LL = (window.LL = window.LL || {});
  const h = LL.h, clear = LL.clear, faNum = LL.faNum;
  const XP_FIRST = 10, XP_SECOND = 5;
  const PASS = 80;

  const Exam = (LL.Exam = {
    /** Picks a representative mix of auto-graded steps from the lessons of a unit or stage. */
    build(type, id) {
      const ids = type === 'unit' ? LL.Data.lessonsOf(id) : LL.Data.lessonsOfStage(id);
      const AUTO = ['choice', 'listen', 'listenpair', 'type', 'dict', 'unscramble', 'fill', 'tf', 'sort'];
      const plan = [];
      ids.forEach((lid) => {
        const l = LL.Data.lesson[lid];
        if (!l) return;
        const cand = l.steps.map((st, k) => ({ st, k })).filter((x) => AUTO.includes(x.st.t));
        if (!cand.length) return;
        LL.shuffle(cand).slice(0, type === 'unit' ? Math.min(2, cand.length) : 1).forEach((x) => plan.push({ l: lid, k: x.k }));
      });
      const addOne = (types) => {
        const c = ids.map((lid) => LL.Data.lesson[lid]).filter(Boolean)
          .flatMap((l) => l.steps.map((st, k) => ({ l: l.id, k, st }))).filter((x) => types.includes(x.st.t));
        if (c.length) plan.push(LL.pick(c));
      };
      addOne(['speak', 'speakq', 'dialogue']);
      addOne(['read', 'dialogue']);
      return LL.shuffle(plan);
    },
    stepsFrom(plan) { return plan.map(({ l, k }) => Object.assign({}, LL.Data.lesson[l] && LL.Data.lesson[l].steps[k])); }
  });

  const Run = (LL.Run = {
    cur: null,
    from: 'path',
    _key: null,

    /** Run.start('a1-03') · Run.start('exam:unit:a1-u1') · Run.start('exam:stage:a1') · Run.start({ kind, id, title, steps, onFinish }) */
    start(src, opts) {
      opts = opts || {};
      let s;
      if (typeof src === 'string') {
        if (src.indexOf('exam:') === 0) {
          const [, type, id] = src.split(':');
          const scope = type === 'unit' ? LL.Data.unit[id] : LL.Data.stage[id];
          if (!scope) { LL.UI.toast('این آزمون پیدا نشد', 'err'); return LL.Router.go('path'); }
          const eid = 'exam:' + type + ':' + id;
          const saved = LL.Store.s.active[eid];
          s = { kind: 'exam', id: eid, examType: type, examId: id, title: 'آزمون: ' + scope.title, plan: saved && saved.plan ? saved.plan : Exam.build(type, id) };
          s.steps = Exam.stepsFrom(s.plan);
        } else {
          const l = LL.Data.lesson[src];
          if (!l) { LL.UI.toast('این درس پیدا نشد: ' + src, 'err'); return LL.Router.go('path'); }
          s = { kind: 'lesson', id: src, title: l.title, steps: l.steps, lesson: l };
        }
      } else s = Object.assign({ kind: 'lab' }, src);
      s.res = []; s.i = 0; s.phase = 'main'; s.fails = []; s.main = s.steps.length;
      if (s.kind === 'lesson' || s.kind === 'exam') {
        const sv = LL.Store.s.active[s.id];
        if (sv && sv.i > 0 && sv.i < s.main && sv.res && sv.res.length >= sv.i) {
          s.i = sv.i; s.res = sv.res.slice(0, sv.i); s.fails = (sv.fails || []).filter((k) => k < sv.i);
          setTimeout(() => LL.UI.toast('ادامه از جایی که موندی 👌'), 500);
        } else delete LL.Store.s.active[s.id];
      }
      this.cur = s;
      this.from = opts.from || 'path';
      this.render();
    },

    render() {
      const s = this.cur, UI = LL.UI;
      UI.inLesson(true);
      const view = UI.view();
      clear(view);
      this.bar = UI.progress();
      this.countEl = h('span', { class: 'lesson-count' });
      this.body = h('div', { class: 'lesson-body' });
      this.foot = h('div', { class: 'lesson-foot' });
      view.append(h('div', { class: 'lesson' },
        h('div', { class: 'lesson-head' },
          h('button', { class: 'icon-btn', 'aria-label': 'خروج', title: 'خروج از درس', onclick: () => this.exit() }, LL.icon('x', 22)),
          h('div', { class: 'lesson-head-title' }, h('b', { text: s.title }), s.lesson && s.lesson.en ? h('span', { class: 'en-sub', dir: 'ltr' }, s.lesson.en) : null),
          this.countEl,
          this.bar.el),
        this.body, this.foot));
      this.show();
      if (this._key) document.removeEventListener('keydown', this._key);
      this._key = (e) => {
        if (e.key !== 'Enter' || e.defaultPrevented) return;
        if (e.target instanceof HTMLTextAreaElement) return;
        const b = this.foot.querySelector('.btn.primary');
        if (b) { e.preventDefault(); b.click(); }
      };
      document.addEventListener('keydown', this._key);
    },

    show() {
      const s = this.cur, st = s.steps[s.i];
      this.bar.set(s.i / s.steps.length);
      this.countEl.textContent = faNum(Math.min(s.i + 1, s.steps.length)) + ' / ' + faNum(s.steps.length);
      clear(this.body); clear(this.foot);
      window.scrollTo(0, 0);
      const fn = LL.Ex[st.t];
      if (!fn) { console.warn('[LingoLab] unknown step type', st.t); return this.next(); }
      const card = h('div', { class: 'step step-' + st.t + (st.skill ? ' sk-' + st.skill : '') });
      this.body.append(card);
      const ctx = this.ctx(st, card);
      try { fn(ctx); } catch (e) { console.error(e); card.append(h('div', { class: 'card' }, 'این تمرین نمایش داده نشد.')); }
      LL.autoDir(card);
    },

    ctx(st, card) {
      const self = this;
      const ctx = { step: st, s: this.cur, root: card, tries: 0, answered: false, skill: st.skill, review: this.cur.phase === 'review' };
      ctx.foot = (...els) => { clear(self.foot); els.forEach((e) => e && self.foot.append(e)); };
      ctx.next = () => self.next();
      ctx.check = (ok, info) => self.check(ctx, ok, info);
      ctx.complete = (o) => self.complete(ctx, o);
      /** Self-graded result that moves on immediately (used by review cards). */
      ctx.quick = (ok, xp) => {
        if (ctx.answered) return;
        ctx.answered = true;
        const r = self.rec(ctx);
        r.done = true; r.self = true; r.ok = !!ok; r.first = !!ok; r.tries = 1;
        r.xp = self.cur.phase === 'main' ? (ok ? xp : 2) : 0;
        self.award(r);
        LL.Audio.sfx(ok ? 'ok' : 'bad');
        self.next();
      };
      ctx.say = (t, o) => LL.Audio.say(t, o);
      ctx.slow = (t) => LL.Audio.saySlow(t);
      /** Move on by itself after a high-score pass (used by speaking steps). */
      ctx.autoNext = (delay) => {
        const idx = self.cur ? self.cur.i : -1;
        setTimeout(() => { if (self.cur && self.cur.i === idx) self.next(); }, delay || 1500);
      };
      return ctx;
    },

    rec(ctx) {
      const s = this.cur;
      return s.res[s.i] || (s.res[s.i] = { ok: false, first: false, xp: 0, skill: ctx.step.skill, tries: 0, self: false, done: false });
    },

    /** Auto-graded attempt: first success = full XP, success after a retry = half, two misses = answer revealed. */
    check(ctx, ok, info) {
      info = info || {};
      if (ctx.answered) return;
      const r = this.rec(ctx);
      if (ok) {
        ctx.answered = true;
        r.done = true; r.ok = true; r.first = ctx.tries === 0; r.tries = ctx.tries + 1;
        r.xp = this.cur.phase === 'main' ? (r.first ? XP_FIRST : XP_SECOND) * (ctx.step.xp || 1) : 0;
        if (info.reveal) info.reveal();
        LL.Audio.sfx('ok');
        this.award(r);
        this.feedback({ ok: true, xp: r.xp, note: info.note, why: info.why });
      } else {
        ctx.tries++;
        r.first = false;
        if (info.fatal || ctx.tries >= 2) {
          ctx.answered = true;
          r.done = true; r.ok = false; r.tries = ctx.tries;
          if (info.reveal) info.reveal();
          LL.Audio.sfx('bad');
          this.award(r);
          this.feedback({ ok: false, answer: info.answer, why: info.why });
        } else {
          LL.Audio.sfx('bad');
          if (info.onWrong) info.onWrong();
          this.feedback({ retry: true, note: info.wrongNote });
        }
      }
    },

    /** Self-assessed step (speaking, tracing, free writing): the learner decides how it went. */
    complete(ctx, o) {
      o = o || {};
      if (ctx.answered) return;
      ctx.answered = true;
      const r = this.rec(ctx);
      r.done = true; r.self = true; r.ok = o.ok !== false; r.first = r.ok; r.tries = 1;
      r.skill = o.skill || ctx.step.skill;
      const base = o.xp || 10;
      r.xp = this.cur.phase === 'main' ? (r.ok ? base : Math.round(base / 2)) : 0;
      if (r.ok) LL.Audio.sfx('ok');
      this.award(r);
      this.feedback({ ok: r.ok, xp: r.xp, note: o.note, why: o.why, title: o.title, answer: o.answer });
    },

    award(r) {
      const s = this.cur;
      if (s.phase === 'main') { if (!r.ok) s.fails.push(s.i); if (r.xp) LL.Store.addXP(r.xp, r.skill); }
      this.save();
    },

    feedback(o) {
      const box = h('div', { class: 'feedback ' + (o.ok ? 'good' : 'bad') + (o.retry ? ' retry' : '') });
      let title;
      if (o.retry) title = [h('span', { class: 'fb-icon', text: '❌' }), h('b', { text: 'نه! یک بار دیگه امتحان کن' })];
      else if (o.ok) title = [h('span', { class: 'fb-icon', text: '✅' }), h('b', { text: o.title || 'آفرین!' }), o.xp ? h('span', { class: 'fb-xp' }, '+' + faNum(o.xp), LL.icon('bolt', 14)) : null];
      else title = [h('span', { class: 'fb-icon', text: '📖' }), o.answer == null ? h('b', { text: 'جواب‌ها رو یک بار دیگه نگاه کن' }) : [h('b', { text: 'جواب درست:' }), h('span', { class: 'fb-answer' }, o.answer)]];
      box.append(h('div', { class: 'fb-title' }, title));
      if (o.note) box.append(h('div', { class: 'fb-note' }, o.note));
      if (o.why) box.append(h('div', { class: 'fb-why' }, o.why));
      if (!o.retry) box.append(h('button', { class: 'btn primary fb-next', type: 'button', onclick: () => this.next() }, 'ادامه', LL.icon('arrowL', 20)));
      this.foot.append(box);
      LL.autoDir(box);
      if (!o.retry) box.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    },

    save() {
      const s = this.cur;
      if (!s || (s.kind !== 'lesson' && s.kind !== 'exam') || s.phase !== 'main') return;
      const cur = s.res[s.i];
      const pos = cur && cur.done ? s.i + 1 : s.i;
      if (pos >= s.main) return;
      LL.Store.s.active[s.id] = { i: pos, res: s.res.slice(0, pos), fails: s.fails.filter((k) => k < pos), plan: s.plan || null };
      LL.Store.save();
    },

    next() {
      const s = this.cur;
      if (!s) return;
      if (s.cleanup) { s.cleanup(); s.cleanup = null; }
      LL.Audio.stop();
      s.i++;
      this.save();
      if (s.i >= s.steps.length) return this.endPhase();
      this.show();
    },

    /** Mistakes from the main phase come back once at the end of the session. */
    endPhase() {
      const s = this.cur;
      this.bar.set(1);
      if (s.phase === 'main' && s.fails.length && s.kind !== 'review') {
        const items = s.fails.slice(0, 8).map((k) => Object.assign({}, s.steps[k], { _again: true }));
        s.steps = s.steps.concat([{ t: 'inter', title: 'مرور اشتباه‌ها', text: LL.faNum(items.length) + ' مورد رو یک بار دیگه با هم تمرین کنیم.' }], items);
        s.phase = 'review';
        delete LL.Store.s.active[s.id];
        this.show();
        return;
      }
      this.finish();
    },

    summary() {
      const s = this.cur, main = s.res.slice(0, s.main).filter(Boolean);
      const pts = main.reduce((a, r) => a + (r.first ? 1 : r.ok ? 0.5 : 0), 0);
      const pct = main.length ? Math.round((pts / main.length) * 100) : 100;
      const bySkill = {};
      main.forEach((r) => { if (r.skill) bySkill[r.skill] = (bySkill[r.skill] || 0) + r.xp; });
      return { pct, xp: main.reduce((a, r) => a + r.xp, 0), bySkill, wrong: main.filter((r) => !r.ok).length, total: main.length };
    },

    finish() {
      const s = this.cur;
      LL.Mic.release();
      delete LL.Store.s.active[s.id];
      const sum = this.summary();
      if (s.onFinish) return s.onFinish(sum);
      if (s.kind === 'lesson') this.finishLesson(sum); else this.finishExam(sum);
    },

    resultScreen(...els) {
      LL.UI.inLesson(false);
      clear(this.body); clear(this.foot);
      this.body.append(h('div', { class: 'result' }, els));
    },

    skillBreakdown(bySkill) {
      return h('div', { class: 'skill-xp' }, LL.SKILLS.filter((k) => bySkill[k]).map((k) => h('span', { class: 'skill-chip', style: { '--c': LL.SKILL_META[k].color } }, LL.Icon(LL.SKILL_META[k].icon, 15), ' ' + LL.SKILL_META[k].fa, h('b', {}, '+' + faNum(bySkill[k])))));
    },

    finishLesson(sum) {
      const s = this.cur, l = s.lesson;
      const stars = sum.pct >= 97 ? 3 : sum.pct >= 75 ? 2 : 1;
      const bonus = 20 + (sum.pct === 100 ? 10 : 0);
      LL.Store.lessonDone(s.id, sum.pct, stars);
      LL.SRS.add(l.vocabIds);
      LL.Store.markBlock('lesson');
      LL.Store.addXP(bonus);
      LL.UI.confetti();
      LL.Audio.sfx('win');
      const nextId = LL.Store.nextLesson();
      const st = LL.UI.stars(stars);
      this.resultScreen(
        h('div', { class: 'result-hero' }, h('div', { class: 'result-emoji', text: stars === 3 ? '🏆' : stars === 2 ? '🌟' : '🌱' }),
          h('h2', { text: stars === 3 ? 'عالی بود!' : 'درس تمام شد!' }), st,
          h('p', { class: 'result-xp' }, h('span', { class: 'xp-n', dataset: { count: sum.xp + bonus } }, '+' + faNum(sum.xp + bonus)), LL.icon('bolt', 18), ' امتیاز')),
        this.skillBreakdown(sum.bySkill),
        h('div', { class: 'result-facts' },
          h('div', {}, h('b', { class: 'pct-n', dataset: { count: sum.pct } }, faNum(sum.pct) + '٪'), h('span', {}, 'دقت')),
          h('div', {}, h('b', {}, faNum(l.vocabIds.length)), h('span', {}, 'کلمه‌ی جدید')),
          h('div', {}, h('b', {}, faNum(sum.wrong)), h('span', {}, 'اشتباه که مرور شد'))),
        h('div', { class: 'result-actions' },
          nextId ? h('button', { class: 'btn primary big', type: 'button', onclick: () => this.start(nextId) }, 'درس بعدی', LL.icon('arrowL', 20)) : null,
          h('button', { class: 'btn ghost', type: 'button', onclick: () => this.exit() }, 'برگشت به فهرست')));
      LL.Motion && this.animateResult();
    },

    finishExam(sum) {
      const s = this.cur, pass = sum.pct >= PASS, Store = LL.Store;
      if (pass) {
        if (s.examType === 'unit') {
          const vocab = [];
          for (const id of LL.Data.lessonsOf(s.examId)) {
            const l = LL.Data.lesson[id];
            const rec = Store.s.lessons[id] || { tries: 0, best: 0, stars: 0, done: false };
            rec.done = true; rec.testOut = true; rec.at = new Date().toISOString();
            Store.s.lessons[id] = rec;
            vocab.push(...(l.vocabIds || []));
          }
          LL.SRS.add(vocab);
        } else {
          Store.s.exams = Store.s.exams || {};
          Store.s.exams[s.examId] = Math.max(Store.s.exams[s.examId] || 0, sum.pct);
        }
        Store.touchDay();
        Store.after();
        LL.UI.confetti();
        LL.Audio.sfx('win');
      }
      const retry = h('button', { class: 'btn ' + (pass ? 'ghost' : 'primary big'), type: 'button', onclick: () => { delete Store.s.active[s.id]; this.start(s.id); } }, pass ? 'دوباره آزمون بده' : 'دوباره امتحان کن', LL.icon('review', 20));
      const list = h('div', { class: 'result-list' });
      if (!pass && s.examType === 'unit') {
        list.append(h('p', { class: 'muted' }, 'پیشنهاد می‌کنم اول این درس‌ها رو مرور کنی:'));
        for (const id of LL.Data.lessonsOf(s.examId)) {
          const l = LL.Data.lesson[id];
          list.append(h('button', { class: 'list-row', type: 'button', onclick: () => this.start(id) }, h('span', { class: 'row-num', text: faNum(l.n) }), h('span', {}, l.title), Store.isDone(id) ? h('span', { class: 'row-done', text: '✓' }) : null, LL.icon('arrowL', 18)));
        }
      }
      this.resultScreen(
        h('div', { class: 'result-hero' }, h('div', { class: 'result-emoji', text: pass ? '🎉' : '💪' }),
          h('h2', { text: pass ? 'قبول شدی!' : 'هنوز آماده نیستی' }),
          h('p', { class: 'result-sub' }, pass ? (s.examType === 'unit' ? 'این واحد رو بلدی — درس‌هاش «انجام‌شده» علامت خوردن.' : 'نمره‌ی این مرحله ثبت شد.') : 'به ' + faNum(PASS) + '٪ نیاز داری؛ ' + faNum(sum.pct) + '٪ گرفتی. یه کم تمرین و دوباره امتحان بده.'),
          h('p', { class: 'result-xp' }, h('span', { class: 'xp-n', dataset: { count: sum.xp } }, '+' + faNum(sum.xp)), LL.icon('bolt', 18), ' امتیاز')),
        this.skillBreakdown(sum.bySkill), list,
        h('div', { class: 'result-actions' }, retry, h('button', { class: 'btn ghost', type: 'button', onclick: () => this.exit() }, 'برگشت به مسیر')));
      LL.Motion && this.animateResult();
    },

    /** Counts the result numbers up once the screen is in the DOM. */
    animateResult() {
      const root = this.body.querySelector('.result');
      if (!root || !LL.Motion || LL.Motion.calm()) return;
      setTimeout(() => {
        const xp = root.querySelector('.xp-n');
        if (xp) LL.Motion.count(xp, Number(xp.dataset.count), { dur: 800, prefix: '+' });
        const pct = root.querySelector('.pct-n');
        if (pct) LL.Motion.count(pct, Number(pct.dataset.count), { dur: 900, suffix: '٪' });
      }, 260);
    },

    exit() { LL.Router.go(this.from === 'lesson' ? 'path' : this.from); },

    /** Called by the router whenever the page changes: stop audio, free the mic, drop the session. */
    leave() {
      LL.Audio.stop();
      LL.Mic.release();
      if (this.cur && this.cur.cleanup) { this.cur.cleanup(); this.cur.cleanup = null; }
      if (this._key) { document.removeEventListener('keydown', this._key); this._key = null; }
      this.cur = null;
      LL.UI.inLesson(false);
    }
  });

  // #/lesson/<id>  ·  #/lesson/<id>/from/<page to return to>
  LL.Router.routes.lesson = (view, seg) => {
    if (!seg[0]) return LL.Router.go('path');
    LL.Run.start(seg[0], { from: seg[1] === 'from' && seg[2] ? seg[2] : 'path' });
  };
})(window, document);

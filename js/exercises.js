/* LingoLab — exercise renderers. Each receives a step context (ctx) and draws into ctx.root. */
(function (window, document) {
  'use strict';
  const LL = (window.LL = window.LL || {});
  const h = LL.h, clear = LL.clear, faNum = LL.faNum;
  const Ex = (LL.Ex = {});
  const S = () => LL.Store.s.settings;
  /* A high pronunciation score passes the step on its own (settings → «رد خودکار»). */
  const autoPassAt = () => { const set = S(); return set && set.autoPass !== false ? (set.passScore || 90) : 0; };
  const touch = ('ontouchstart' in window) || (navigator.maxTouchPoints || 0) > 0;
  const firstOf = (a) => (Array.isArray(a) ? a[0] : a);
  const nextBtn = (ctx, label) => h('button', { class: 'btn primary', type: 'button', onclick: () => ctx.next() }, label || 'بذار بریم', LL.icon('arrowL', 20));
  const escapeHtml = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ───────── shared pieces ───────── */
  function saySeq(list, onEach) {
    return (async () => {
      for (let i = 0; i < list.length; i++) {
        onEach(i, true);
        const ok = await LL.Audio.say(list[i]);
        onEach(i, false);
        if (!ok) return;
      }
    })();
  }

  /** Anything that can be listened to: browser speech, a letter clip or a phoneme clip. */
  function player(st) {
    if (st.letter) return { play: () => LL.Audio.letter(st.letter), slow: null, label: 'نام حرف' };
    if (st.ph) return { play: () => LL.Audio.phoneme(st.ph), slow: null, label: 'صدا' };
    if (st.spell) return {
      play: async () => { for (const ch of st.spell) { if (!(await LL.Audio.letter(ch))) return false; } return true; },
      slow: null, label: 'بملا گوش کن'
    };
    const text = st.say || (st.opts ? st.opts[st.a] : '');
    return { play: () => LL.Audio.say(text), slow: () => LL.Audio.saySlow(text), label: 'گوش کن', text };
  }
  function playRow(p, o) {
    o = o || {};
    const b = h('button', { class: 'play-big', type: 'button', title: o.title || 'گوش کن' }, LL.icon('speaker', 42), h('span', {}, p.label || 'گوش کن'));
    b.addEventListener('click', () => p.play());
    const row = h('div', { class: 'play-row' }, b);
    if (p.slow) {
      const s = h('button', { class: 'pill-btn', type: 'button', title: 'آهسته' }, LL.icon('turtle', 20), 'آهسته');
      s.addEventListener('click', () => p.slow());
      row.append(s);
    }
    return row;
  }

  function optionList(ctx, st, o) {
    o = o || {};
    const idx = st.fixed ? st.opts.map((_, i) => i) : LL.shuffle(st.opts.map((_, i) => i));
    const short = st.opts.every((x) => String(x).length <= 14);
    const list = h('div', { class: 'opts' + (st.opts.length > 4 && short ? ' grid' : '') });
    const btns = idx.map((i) => {
      const b = h('button', { class: 'opt', type: 'button' }, h('span', { class: 'opt-text' }, st.opts[i]));
      b.addEventListener('click', () => {
        if (b.disabled || ctx.answered) return;
        LL.Audio.sfx('tap');
        ctx.check(i === st.a, {
          answer: st.opts[st.a],
          why: st.why,
          onWrong: () => { b.classList.add('wrong'); b.disabled = true; },
          reveal: () => {
            btns.forEach((x, k) => { x.disabled = true; x.classList.toggle('correct', idx[k] === st.a); });
            if (o.sayAnswer) LL.Audio.say(st.opts[st.a]);
          }
        });
      });
      list.append(b);
      return b;
    });
    return list;
  }

  function answerInput(placeholder) {
    return h('input', { class: 'answer-input', dir: 'ltr', type: 'text', lang: 'en', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', placeholder: placeholder || 'اینجا بنویس…' });
  }

  /** On-screen English keyboard: auto on touch devices, toggleable everywhere. */
  function withOsk(inp, st) {
    const setting = S().osk;
    let show = st.osk === true || (st.osk !== false && (setting === 'on' || (setting === 'auto' && touch)));
    const wrap = h('div', { class: 'osk-wrap' });
    const kb = LL.UI.osk(inp);
    const link = h('button', { class: 'link-btn', type: 'button' });
    const render = () => {
      clear(wrap);
      LL.setRich(link, show ? '⌨️ کیبورد روی صفحه (روشن)' : '⌨️ کیبورد روی صفحه (خاموش)');
      if (show) { wrap.append(kb); inp.inputMode = 'none'; } else inp.inputMode = 'text';
    };
    link.addEventListener('click', () => { show = !show; render(); });
    inp.addEventListener('focus', () => { if (!show) inp.inputMode = 'text'; });
    render();
    return { link, wrap };
  }

  const hintOf = (text, everyWord) => {
    const words = String(text).split(/\s+/);
    if (everyWord) return words.map((w) => w[0] + ' ' + '_'.repeat(Math.max(1, w.length - 1))).join('   ');
    return words[0][0] + ' ' + '_'.repeat(Math.max(1, words[0].length - 1)) + (words.length > 1 ? '  + ' + faNum(words.length - 1) + ' کلمه‌ی دیگه' : '');
  };

  function typedCheck(ctx, inp, o) {
    if (ctx.answered) return;
    const val = inp.value;
    if (!val.trim()) return LL.UI.toast('اول یه جواب بنویس ✍️');
    if (LL.hasPersian(val)) { LL.UI.toast('به انگلیسی بنویس! کیبورد رو روی EN بذار یا از «کیبورد روی صفحه» استفاده کن.', 'warn'); inp.select(); return; }
    const r = LL.judge(val, o.answers, o.cs);
    const lock = () => { inp.disabled = true; inp.classList.add('correct'); inp.blur(); };
    if (r === 'exact') { ctx.check(true, { why: o.why, reveal: lock }); if (o.say) LL.Audio.say(o.say); }
    else if (r === 'near') { ctx.tries = Math.max(ctx.tries, 1); ctx.check(true, { why: o.why, reveal: lock, note: 'تقریباً درست بود — املای درستش: ' + o.display }); }
    else {
      ctx.check(false, {
        answer: o.display, why: o.why,
        onWrong: () => { inp.classList.add('shake'); setTimeout(() => inp.classList.remove('shake'), 400); inp.select(); if (o.hint) { o.hintEl.textContent = o.hint(); LL.autoDir(o.hintEl); } },
        reveal: () => { inp.disabled = true; inp.blur(); inp.value = o.display; inp.classList.add('reveal'); }
      });
    }
  }

  function typedCard(ctx, st, o) {
    const card = h('div', { class: 'card' });
    const p = o.player || (st.say || st.letter || st.ph || st.spell ? player(st) : null);
    if (st.show) card.append(h('div', { class: 'show-en' + (st.big ? ' big-letter' : ''), dir: 'ltr' }, st.show));
    card.append(h('div', { class: 'q-text' }, o.q || st.q || 'بنویس'));
    if (p) card.append(playRow(p));
    const inp = answerInput(o.placeholder);
    const hint = h('div', { class: 'hint', 'aria-live': 'polite' });
    const osk = withOsk(inp, st);
    const checkBtn = h('button', { class: 'btn primary', type: 'button' }, 'بررسی');
    const doCheck = () => typedCheck(ctx, inp, { answers: o.answers, cs: !!st.cs, display: o.display, say: o.say, why: st.why, hint: o.hint, hintEl: hint });
    checkBtn.addEventListener('click', doCheck);
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); doCheck(); } });
    card.append(h('div', { class: 'input-row' }, inp, checkBtn), hint, osk.link, osk.wrap);
    ctx.root.append(card);
    if (p && S().autoPlay) setTimeout(() => p.play(), 350);
  }

  /** Multiple-choice questions shown one after another inside a text/listening step. */
  function questionFlow(ctx, host, qs, startLabel) {
    let wrong = 0, k = 0;
    const finish = () => {
      if (wrong === 0) ctx.check(true, { why: ctx.step.why });
      else if (wrong === 1) { ctx.tries = 1; ctx.check(true, { why: ctx.step.why }); }
      else { ctx.tries = 2; ctx.check(false, { answer: null }); }
    };
    const next = () => {
      if (k >= qs.length) return finish();
      const q = qs[k++];
      const block = h('div', { class: 'qa-item' }, h('div', { class: 'q-text' }, faNum(k) + '. ' + q.q));
      const opts = LL.shuffle(q.opts.map((_, i) => i));
      const btns = opts.map((i) => {
        const b = h('button', { class: 'opt', type: 'button' }, h('span', { class: 'opt-text' }, q.opts[i]));
        b.addEventListener('click', () => {
          if (block.classList.contains('done')) return;
          block.classList.add('done');
          btns.forEach((x, j) => { x.disabled = true; x.classList.toggle('correct', opts[j] === q.a); });
          if (i !== q.a) { wrong++; b.classList.add('wrong'); LL.Audio.sfx('bad'); } else LL.Audio.sfx('ok');
          if (q.why) block.append(h('div', { class: 'opt-why' }, q.why));
          setTimeout(next, 60);
        });
        return b;
      });
      block.append(h('div', { class: 'opts' }, btns));
      host.append(block);
      LL.autoDir(block);
      block.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    };
    if (startLabel !== false) {
      const start = h('button', { class: 'btn primary', type: 'button' }, startLabel || 'حالا سؤال‌ها');
      start.addEventListener('click', () => { start.remove(); next(); });
      host.append(start);
    } else next();
  }

  function passageBlock(st) {
    const box = h('div', { class: 'passage' });
    if (st.title) box.append(h('h3', { class: 'read-title' }, st.title));
    String(st.text || '').split(/\n\s*\n/).filter((x) => x.trim()).forEach((para) => {
      const p = h('p', { dir: 'ltr' });
      para.trim().split(/(?<=[.!?])\s+/).forEach((sen) => {
        const s = h('span', { class: 'sentence', title: 'برای شنیدن کلیک کن' }, sen);
        s.addEventListener('click', () => { box.querySelectorAll('.sentence.on').forEach((x) => x.classList.remove('on')); s.classList.add('on'); LL.Audio.say(sen); });
        p.append(s, ' ');
      });
      box.append(p);
    });
    const full = st.say || String(st.text || '').replace(/\n+/g, ' ');
    const tools = h('div', { class: 'passage-tools' }, LL.UI.speakBtn(full), LL.UI.slowBtn(full));
    if (st.fa) tools.append(h('details', { class: 'trans' }, h('summary', {}, 'ترجمه'), h('div', {}, st.fa)));
    box.append(tools);
    return box;
  }

  function boldKeys(show, keys) {
    let html = escapeHtml(show);
    (keys || []).forEach((k) => { html = html.replace(new RegExp('\\b(' + escapeHtml(k).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')\\b', 'gi'), '<b>$1</b>'); });
    return html;
  }

  /** Microphone widget: record → listen to yourself next to the teacher → self-rate. */
  function recorder(o) {
    const box = h('div', { class: 'recorder' });
    const wave = h('canvas', { class: 'wave', width: 320, height: 44 });
    const wc = wave.getContext('2d');
    let bars = new Array(48).fill(0);
    const draw = () => {
      wc.clearRect(0, 0, wave.width, wave.height);
      bars.forEach((v, i) => {
        const bh = Math.max(2, v * (wave.height - 6));
        wc.fillStyle = i === bars.length - 1 ? '#e17055' : v > 0.06 ? '#6c5ce7' : 'rgba(120,120,150,.3)';
        wc.fillRect(i * 6, (wave.height - bh) / 2, 4, bh);
      });
    };
    const btn = h('button', { class: 'rec-btn', type: 'button', 'aria-label': 'ضبط' }, LL.icon('mic', 26), h('span', {}, 'ضبط صدات'));
    const status = h('div', { class: 'rec-status' }, 'روی دکمه بزن، بلند بگو؛ دوباره بزن تا ضبط تموم شه.');
    const tools = h('div', { class: 'rec-tools' });
    let active = false, timer = 0, rated = false, autoDone = false;
    /** Single exit point: manual 👍/💪 or an automatic high-score pass. */
    const rate = (ok, auto) => {
      if (auto) {
        if (autoDone) return;
        autoDone = true;
        rated = true;
        box.classList.add('rated');
        const b = h('div', { class: 'rec-auto' }, '✅ نمره‌ی بالا — خودکار رفتیم مرحله‌ی بعد');
        tools.append(b);
        LL.autoDir(b);
        o.onRate(true, true);
        return;
      }
      if (rated) return;
      rated = true;
      box.classList.add('rated');
      o.onRate(ok, false);
    };
    draw();
    btn.addEventListener('click', async () => {
      if (active) return finish();
      try { await LL.Mic.start((lvl) => { bars.push(lvl); bars.shift(); draw(); }); }
      catch (e) {
        clear(tools);
        status.textContent = e.message || 'میکروفون در دسترس نیست.';
        if (o.onMicError) o.onMicError(e);
        tools.append(h('div', { class: 'fallback' },
          h('p', { class: 'muted' }, 'میکروفون لازم نیست: بلند بلند و آرام‌آرام دو بار تکرار کن، بعد تأیید بزن.'),
          h('button', { class: 'btn good', type: 'button', onclick: () => { clear(tools); if (o.afterRecord) o.afterRecord(); rate(true); } }, 'بلند تکرار کردم ✅')));
        return;
      }
      active = true;
      btn.classList.add('on');
      btn.lastChild.textContent = 'توقف';
      LL.setRich(status, 'در حال ضبط… 🔴');
      timer = setTimeout(finish, 20000);
    });
    async function finish() {
      clearTimeout(timer);
      const r = await LL.Mic.stop();
      LL.Mic.release();
      active = false;
      btn.classList.remove('on');
      btn.lastChild.textContent = 'دوباره ضبط';
      bars = new Array(48).fill(0);
      draw();
      if (!r || r.ms < 350) { status.textContent = 'خیلی کوتاه بود؛ دوباره امتحان کن.'; return; }
      LL.Store.bump('recordings');
      clear(tools);
      const flash = (b, p) => { box.querySelectorAll('.playing').forEach((x) => x.classList.remove('playing')); b.classList.add('playing'); Promise.resolve(p).then(() => b.classList.remove('playing')); };
      const mine = h('button', { class: 'pill-btn', type: 'button' }, LL.icon('play', 18), 'صدای تو');
      mine.addEventListener('click', () => flash(mine, LL.Audio.file(r.url)));
      const teacher = h('button', { class: 'pill-btn', type: 'button' }, LL.icon('play', 18), 'صدای معلم');
      teacher.addEventListener('click', () => flash(teacher, LL.Audio.say(o.text)));
      const spoke = Math.min(100, Math.round((r.voicedMs / r.ms) * 100));
      tools.append(
        h('div', { class: 'rec-plays' }, mine, teacher),
        h('div', { class: 'rec-stats muted small' }, (r.ms / 1000).toFixed(1) + ' ثانیه · ' + faNum(spoke) + '٪ حرف زدن'),
        h('div', { class: 'rec-rate' },
          h('button', { class: 'btn good', type: 'button', onclick: () => rate(true) }, '👍 خوب بود'),
          h('button', { class: 'btn warn', type: 'button', onclick: () => rate(false) }, '💪 باید تمرین کنم')));
      status.textContent = 'حالا صدات رو گوش کن و با صدای معلم مقایسه‌ش کن.';
      if (o.afterRecord) o.afterRecord();
    }
    box.append(wave, btn, status, tools);
    if (o.check && LL.Speech) {
      const passAt = autoPassAt();
      box.append(LL.Speech.check(o.text, {
        tag: 'تصحیح',
        hint: 'یا دوباره بگو تا ببینم کدام کلمه‌ها را باید واضح‌تر بگی.',
        passScore: passAt,
        onPass: () => rate(true, true)
      }));
    }
    return box;
  }

  /** Tracing canvas: dashed guide letter, finger/mouse strokes, live coverage %. */
  function traceBox(ch, onDone) {
    const css = 150;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const px = Math.round(css * dpr);
    const wrap = h('div', { class: 'trace-box' });
    const guide = h('canvas', { class: 'trace-guide', width: px, height: px });
    const user = h('canvas', { class: 'trace-user', width: px, height: px });
    const pct = h('div', { class: 'trace-pct' }, '۰٪');
    const font = Math.round(px * 0.72) + 'px Andika, "Century Gothic", "Comic Sans MS", "Segoe UI", Arial, sans-serif';
    const mid = px / 2 + px * 0.04;
    const g = guide.getContext('2d');
    g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    g.lineWidth = 2 * dpr; g.setLineDash([5 * dpr, 5 * dpr]); g.strokeStyle = 'rgba(108,92,231,.55)';
    g.strokeText(ch, px / 2, mid);
    g.setLineDash([]); g.fillStyle = 'rgba(108,92,231,.10)';
    g.fillText(ch, px / 2, mid);
    const m = document.createElement('canvas');
    m.width = px; m.height = px;
    const mc = m.getContext('2d');
    mc.font = font; mc.textAlign = 'center'; mc.textBaseline = 'middle'; mc.fillStyle = '#000';
    mc.fillText(ch, px / 2, mid);
    const data = mc.getImageData(0, 0, px, px).data;
    const mask = new Uint8Array(px * px);
    let total = 0;
    for (let i = 0; i < mask.length; i++) if (data[i * 4 + 3] > 100) { mask[i] = 1; total++; }
    const covered = new Uint8Array(px * px);
    let cov = 0, last = null, finished = false;
    const u = user.getContext('2d');
    u.lineWidth = 13 * dpr; u.lineCap = 'round'; u.lineJoin = 'round'; u.strokeStyle = 'rgba(225,112,85,.78)'; u.fillStyle = u.strokeStyle;
    const r = Math.round(16 * dpr), r2 = r * r;
    const mark = (x, y) => {
      const x0 = Math.max(0, x - r), x1 = Math.min(px - 1, x + r), y0 = Math.max(0, y - r), y1 = Math.min(px - 1, y + r);
      for (let yy = y0; yy <= y1; yy++) for (let xx = x0; xx <= x1; xx++) {
        if ((xx - x) * (xx - x) + (yy - y) * (yy - y) > r2) continue;
        const k = yy * px + xx;
        if (mask[k] && !covered[k]) { covered[k] = 1; cov++; }
      }
      const p = Math.min(100, Math.round((cov / total) * 100));
      pct.textContent = faNum(p) + '٪';
      if (p >= 85 && !finished) { finished = true; wrap.classList.add('done'); LL.setRich(pct, '✅ ' + faNum(p) + '٪'); onDone(); }
    };
    const pos = (e) => { const b = user.getBoundingClientRect(); return [Math.round((e.clientX - b.left) * (px / b.width)), Math.round((e.clientY - b.top) * (px / b.height))]; };
    user.addEventListener('pointerdown', (e) => { e.preventDefault(); try { user.setPointerCapture(e.pointerId); } catch (x) { /* ignore */ } last = pos(e); u.beginPath(); u.arc(last[0], last[1], u.lineWidth / 2, 0, Math.PI * 2); u.fill(); mark(last[0], last[1]); });
    user.addEventListener('pointermove', (e) => { if (!last) return; const p = pos(e); u.beginPath(); u.moveTo(last[0], last[1]); u.lineTo(p[0], p[1]); u.stroke(); last = p; mark(p[0], p[1]); });
    const up = () => { last = null; };
    user.addEventListener('pointerup', up);
    user.addEventListener('pointercancel', up);
    wrap.reset = () => { u.clearRect(0, 0, px, px); covered.fill(0); cov = 0; finished = false; wrap.classList.remove('done'); pct.textContent = '۰٪'; };
    wrap.append(h('div', { class: 'trace-label' }, h('span', { class: 'hand' }, ch)), h('div', { class: 'trace-stack' }, guide, user), pct);
    return wrap;
  }

  /* ───────── step types ───────── */
  Ex.info = (ctx) => {
    const st = ctx.step;
    ctx.root.append(h('div', { class: 'card info' }, h('div', { class: 'info-html', html: st.html || '' })));
    ctx.root.addEventListener('click', (e) => { const t = e.target.closest('[data-say]'); if (t) LL.Audio.say(t.dataset.say); });
    ctx.foot(nextBtn(ctx, st.btn));
  };

  Ex.vocab = (ctx) => {
    const st = ctx.step, UI = LL.UI, lessonId = ctx.s.lesson ? ctx.s.lesson.id : ctx.s.id;
    const vs = st.items.map((it) => LL.Data.vocabById[lessonId + ':' + LL.slug(LL.norm(it.w))] || Object.assign({ id: '' }, it));
    const wrap = h('div', { class: 'vocab-list' });
    const playAll = h('button', { class: 'pill-btn', type: 'button' }, LL.icon('speaker', 18), 'شنیدن همه');
    playAll.addEventListener('click', () => {
      if (playAll.disabled) return;
      playAll.disabled = true;
      saySeq(vs.map((v) => v.say || v.w), (i, on) => wrap.children[i] && wrap.children[i].classList.toggle('playing', on)).then(() => { playAll.disabled = false; });
    });
    ctx.root.append(h('div', { class: 'vocab-head' }, h('h3', {}, st.title || 'کلمه‌های جدید'), h('span', { class: 'muted' }, faNum(vs.length) + ' کلمه'), playAll), wrap);
    vs.forEach((v) => wrap.append(UI.vocabCard(v)));
    ctx.foot(nextBtn(ctx, 'بذار بریم سر تمرین'));
  };

  Ex.choice = (ctx) => {
    const st = ctx.step;
    const card = h('div', { class: 'card' });
    if (st.show) card.append(h('div', { class: 'show-en', dir: 'ltr' }, h('span', {}, st.show), st.say ? null : LL.UI.speakBtn(st.show)));
    if (st.say) card.append(playRow(player(st)));
    card.append(h('div', { class: 'q-text' }, st.q), optionList(ctx, st, { sayAnswer: !st.show }));
    ctx.root.append(card);
  };

  Ex.listen = (ctx) => {
    const st = ctx.step;
    ctx.root.append(h('div', { class: 'card center' }, playRow(player(st)), h('div', { class: 'q-text' }, st.q || 'چی شنیدی؟'), optionList(ctx, st, { sayAnswer: !st.letter && !st.ph })));
    if (S().autoPlay) setTimeout(() => player(st).play(), 350);
  };

  Ex.listenpair = (ctx) => {
    const st = ctx.step;
    const s2 = Object.assign({}, st, { opts: st.pair, fixed: true });
    ctx.root.append(h('div', { class: 'card center' }, h('div', { class: 'pair-hint' }, 'دقت کن، بعد انتخاب کن'), playRow(player(s2)), h('div', { class: 'q-text' }, st.q || 'کدوم رو شنیدی؟'), optionList(ctx, s2, { sayAnswer: false })));
    if (S().autoPlay) setTimeout(() => player(s2).play(), 350);
  };

  Ex.type = (ctx) => {
    const st = ctx.step, answers = Array.isArray(st.a) ? st.a : [st.a];
    typedCard(ctx, st, { answers, display: firstOf(answers), say: st.say, hint: () => 'شروع می‌شه با: ' + hintOf(firstOf(answers)) });
  };

  Ex.dict = (ctx) => {
    const st = ctx.step, text = st.say;
    typedCard(ctx, st, {
      q: st.q || 'چی شنیدی؟ بنویس.',
      answers: st.a ? (Array.isArray(st.a) ? st.a : [st.a]) : [text],
      display: text,
      hint: () => 'حرف اول هر کلمه: ' + hintOf(text, true)
    });
  };

  Ex.unscramble = (ctx) => {
    const st = ctx.step, words = st.words.slice();
    const answer = (st.a || words.join(' ')).trim();
    const okList = (Array.isArray(st.a) ? st.a : [answer]).map((a) => a.trim());
    let bank = LL.shuffle(words.map((_, i) => i)), line = [], locked = false;
    const card = h('div', { class: 'card' });
    card.append(h('div', { class: 'q-text' }, st.q || 'کلمه‌ها رو به ترتیب درست بچین.', st.fa ? h('span', { class: 'q-sub' }, '«' + st.fa + '»') : null));
    const lineEl = h('div', { class: 'scram-line', dir: 'ltr' });
    const bankEl = h('div', { class: 'scram-bank', dir: 'ltr' });
    const msg = h('div', { class: 'hint' });
    const render = () => {
      clear(lineEl); clear(bankEl);
      if (!line.length) lineEl.append(h('span', { class: 'scram-ph' }, 'اینجا بچین'));
      line.forEach((wi, pos) => {
        const b = h('button', { class: 'token', type: 'button' }, words[wi]);
        b.addEventListener('click', () => { if (ctx.answered || locked) return; LL.Audio.sfx('tap'); line.splice(pos, 1); bank.push(wi); render(); });
        lineEl.append(b);
      });
      bank.forEach((wi, pos) => {
        const b = h('button', { class: 'token bank', type: 'button' }, words[wi]);
        b.addEventListener('click', () => {
          if (ctx.answered || locked) return;
          LL.Audio.sfx('tap');
          bank.splice(pos, 1);
          line.push(wi);
          render();
          if (!bank.length) check();
        });
        bankEl.append(b);
      });
    };
    const check = () => {
      const got = line.map((wi) => words[wi]).join(' ');
      locked = true;
      if (okList.includes(got)) { ctx.check(true, { why: st.why }); LL.Audio.say(got); return; }
      ctx.check(false, {
        answer,
        onWrong: () => { lineEl.classList.add('shake'); setTimeout(() => lineEl.classList.remove('shake'), 400); msg.textContent = 'ترتیب درست نیست. با کلیک، کلمه‌ها رو برگردون و دوباره بچین.'; locked = false; },
        reveal: () => {
          const used = new Set();
          line = answer.split(/\s+/).map((t) => { let k = -1; for (let i = 0; i < words.length; i++) if (!used.has(i) && words[i] === t) { k = i; break; } if (k < 0) k = 0; used.add(k); return k; });
          bank = [];
          render();
          lineEl.classList.add('correct');
          msg.textContent = '';
          LL.Audio.say(answer);
        }
      });
    };
    render();
    card.append(lineEl, bankEl, msg);
    ctx.root.append(card);
  };

  Ex.fill = (ctx) => {
    const st = ctx.step;
    const parts = String(st.text).split(/_+/);
    const n = parts.length - 1;
    const answers = [];
    const raw = Array.isArray(st.a) ? st.a : [st.a];
    for (let i = 0; i < n; i++) { const a = raw[i] != null ? raw[i] : raw[raw.length - 1]; answers.push(Array.isArray(a) ? a : [a]); }
    const filled = parts.reduce((acc, p, i) => acc + p + (i < n ? firstOf(answers[i]) : ''), '');
    const card = h('div', { class: 'card' });
    card.append(h('div', { class: 'q-text' }, st.q || 'جای خالی‌ها رو پر کن'));
    const line = h('div', { class: 'fill-line', dir: 'ltr' });
    const inputs = [];
    parts.forEach((p, i) => {
      if (p) line.append(h('span', {}, p));
      if (i < n) {
        const inp = h('input', { class: 'blank', dir: 'ltr', type: 'text', lang: 'en', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', size: Math.min(14, Math.max(3, firstOf(answers[i]).length + 2)) });
        inputs.push(inp);
        line.append(inp);
      }
    });
    const msg = h('div', { class: 'hint' });
    let focusIdx = 0;
    inputs.forEach((inp, i) => {
      inp.addEventListener('focus', () => { focusIdx = i; });
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); doCheck(); } });
    });
    const chips = h('div', { class: 'chips' });
    if (st.opts && st.opts.length) st.opts.forEach((o) => {
      const c = h('button', { class: 'chip', type: 'button' }, o);
      c.addEventListener('click', () => {
        if (ctx.answered) return;
        const inp = inputs[focusIdx] || inputs[0];
        inp.value = o;
        LL.Audio.sfx('tap');
        if (focusIdx + 1 < inputs.length) inputs[focusIdx + 1].focus(); else inp.blur();
      });
      chips.append(c);
    });
    const osk = withOsk(inputs[0], st);
    const checkBtn = h('button', { class: 'btn primary', type: 'button' }, 'بررسی');
    const doCheck = () => {
      if (ctx.answered) return;
      if (inputs.some((x) => !x.value.trim())) return LL.UI.toast('جای خالی‌ها رو پر کن ✍️');
      if (inputs.some((x) => LL.hasPersian(x.value))) return LL.UI.toast('به انگلیسی بنویس!', 'warn');
      const res = inputs.map((x, i) => LL.judge(x.value, answers[i]));
      if (res.every((r) => r !== 'wrong')) {
        if (res.includes('near')) ctx.tries = Math.max(ctx.tries, 1);
        ctx.check(true, { why: st.why, reveal: () => inputs.forEach((x) => { x.disabled = true; x.classList.add('correct'); x.blur(); }) });
        LL.Audio.say(st.say || filled);
      } else {
        ctx.check(false, {
          answer: filled, why: st.why,
          onWrong: () => { inputs.forEach((x, i) => { if (res[i] === 'wrong') { x.classList.add('shake'); x.value = ''; setTimeout(() => x.classList.remove('shake'), 400); } }); (inputs[res.indexOf('wrong')] || inputs[0]).focus(); },
          reveal: () => inputs.forEach((x, i) => { x.disabled = true; x.blur(); x.value = firstOf(answers[i]); x.classList.add('reveal'); })
        });
      }
    };
    checkBtn.addEventListener('click', doCheck);
    card.append(line, chips, h('div', { class: 'input-row' }, checkBtn), msg, osk.link, osk.wrap);
    ctx.root.append(card);
  };

  Ex.match = (ctx) => {
    const st = ctx.step, pairs = st.pairs.slice(0, 8);
    let selL = -1, selR = -1, matched = 0, wrong = 0, busy = false;
    const card = h('div', { class: 'card' });
    card.append(h('div', { class: 'q-text' }, st.q || 'هر کلمه رو به معنی‌ش وصل کن'));
    const colL = h('div', { class: 'match-col', dir: 'ltr' }), colR = h('div', { class: 'match-col' });
    const mk = (col, i, text) => {
      const b = h('button', { class: 'match-item', type: 'button', 'data-i': i }, text);
      b.addEventListener('click', () => click(b, col === colL, i));
      col.append(b);
    };
    LL.shuffle(pairs.map((_, i) => i)).forEach((i) => mk(colL, i, pairs[i][0]));
    LL.shuffle(pairs.map((_, i) => i)).forEach((i) => mk(colR, i, pairs[i][1]));
    const find = (col, i) => col.querySelector(`[data-i="${i}"]`);
    function click(b, left, i) {
      if (busy || ctx.answered) return;
      const col = left ? colL : colR;
      if (left) LL.Audio.say(pairs[i][0]);
      col.querySelectorAll('.sel').forEach((x) => x.classList.remove('sel'));
      if ((left ? selL : selR) === i) { if (left) selL = -1; else selR = -1; return; }
      b.classList.add('sel');
      if (left) selL = i; else selR = i;
      if (selL < 0 || selR < 0) return;
      busy = true;
      const bl = find(colL, selL), br = find(colR, selR);
      if (selL === selR) {
        matched++;
        bl.classList.remove('sel'); br.classList.remove('sel');
        bl.classList.add('ok'); br.classList.add('ok');
        LL.Audio.sfx('tap');
        busy = false; selL = selR = -1;
        if (matched === pairs.length) { if (wrong) ctx.tries = 1; ctx.check(true, { why: st.why }); }
      } else {
        wrong++;
        bl.classList.add('miss'); br.classList.add('miss');
        LL.Audio.sfx('bad');
        setTimeout(() => { bl.classList.remove('sel', 'miss'); br.classList.remove('sel', 'miss'); selL = selR = -1; busy = false; }, 550);
      }
    }
    card.append(h('div', { class: 'match-grid' }, colL, colR));
    ctx.root.append(card);
  };

  Ex.tf = (ctx) => {
    const st = ctx.step, items = st.items || st.statements || [];
    const card = h('div', { class: 'card' });
    if (st.text) card.append(passageBlock(st));
    if (st.title) card.append(h('div', { class: 'q-text' }, st.title));
    card.append(h('div', { class: 'q-text' }, 'درسته یا غلط؟'));
    let wrong = 0, done = 0;
    items.forEach((it) => {
      const row = h('div', { class: 'tf-row' }, h('div', { class: 'tf-text' }, it.s));
      const yes = h('button', { class: 'tf-btn yes', type: 'button' }, '✓ درست');
      const no = h('button', { class: 'tf-btn no', type: 'button' }, '✗ غلط');
      const ans = (v) => {
        if (ctx.answered || row.classList.contains('done')) return;
        row.classList.add('done');
        yes.disabled = no.disabled = true;
        const ok = v === !!it.v;
        if (ok) (v ? yes : no).classList.add('right');
        else { wrong++; (v ? yes : no).classList.add('wrongpick'); (v ? no : yes).classList.add('right'); }
        if (ok) LL.Audio.sfx('ok'); else LL.Audio.sfx('bad');
        if (it.why) row.append(h('div', { class: 'opt-why' }, it.why));
        if (++done === items.length) {
          if (wrong === 0) ctx.check(true, { why: st.why });
          else if (wrong === 1) { ctx.tries = 1; ctx.check(true, { why: st.why }); }
          else { ctx.tries = 2; ctx.check(false, { answer: null }); }
        }
      };
      yes.addEventListener('click', () => ans(true));
      no.addEventListener('click', () => ans(false));
      row.append(h('div', { class: 'tf-btns' }, yes, no));
      card.append(row);
    });
    ctx.root.append(card);
  };

  Ex.read = (ctx) => {
    const st = ctx.step, qs = st.questions || [];
    const card = h('div', { class: 'card' });
    card.append(passageBlock(st));
    ctx.root.append(card);
    if (!qs.length) return ctx.foot(h('button', { class: 'btn primary', type: 'button', onclick: () => ctx.complete({ xp: 5, note: 'خوندنت عالی بود' }) }, 'خوندم، بذار بریم'));
    questionFlow(ctx, card, qs);
  };

  Ex.dialogue = (ctx) => {
    const st = ctx.step, lines = st.lines, UI = LL.UI;
    const speakers = [...new Set(lines.map((l) => l.who))];
    const side = (who) => speakers.indexOf(who) % 2;
    const card = h('div', { class: 'card' });
    const chat = h('div', { class: 'chat' });
    const bubbles = lines.map((ln) => {
      const fa = ln.fa ? h('div', { class: 'bubble-fa hidden' }, ln.fa) : null;
      const b = h('div', { class: 'bubble s' + side(ln.who) },
        h('div', { class: 'bubble-who' }, ln.who),
        h('div', { class: 'bubble-en', dir: 'ltr' }, h('span', {}, ln.en), UI.speakBtn(ln.en)), fa);
      b.addEventListener('click', (e) => { if (!e.target.closest('button') && fa) fa.classList.toggle('hidden'); });
      chat.append(b);
      return b;
    });
    const playAll = h('button', { class: 'pill-btn', type: 'button' }, LL.icon('play', 18), 'پخش همه');
    playAll.addEventListener('click', async () => {
      if (playAll.disabled) return;
      playAll.disabled = true;
      for (let i = 0; i < lines.length; i++) {
        bubbles[i].classList.add('on');
        const ok = await LL.Audio.say(lines[i].en, { pitch: side(lines[i].who) === 0 ? 0.9 : 1.15 });
        bubbles[i].classList.remove('on');
        if (!ok) break;
      }
      playAll.disabled = false;
    });
    card.append(h('div', { class: 'card-head' }, h('h3', { class: 'read-title' }, st.title || 'گوش کن به گفتگو'), playAll),
      h('div', { class: 'muted small' }, 'روی هر حباب کلیک کنی ترجمه‌ش رو می‌بینی.'), chat);
    ctx.root.append(card);
    if (S().autoPlay) setTimeout(() => playAll.click(), 400);
    if (st.role != null) return rolePlay(ctx, card, st, lines, speakers);
    if (st.questions && st.questions.length) return questionFlow(ctx, card, st.questions);
    ctx.foot(h('button', { class: 'btn primary', type: 'button', onclick: () => ctx.complete({ xp: 5, note: 'گوش دادی، عالی' }) }, 'شنیدم، بذار بریم'));
  };

  function rolePlay(ctx, card, st, lines, speakers) {
    const roleIdx = typeof st.role === 'number' ? st.role - 1 : speakers.indexOf(st.role);
    const mine = lines.filter((l) => speakers.indexOf(l.who) === roleIdx).slice(0, 3);
    const panel = h('div', { class: 'card sub' }, h('div', { class: 'q-text' }, 'حالا نوبت توئه! جمله‌های «' + (speakers[roleIdx] || 'تو') + '» رو با صدای خودت بگو.'));
    const start = h('button', { class: 'btn primary', type: 'button' }, 'شروع بازی نقش');
    card.append(start);
    start.addEventListener('click', () => {
      start.remove();
      card.append(panel);
      let i = 0, good = 0;
      const nextLine = () => {
        if (i >= mine.length) return ctx.complete({ ok: good >= Math.ceil(mine.length / 2), xp: 15, title: 'نقش‌ات رو بازی کردی!', note: good === mine.length ? 'صدات عالی بود!' : 'تمرین بیشتر کمکت می‌کنه — بعداً دوباره امتحانش کن.' });
        const ln = mine[i++];
        panel.append(h('div', { class: 'role-line' }, LL.UI.sayLine(ln.en, { slow: true }), ln.fa ? h('div', { class: 'muted' }, ln.fa) : null),
          recorder({ text: ln.en, check: true, onRate: (ok) => { if (ok) good++; nextLine(); } }));
        LL.autoDir(panel);
        panel.lastElementChild.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      };
      nextLine();
    });
  }

  Ex.speak = (ctx) => {
    const st = ctx.step, text = st.say, UI = LL.UI, show = st.show || text;
    const card = h('div', { class: 'card' });
    card.append(h('div', { class: 'q-text' }, st.q || 'گوش کن و بعد از معلم تکرار کن'));
    card.append(h('div', { class: 'speak-row' }, h('div', { class: 'speak-target', dir: 'ltr' }, h('div', { html: boldKeys(show, st.keys) }), h('div', { class: 'muted small' }, st.showSub || '')), UI.speakBtn(text, { big: true }), UI.slowBtn(text)));
    if (st.fa) card.append(h('div', { class: 'muted' }, st.fa));
    if (st.tip) card.append(h('div', { class: 'tip' }, st.tip));
    card.append(recorder({
      text,
      check: true,
      onRate: (ok, auto) => {
        ctx.complete({ ok, xp: 15, note: ok ? 'عالی! دقیقاً همین‌طوری' : 'اشکالی نداره؛ بعداً دوباره تمرینش می‌کنیم.' });
        if (auto) ctx.autoNext(1600);
      }
    }));
    ctx.root.append(card);
    if (S().autoPlay) setTimeout(() => LL.Audio.say(text), 350);
  };

  Ex.speakq = (ctx) => {
    const st = ctx.step, UI = LL.UI;
    const card = h('div', { class: 'card' });
    card.append(h('div', { class: 'q-text' }, 'به این سؤال با صدای بلند جواب بده'),
      h('div', { class: 'speak-q', dir: 'ltr' }, h('span', {}, st.q), UI.speakBtn(st.q)),
      st.qFa ? h('div', { class: 'muted' }, st.qFa) : null);
    const model = h('div', { class: 'model hidden' },
      h('div', { class: 'model-title' }, '✨ یک جواب نمونه:'), UI.sayLine(st.model, { slow: true }),
      st.modelFa ? h('div', { class: 'muted' }, st.modelFa) : null,
      st.tip ? h('div', { class: 'tip' }, st.tip) : null);
    card.append(recorder({
      text: st.model,
      afterRecord: () => model.classList.remove('hidden'),
      onRate: (ok, auto) => {
        ctx.complete({ ok, xp: 20, note: ok ? 'جوابتی شبیه نمونه — آفرین!' : 'اشکالی نداره؛ بعداً دوباره تمرینش می‌کنیم.' });
        if (auto) ctx.autoNext(1600);
      }
    }), model);
    ctx.root.append(card);
    setTimeout(() => LL.Audio.say(st.q), 350);
  };

  Ex.trace = (ctx) => {
    const st = ctx.step, targets = st.targets || [st.letter];
    const card = h('div', { class: 'card center' });
    card.append(h('div', { class: 'q-text' }, st.q || 'با انگشت یا ماوس روی حروف بکش'));
    const row = h('div', { class: 'trace-row' });
    const done = new Set();
    const boxes = targets.map((ch) => {
      const t = traceBox(ch, () => { done.add(ch); if (done.size === targets.length) ctx.complete({ ok: true, xp: 10, note: 'خط‌کشیت عالی بود!' }); });
      row.append(t);
      return t;
    });
    card.append(row, h('button', { class: 'btn ghost', type: 'button', onclick: () => { boxes.forEach((b) => b.reset()); done.clear(); } }, '🧽 پاک کردن همه'));
    ctx.root.append(card);
  };

  const FINGER = {};
  'qaz'.split('').forEach((k) => (FINGER[k] = 'انگشت کوچک دست چپ'));
  'wsx'.split('').forEach((k) => (FINGER[k] = 'انگشت حلقه‌ی چپ'));
  'edc'.split('').forEach((k) => (FINGER[k] = 'انگشت میانی چپ'));
  'rftgvb'.split('').forEach((k) => (FINGER[k] = 'انگشت اشاره‌ی چپ'));
  'yhnujm'.split('').forEach((k) => (FINGER[k] = 'انگشت اشاره‌ی راست'));
  'ik'.split('').forEach((k) => (FINGER[k] = 'انگشت میانی راست'));
  'ol'.split('').forEach((k) => (FINGER[k] = 'انگشت حلقه‌ی راست'));
  'p'.split('').forEach((k) => (FINGER[k] = 'انگشت کوچک دست راست'));
  FINGER[' '] = 'شست';

  Ex.keytyping = (ctx) => {
    const st = ctx.step, chars = [...st.text];
    const card = h('div', { class: 'card' });
    card.append(h('div', { class: 'q-text' }, st.label || 'این‌ها رو تایپ کن'));
    const hidden = h('input', { class: 'typing-hidden', type: 'text', inputmode: 'none', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', 'aria-label': 'محل تایپ' });
    const tiles = h('div', { class: 'tiles', dir: 'ltr' });
    const els = chars.map((c) => { const t = h('span', { class: 'tile' + (c === ' ' ? ' space' : '') }, c === ' ' ? '␣' : c); tiles.append(t); return t; });
    const hint = h('div', { class: 'hint center-text' });
    /* in-app keyboard by default; the phone's own keyboard is one tap away */
    const kb = LL.UI.osk(hidden, {
      autoLower: false, focus: false,
      onKey: (ch) => {
        if (ch !== 'Backspace') return;
        if (pos > 0) { pos--; render(); }
      }
    });
    const btnApp = h('button', { class: 'pill-btn on', type: 'button', 'aria-pressed': 'true' }, '⌨️ کیبورد برنامه');
    const btnSys = h('button', { class: 'pill-btn', type: 'button', 'aria-pressed': 'false' }, '📱 کیبورد گوشی');
    const modes = h('div', { class: 'kb-modes' }, btnApp, btnSys);
    const setMode = (native) => {
      hidden.inputMode = native ? 'text' : 'none';
      kb.style.display = native ? 'none' : '';
      btnApp.classList.toggle('on', !native);
      btnSys.classList.toggle('on', native);
      btnApp.setAttribute('aria-pressed', String(!native));
      btnSys.setAttribute('aria-pressed', String(native));
      if (native) hidden.focus({ preventScroll: true });
      else { hidden.blur(); btnApp.blur(); btnSys.blur(); }
    };
    btnApp.addEventListener('click', () => setMode(false));
    btnSys.addEventListener('click', () => setMode(true));
    let pos = 0, errors = 0, typed = 0, t0 = 0;
    const render = () => {
      els.forEach((el, i) => { el.classList.toggle('done', i < pos); el.classList.toggle('cur', i === pos); });
      kb.querySelectorAll('.next').forEach((k) => k.classList.remove('next'));
      const nx = chars[pos];
      // digits and punctuation live on the second layer — switch to it automatically
      if (kb.setSym) kb.setSym(!!nx && nx !== ' ' && !/[a-z]/i.test(nx));
      const key = nx === ' ' ? 'space' : nx && nx.toLowerCase();
      const k = key && kb.querySelector(`[data-k="${key}"]`);
      if (k) k.classList.add('next');
      hint.textContent = nx ? 'بعدی: ' + (nx === ' ' ? 'فاصله' : nx) + ' — ' + (FINGER[nx] || '') : '';
      hint.dir = '';
      LL.autoDir(hint);
    };
    const feed = (ch) => {
      if (pos >= chars.length || ctx.answered) return;
      if (!t0) t0 = performance.now();
      typed++;
      if (ch.toLowerCase() === chars[pos].toLowerCase()) pos++;
      else { errors++; els[pos].classList.add('err'); setTimeout(() => els[pos] && els[pos].classList.remove('err'), 300); }
      render();
      if (pos >= chars.length) {
        const acc = (typed - errors) / typed, sec = (performance.now() - t0) / 1000;
        hidden.blur();
        ctx.complete({ ok: acc >= 0.9, xp: 12, note: faNum(Math.round(acc * 100)) + '٪ درستی · ' + faNum(Math.round(typed / Math.max(sec, 1) * 60)) + ' حرف در دقیقه' });
      }
    };
    hidden.addEventListener('input', () => { const v = hidden.value; hidden.value = ''; for (const ch of v) feed(ch); });
    hidden.addEventListener('keydown', (e) => {
      if (e.key !== 'Backspace') return;
      e.preventDefault();
      if (pos > 0) { pos--; render(); }
    });
    const onKey = (e) => {
      if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); feed(e.key); }
    };
    document.addEventListener('keydown', onKey);
    ctx.s.cleanup = () => document.removeEventListener('keydown', onKey);
    card.append(tiles, hint, modes, kb, hidden);
    ctx.root.append(card);
    setMode(false);
    render();
  };

  Ex.abc = (ctx) => {
    const st = ctx.step, A = LL.Data.alphabet, UI = LL.UI;
    let pos = 0;
    const seen = new Set();
    const card = h('div', { class: 'card abc-card' });
    const dots = h('div', { class: 'dots' });
    const counter = h('span', { class: 'muted' });
    function render() {
      const ch = st.letters[pos], L = A[ch.toLowerCase()] || {}, sounds = L.sounds || [];
      seen.add(pos);
      clear(card);
      const big = h('button', { class: 'abc-big', type: 'button', title: 'نام حرف رو بشنو' }, h('span', { class: 'hand' }, ch.toUpperCase() + ch.toLowerCase()));
      big.addEventListener('click', () => LL.Audio.letter(ch));
      card.append(h('div', { class: 'abc-top' }, big,
        h('div', { class: 'abc-btns' },
          h('button', { class: 'pill-btn', type: 'button', onclick: () => LL.Audio.letter(ch) }, LL.icon('speaker', 18), 'نام حرف'),
          sounds.map((s, i) => h('button', { class: 'pill-btn', type: 'button', onclick: () => (s.code ? LL.Audio.phoneme(s.code) : LL.Audio.say(s.w)) }, LL.icon('speaker', 18), 'صدای حرف' + (sounds.length > 1 ? ' ' + faNum(i + 1) : '')))),
        L.fa ? h('div', { class: 'abc-fa' }, L.fa) : null));
      sounds.forEach((s) => card.append(h('div', { class: 'abc-word' },
        h('span', { class: 'vocab-emoji' }, LL.Icon.word(s.w)),
        h('div', { class: 'abc-word-text' }, h('div', { dir: 'ltr' }, h('b', {}, s.w), s.ipa ? h('span', { class: 'ipa' }, ' /' + s.ipa + '/') : null), h('span', { class: 'muted' }, s.fa)),
        UI.speakBtn(s.w))));
      if (L.tip) card.append(h('div', { class: 'tip' }, L.tip));
      const traceWrap = h('div', { class: 'abc-trace' });
      const tb = h('button', { class: 'btn ghost', type: 'button' }, '✍️ این حرف رو بنویس');
      tb.addEventListener('click', () => { tb.remove(); traceWrap.append(traceBox(ch.toUpperCase(), () => {}), traceBox(ch.toLowerCase(), () => {})); });
      card.append(traceWrap, tb);
      card.append(h('div', { class: 'abc-nav' },
        h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'قبلی', onclick: () => nav(-1) }, LL.icon('arrowR', 26)),
        dots,
        h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'بعدی', onclick: () => nav(1) }, LL.icon('arrowL', 26))));
      clear(dots);
      st.letters.forEach((_, i) => dots.append(h('i', { class: i === pos ? 'on' : seen.has(i) ? 'seen' : '' })));
      counter.textContent = faNum(seen.size) + ' از ' + faNum(st.letters.length) + ' حرف';
      LL.Audio.letter(ch);
    }
    const nav = (d) => { pos = (pos + d + st.letters.length) % st.letters.length; render(); };
    ctx.root.append(h('div', { class: 'vocab-head' }, h('div', { class: 'q-text' }, st.q || 'روی هر حرف بزن تا اسمش و صداش رو بشنوی'), counter), card);
    ctx.foot(nextBtn(ctx, 'بذار بریم سر تمرین'));
    render();
  };

  Ex.phon = (ctx) => {
    const st = ctx.step, T = LL.Data.phonemeBy, UI = LL.UI;
    let pos = 0;
    const seen = new Set();
    const card = h('div', { class: 'card phon-card' });
    const dots = h('div', { class: 'dots' });
    const counter = h('span', { class: 'muted' });
    function render() {
      const P = T[st.phonemes[pos]] || {}, more = P.more || [], file = P.file || P.code;
      seen.add(pos);
      clear(card);
      card.append(h('div', { class: 'phon-top' },
        h('button', { class: 'phon-ipa', type: 'button', dir: 'ltr', title: 'صدا رو بشنو' }, P.ipa || '?'),
        h('div', { class: 'phon-btns' },
          h('button', { class: 'pill-btn', type: 'button', onclick: () => LL.Audio.phoneme(file) }, LL.icon('speaker', 18), 'شنیدن صدا'),
          P.spell ? h('div', { class: 'phon-spell' }, 'معمولاً این‌طوری نوشته می‌شه: ', h('span', { dir: 'ltr' }, h('b', {}, P.spell))) : null)));
      card.querySelector('.phon-ipa').addEventListener('click', () => LL.Audio.phoneme(file));
      card.append(h('div', { class: 'abc-word' },
        h('span', { class: 'vocab-emoji' }, LL.Icon.word(P.w)),
        h('div', { class: 'abc-word-text' }, h('div', { dir: 'ltr' }, h('b', {}, P.w), h('span', { class: 'ipa' }, ' /' + P.ipa + '/')), h('span', { class: 'muted' }, P.fa)),
        UI.speakBtn(P.w)));
      if (more.length) card.append(h('div', { class: 'phon-more' }, h('div', { class: 'muted small' }, 'کلمه‌های دیگه با همین صدا (کلیک کن):'), h('div', { class: 'chips ltr' }, more.map((w) => { const c = h('button', { class: 'chip', type: 'button', dir: 'ltr' }, w); c.addEventListener('click', () => LL.Audio.say(w)); return c; }))));
      if (P.tip) card.append(h('div', { class: 'tip' }, P.tip));
      card.append(h('div', { class: 'abc-nav' },
        h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'قبلی', onclick: () => nav(-1) }, LL.icon('arrowR', 26)),
        dots,
        h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'بعدی', onclick: () => nav(1) }, LL.icon('arrowL', 26))));
      clear(dots);
      st.phonemes.forEach((_, i) => dots.append(h('i', { class: i === pos ? 'on' : seen.has(i) ? 'seen' : '' })));
      counter.textContent = faNum(seen.size) + ' از ' + faNum(st.phonemes.length) + ' صدا';
      LL.Audio.phoneme(file);
    }
    const nav = (d) => { pos = (pos + d + st.phonemes.length) % st.phonemes.length; render(); };
    ctx.root.append(h('div', { class: 'vocab-head' }, h('div', { class: 'q-text' }, st.q || 'به هر صدا گوش کن'), counter), card);
    ctx.foot(nextBtn(ctx, 'بذار بریم سر تمرین'));
    render();
  };

  Ex.sort = (ctx) => {
    const st = ctx.step, cats = st.cats;
    let sel = -1, placed = 0, wrong = 0;
    const card = h('div', { class: 'card' });
    card.append(h('div', { class: 'q-text' }, st.q || 'هر کلمه رو انتخاب کن و بعد گروه درستش رو بزن'));
    const bank = h('div', { class: 'chips ltr' });
    const items = LL.shuffle(st.items);
    const chips = items.map((it) => {
      const ch = h('button', { class: 'chip', type: 'button', dir: 'ltr' }, it.x);
      ch.addEventListener('click', () => {
        if (ch.classList.contains('placed') || ctx.answered) return;
        sel = ch.classList.contains('sel') ? -1 : chips.indexOf(ch);
        chips.forEach((x, j) => x.classList.toggle('sel', j === sel));
        LL.Audio.say(it.x);
      });
      bank.append(ch);
      return ch;
    });
    const boxes = cats.map((c, ci) => {
      const b = h('div', { class: 'sort-box' }, h('div', { class: 'sort-title' }, c));
      b.addEventListener('click', () => {
        if (ctx.answered) return;
        if (sel < 0) return LL.UI.toast('اول یک کلمه انتخاب کن');
        const it = items[sel], ch = chips[sel];
        if (it.c === ci) {
          LL.Audio.sfx('tap');
          ch.classList.remove('sel');
          ch.classList.add('placed');
          b.append(h('span', { class: 'sorted', dir: 'ltr' }, it.x));
          sel = -1;
          if (++placed === items.length) { if (wrong) ctx.tries = 1; ctx.check(true, { why: st.why }); }
        } else { wrong++; ch.classList.add('shake'); setTimeout(() => ch.classList.remove('shake'), 400); }
      });
      return b;
    });
    card.append(bank, h('div', { class: 'sort-grid' }, boxes));
    ctx.root.append(card);
  };

  Ex.write = (ctx) => {
    const st = ctx.step, UI = LL.UI, kws = st.keywords || [], min = st.minWords || 8;
    const card = h('div', { class: 'card' });
    card.append(h('div', { class: 'q-text' }, st.prompt), h('div', { class: 'muted small' }, 'حداقل ' + faNum(min) + ' کلمه · فقط به انگلیسی'));
    const ta = h('textarea', { class: 'writing', dir: 'ltr', lang: 'en', rows: 6, placeholder: 'Write here…', spellcheck: 'false' });
    const count = h('div', { class: 'count' }, '۰ کلمه');
    ta.addEventListener('input', () => { count.textContent = faNum(ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0) + ' کلمه'; });
    const out = h('div', { class: 'write-out' });
    const osk = withOsk(ta, st);
    const check = h('button', { class: 'btn primary', type: 'button' }, 'بررسی');
    check.addEventListener('click', () => {
      if (ctx.answered) return;
      const text = ta.value.trim();
      if (!text) return UI.toast('اول متنت رو بنویس ✍️');
      if (LL.hasPersian(text)) return UI.toast('متن رو به انگلیسی بنویس', 'warn');
      ta.disabled = true; check.disabled = true; osk.link.disabled = true; clear(osk.wrap);
      const words = text.split(/\s+/).length, low = text.toLowerCase();
      const found = kws.filter((k) => low.includes(k.toLowerCase()));
      clear(out).append(h('div', { class: 'write-check' },
        h('div', { class: 'wc ' + (words >= min ? 'ok' : 'warn') }, words >= min ? '✅ تعداد کلمه کافی بود' : '⚠️ کلمه‌ها کم بودن (' + faNum(words) + ' از ' + faNum(min) + ')'),
        kws.length ? h('div', { class: 'kw' }, h('div', {}, 'کلمه‌ها و عبارت‌های مورد انتظار:'), h('div', { class: 'kw-list', dir: 'ltr' }, kws.map((k) => h('span', { class: 'kw-tag ' + (found.includes(k) ? 'ok' : 'miss') }, k)))) : null,
        h('div', { class: 'model' }, h('div', { class: 'model-title' }, '✨ یک نمونه‌ی خوب:'), UI.sayLine(st.model, { slow: true }), st.modelFa ? h('div', { class: 'muted' }, st.modelFa) : null),
        h('div', { class: 'rec-rate' },
          h('button', { class: 'btn good', type: 'button', onclick: () => { LL.Store.bump('writings'); ctx.complete({ ok: true, xp: 20, note: 'نوشتنت رو دوست داشتم!' }); } }, '👍 جوابم خوب بود'),
          h('button', { class: 'btn warn', type: 'button', onclick: () => { LL.Store.bump('writings'); ctx.complete({ ok: false, xp: 10, title: 'نوشته‌ات رو ذخیره کردیم', note: 'متن نمونه رو یک بار با صدای بلند بخون و دفعه‌ی بعد دوباره امتحان کن.' }); } }, '💪 باید بهتر بنویسم'))));
      LL.autoDir(out);
      out.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
    card.append(ta, count, check, osk.link, osk.wrap, out);
    ctx.root.append(card);
  };

  Ex.inter = (ctx) => {
    const st = ctx.step;
    ctx.root.append(h('div', { class: 'card center inter' }, h('div', { class: 'inter-emoji' }, LL.icon('sparkles', 52, { tile: true })), h('h2', {}, st.title || ''), h('p', { class: 'muted' }, st.text || '')));
    ctx.foot(nextBtn(ctx, st.btn));
  };

  /* SRS card: recognition (see the word), listening (hear it) or production (type it). */
  Ex.srs = (ctx) => {
    const st = ctx.step, v = st.v, UI = LL.UI, mode = st.mode;
    const card = h('div', { class: 'card' });
    const back = h('div', { class: 'srs-back hidden' });
    const rate = (ok) => { LL.SRS.grade(v.id, ok); ctx.quick(ok, mode === 'prod' ? 8 : 5); };
    back.append(UI.vocabCard(v), h('div', { class: 'rec-rate' },
      h('button', { class: 'btn warn', type: 'button', onclick: () => rate(false) }, '🤔 یادم نیامد'),
      h('button', { class: 'btn good', type: 'button', onclick: () => rate(true) }, '😄 بلدم')));
    if (mode === 'prod') {
      const inp = answerInput();
      const osk = withOsk(inp, st);
      const ok = h('button', { class: 'btn primary', type: 'button' }, 'بررسی');
      const go = () => {
        if (!inp.value.trim()) return UI.toast('اول بنویس');
        const good = LL.judge(inp.value, v.w) !== 'wrong';
        LL.SRS.grade(v.id, good);
        inp.disabled = true; ok.disabled = true; osk.link.disabled = true; clear(osk.wrap);
        inp.classList.add(good ? 'correct' : 'reveal');
        if (!good) inp.value = v.w;
        card.append(h('div', { class: 'rec-rate' }, h('button', { class: 'btn primary', type: 'button', onclick: () => ctx.quick(good, 8) }, 'ادامه', LL.icon('arrowL', 18))));
      };
      ok.addEventListener('click', go);
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); go(); } });
      card.append(h('div', { class: 'q-text' }, 'به انگلیسی چی می‌شه؟'), h('div', { class: 'srs-fa' }, LL.Icon.word(v.w, 26), ' ', v.fa), h('div', { class: 'input-row' }, inp, ok), osk.link, osk.wrap);
    } else {
      const front = h('div', { class: 'srs-front' });
      if (mode === 'listen') {
        const p = player({ say: v.say || v.w });
        front.append(playRow(p), h('div', { class: 'q-text' }, 'این کلمه رو شنیدی. معنیش رو یادت بیار، بعد جواب رو ببین.'));
        if (S().autoPlay) setTimeout(() => p.play(), 350);
      } else {
        front.append(h('div', { class: 'srs-word', dir: 'ltr' }, h('b', {}, v.w), UI.speakBtn(v.say || v.w)), UI.pron(v), h('div', { class: 'q-text' }, 'معنیش رو یادت بیار، بعد جواب رو ببین.'));
        if (S().autoPlay) setTimeout(() => LL.Audio.say(v.say || v.w), 350);
      }
      front.append(h('button', { class: 'btn primary', type: 'button', onclick: () => { front.classList.add('hidden'); back.classList.remove('hidden'); } }, 'نمایش جواب'));
      card.append(front);
    }
    card.append(back);
    ctx.root.append(card);
  };
})(window, document);

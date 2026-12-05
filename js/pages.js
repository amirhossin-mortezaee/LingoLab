/* LingoLab — pages: home, path, review, labs, dictionary, stats, settings, daily plan */
(function (window, document) {
  'use strict';
  const LL = (window.LL = window.LL || {});
  const h = LL.h, clear = LL.clear, faNum = LL.faNum, UI = LL.UI;
  const S = () => LL.Store.s;
  const D = () => LL.Data;
  const P = (LL.Pages = {});

  /* ───────── speaking practice prompts ───────── */
  const SPEAKING_PROMPTS = [
    { id: 'd1', level: 'A1', cat: 'روزمره', en: 'I usually wake up at seven.', fa: 'معمولاً ساعت هفت بیدار می‌شوم.' },
    { id: 'd2', level: 'A2', cat: 'روزمره', en: 'Could I have a glass of water, please?', fa: 'می‌شود یک لیوان آب به من بدهید؟' },
    { id: 'd3', level: 'A2', cat: 'روزمره', en: "I'm going to visit my family this weekend.", fa: 'این آخر هفته می‌روم خانواده‌ام را ببینم.' },
    { id: 'd4', level: 'A2', cat: 'روزمره', en: "She doesn't like coffee in the morning.", fa: 'او صبح‌ها قهوه دوست ندارد.' },
    { id: 'd5', level: 'A2', cat: 'روزمره', en: 'What time does the meeting start?', fa: 'جلسه ساعت چند شروع می‌شود؟' },
    { id: 'd6', level: 'B1', cat: 'روزمره', en: "I've been learning English for two years.", fa: 'دو سال است که انگلیسی یاد می‌گیرم.' },
    { id: 't1', level: 'A2', cat: 'سفر', en: 'How do I get to the train station?', fa: 'چطور به ایستگاه قطار بروم؟' },
    { id: 't2', level: 'B1', cat: 'سفر', en: 'Could you tell me where the nearest bank is?', fa: 'می‌شود بگویید نزدیک‌ترین بانک کجاست؟' },
    { id: 't3', level: 'A2', cat: 'سفر', en: "I'd like to check in, please.", fa: 'می‌خواهم پذیرش کنم، لطفاً.' },
    { id: 't4', level: 'A2', cat: 'سفر', en: 'Is breakfast included in the price?', fa: 'صبحانه در قیمت هست؟' },
    { id: 't5', level: 'B1', cat: 'سفر', en: 'My flight has been delayed for two hours.', fa: 'پروازم دو ساعت تأخیر داشته.' },
    { id: 't6', level: 'A1', cat: 'سفر', en: 'Do you accept credit cards?', fa: 'کارت اعتباری قبول می‌کنید؟' },
    { id: 'w1', level: 'A2', cat: 'کار و آیلتس', en: 'I work as a software engineer.', fa: 'من به عنوان مهندس نرم‌افزار کار می‌کنم.' },
    { id: 'w2', level: 'B1', cat: 'کار و آیلتس', en: 'In my opinion, remote work has both advantages and disadvantages.', fa: 'به نظر من دورکاری هم مزایا دارد هم معایب.' },
    { id: 'w3', level: 'B1', cat: 'کار و آیلتس', en: "I'd like to talk about a place I visited last year.", fa: 'می‌خواهم درباره‌ی جایی صحبت کنم که سال گذشته رفتم.' },
    { id: 'w4', level: 'B1', cat: 'کار و آیلتس', en: 'One of the main reasons is the cost of living.', fa: 'یکی از دلایل اصلی، هزینه‌ی زندگی است.' },
    { id: 'w5', level: 'B1', cat: 'کار و آیلتس', en: 'Although it was difficult, I learned a lot from the experience.', fa: 'با اینکه سخت بود، از تجربه‌اش خیلی یاد گرفتم.' },
    { id: 'w6', level: 'B1', cat: 'کار و آیلتس', en: 'Governments should invest more in public transport.', fa: 'دولت‌ها باید بیشتر در حمل‌ونقل عمومی سرمایه‌گذاری کنند.' },
    { id: 'p1', level: 'A2', cat: 'تلفظ', en: 'The weather is better today than yesterday.', fa: 'هوا امروز بهتر از دیروز است.' },
    { id: 'p2', level: 'A2', cat: 'تلفظ', en: 'I think this is the right way to the station.', fa: 'فکر می‌کنم این راه درست به ایستگاه است.' },
    { id: 'p3', level: 'A2', cat: 'تلفظ', en: 'She sells fresh fish at the market.', fa: 'او در بازار ماهی تازه می‌فروشد.' },
    { id: 'p4', level: 'A2', cat: 'تلفظ', en: 'We visited a very interesting village.', fa: 'ما از یک روستای خیلی جالب دیدن کردیم.' },
    { id: 'p5', level: 'A2', cat: 'تلفظ', en: 'He walked to work and talked about the project.', fa: 'او پیاده تا محل کار رفت و درباره‌ی پروژه حرف زد.' },
    { id: 'p6', level: 'A1', cat: 'تلفظ', en: 'I would like a little bit of milk.', fa: 'کمی شیر می‌خواهم.' }
  ];

  const mcq = (right, wrongs) => {
    const opts = LL.shuffle([right, ...wrongs.filter((w, i, a) => w !== right && a.indexOf(w) === i)]);
    return { opts, a: opts.indexOf(right) };
  };

  function pageHead(icon_, title, sub) {
    return h('div', { class: 'page-head' }, h('div', { class: 'page-icon' }, icon_), h('div', {}, h('h1', {}, title), sub ? h('p', { class: 'muted' }, sub) : null));
  }
  function goalRing(cur, goal) {
    const p = Math.min(1, cur / Math.max(1, goal)), r = 34, c = 2 * Math.PI * r;
    const fg = h('circle', { cx: 40, cy: 40, r, class: 'ring-fg', 'stroke-dasharray': c.toFixed(1), 'stroke-dashoffset': c.toFixed(1) });
    // draw the ring on entry instead of snapping straight to the value
    setTimeout(() => LL.Motion && LL.Motion.ring(fg, c.toFixed(1), (c * (1 - p)).toFixed(1)), 60);
    return h('div', { class: 'ring', title: 'هدف امروز' },
      h('svg', { viewBox: '0 0 80 80', width: '76', height: '76' }, h('circle', { cx: 40, cy: 40, r, class: 'ring-bg' }), fg),
      h('div', { class: 'ring-label' }, h('b', {}, faNum(Math.round(p * 100)) + '٪')));
  }
  function lessonRow(l, from) {
    const rec = S().lessons[l.id], act = S().active[l.id];
    const state = rec && rec.done ? UI.stars(rec.stars) : act && act.i > 0 ? h('span', { class: 'tag' }, 'نیمه‌کاره') : h('span', { class: 'tag go' }, 'شروع');
    return h('a', { class: 'lesson-row' + (rec && rec.done ? ' done' : ''), href: '#/lesson/' + l.id + (from ? '/from/' + from : '') },
      h('span', { class: 'row-num' }, rec && rec.done ? '✓' : faNum(l.n)),
      h('span', { class: 'row-main' }, h('span', { class: 'row-title' }, l.title), l.en ? h('span', { class: 'row-sub', dir: 'ltr' }, l.en) : null),
      h('span', { class: 'row-end' }, state, h('span', { class: 'mins' }, faNum(l.minutes) + ' ′')));
  }
  function greeting() {
    const hr = new Date().getHours();
    return hr < 12 ? 'صبح بخیر' : hr < 17 ? 'ظهر بخیر' : hr < 20 ? 'عصر بخیر' : 'شب بخیر';
  }
  const nameOf = (s) => (s.name ? '، ' + s.name : '');
  function startStageName() {
    const st = D().stage[S().settings.startStage];
    if (!st) return 'A1';
    return String(st.title).split('—')[0].trim() || st.title;
  }
  function download(name, text) {
    const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
    const a = h('a', { href: url, download: name });
    document.body.append(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 1500);
  }

  /* Android writes the backup through the system document picker (no storage permission). */
  function saveBackup(name, text) {
    if (window.AndroidBackup && typeof window.AndroidBackup.save === 'function') {
      UI.toast('محل ذخیره‌ی فایل پشتیبان را انتخاب کن');
      window.AndroidBackup.save(text, name);
      return;
    }
    download(name, text);
  }

  window.__backupSaved = function (ok, message) {
    if (ok) UI.toast('فایل پشتیبان ذخیره شد ✅');
    else if (message !== 'cancel') UI.toast(message || 'ذخیره‌ی فایل انجام نشد.', 'err');
  };

  window.__backupPicked = function (ok, text, message) {
    if (!ok) {
      if (message !== 'cancel') UI.toast(message || 'خواندن فایل انجام نشد.', 'err');
      return;
    }
    try {
      LL.Store.import(text);
      UI.toast('پشتیبان بازیابی شد ✅');
      LL.Router.run();
    } catch (e) {
      UI.toast(e.message || 'فایل پشتیبان معتبر نیست.', 'err');
    }
  };

  /* ───────── update banner ───────── */
  /** True when a newer release was found and the user has not pushed it away. */
  function updateAvailable() {
    const U = LL.Update;
    if (!U) return false;
    const st = U.state();
    if (!st.newer) return false;
    return LL.Store.s.settings.skipUpdate !== (st.latest && st.latest.version);
  }

  /** The one shared action used by the banner, the settings card and the home strip. */
  function updateAction() {
    const U = LL.Update;
    if (U.isAndroid()) return U.start();
    if (location.protocol === 'file:') { U.start(); return true; }
    UI.toast('در حال گرفتن نسخه‌ی جدید…');
    U.reload();
    return true;
  }

  /** Fills the strip host. Safe to call again whenever the update state changes. */
  function renderStrip() {
    const host = document.getElementById('update-host');
    if (!host) return;
    clear(host);
    if (!updateAvailable()) return;
    const st = LL.Update.state();
    const v = (st.latest && st.latest.version) || '';
    const tap = h('button', { class: 'btn primary', type: 'button' }, '⬆️ به‌روزرسانی');
    tap.addEventListener('click', updateAction);
    const close = h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'بعداً' }, '✕');
    close.addEventListener('click', () => { LL.Store.s.settings.skipUpdate = v; LL.Store.save(); clear(host); });
    host.append(h('div', { class: 'update-strip' },
      h('span', { class: 'update-strip-ico' }, '🎉'),
      h('div', { class: 'update-strip-main' },
        h('b', {}, 'نسخه‌ی ' + faNum(v) + ' آماده‌ست'),
        h('span', { class: 'muted small' }, 'همین حالا به‌روزرسانی کن'),
        h('div', { class: 'bar update-strip-bar' }, h('div', { class: 'bar-fill', style: { width: '0%' } }))),
      tap, close));
  }
  document.addEventListener('ll-update', renderStrip);

  function updateStrip(view) {
    const host = h('div', { id: 'update-host' });
    view.append(host);
    renderStrip();
  }
  LL.updateAvailable = updateAvailable;
  LL.updateAction = updateAction;
  LL.renderUpdate = renderStrip;

  window.__updateReady = function (version) {
    if (LL.Update) LL.Update.finished();
    UI.toast('✅ نسخه‌ی ' + faNum(version || '') + ' دانلود شد؛ پنجره‌ی نصب باز می‌شود');
  };
  window.__updateFailed = function (msg) {
    if (LL.Update) LL.Update.finished();
    if (msg) UI.toast(msg, 'err', 5000);
  };
  window.__updateProgress = function (pct) {
    const p = Math.max(0, Math.min(100, Number(pct) || 0)) + '%';
    document.querySelectorAll('.update-progress .bar-fill, .update-strip-bar .bar-fill').forEach((bar) => { bar.style.width = p; });
    const label = document.querySelector('.update-strip-bar');
    if (label && pct >= 100) label.classList.add('done');
  };

  /* ───────── home ───────── */
  P.home = (view) => {
    updateStrip(view);
    const s = S(), St = LL.Store;
    const activeId = Object.keys(s.active)[0];
    const active = activeId ? D().lesson[activeId] : null;
    const next = active || D().lesson[St.nextLesson()];
    const stage = next ? D().stage[next.stage] : null;
    const bar = UI.progress();
    bar.set(St.xpToday() / St.goalXP());
    const skillMax = Math.max(1, ...LL.SKILLS.map((k) => s.xpSkill[k]));
    const due = LL.SRS.due().length;
    view.append(
      h('section', { class: 'hero', 'data-depth': '1' },
        h('div', { class: 'hero-text' },
          h('p', { class: 'muted' }, greeting() + nameOf(s) + ' 👋'),
          h('h1', {}, next ? (active ? 'یه درس نیمه‌کاره داری!' : St.doneCount() ? 'ادامه بده:' : 'از ' + startStageName() + ' شروع کنیم؟') : 'همه‌ی درس‌ها تموم شد! 🎉'),
          next ? h('div', { class: 'hero-lesson' }, stage ? h('span', { class: 'stage-pill' }, LL.Icon(stage.icon, 16), ' ' + stage.title) : null, h('b', {}, next.title), h('span', { class: 'muted' }, faNum(next.minutes) + ' دقیقه')) : h('p', { class: 'muted' }, 'حالا فقط مرور و آزمایشگاه‌ها بمونده.'),
          next ? h('button', { class: 'btn primary big', type: 'button', onclick: () => LL.Router.go('lesson/' + next.id + '/from/home') }, active ? 'ادامه‌ی درس' : St.isDone(next.id) ? 'یه بار دیگه این درس' : 'شروع درس', LL.icon('arrowL', 20)) : h('button', { class: 'btn primary big', type: 'button', onclick: () => LL.Router.go('path') }, 'مسیر یادگیری')),
        goalRing(St.xpToday(), St.goalXP())),
      h('section', { class: 'goal-line' }, h('span', {}, 'هدف امروز: ', h('b', {}, faNum(St.xpToday()) + ' / ' + faNum(St.goalXP()) + ' امتیاز')), bar.el),
      h('section', { class: 'stat-grid' },
        h('div', { class: 'stat-box', 'data-depth': '1' }, h('span', { class: 'stat-ico' }, '🔥'), h('b', { dataset: { count: s.streak.cur } }, faNum(s.streak.cur)), h('span', {}, 'روز زنجیره')),
        h('div', { class: 'stat-box', 'data-depth': '1' }, h('span', { class: 'stat-ico' }, '⚡'), h('b', { dataset: { count: s.xp } }, faNum(s.xp)), h('span', {}, 'کل امتیاز')),
        h('div', { class: 'stat-box', 'data-depth': '1' }, h('span', { class: 'stat-ico' }, '📚'), h('b', { dataset: { count: Object.keys(s.srs).length } }, faNum(Object.keys(s.srs).length)), h('span', {}, 'کلمه')),
        h('div', { class: 'stat-box', 'data-depth': '1' }, h('span', { class: 'stat-ico' }, '🏅'), h('b', { dataset: { count: s.streak.best } }, faNum(s.streak.best)), h('span', {}, 'رکورد زنجیره'))),
      h('section', { class: 'card' }, h('h3', {}, 'چهار مهارت'), LL.SKILLS.map((k) => {
        const m = LL.SKILL_META[k], b = UI.progress();
        b.set(s.xpSkill[k] / skillMax);
        return h('div', { class: 'skill-bar', style: { '--c': m.color } }, h('span', { class: 'skill-name' }, LL.Icon(m.icon, 16), ' ' + m.fa), b.el, h('span', { class: 'skill-val' }, faNum(s.xpSkill[k])));
      })),
      h('a', { class: 'card link-card', href: '#/daily' }, h('span', { class: 'link-ico' }, '📅'), h('div', { class: 'link-main' }, h('b', {}, 'برنامه‌ی امروز'), h('span', { class: 'muted' }, faNum(s.daily.lesson) + ' از ' + faNum(St.dailyGoalLessons()) + ' درس · ' + (due ? faNum(due) + ' کلمه برای مرور' : 'مروری در کار نیست') + (s.daily.lab ? ' · تمرین ✓' : ''))), LL.icon('arrowL', 20)),
      h('a', { class: 'card link-card', href: '#/speaking' }, h('span', { class: 'link-ico' }, '🎯'), h('div', { class: 'link-main' }, h('b', {}, 'تصحیح speaking'), h('span', { class: 'muted' }, LL.Speech.stats().attempts ? faNum(LL.Speech.stats().attempts) + ' بار صحبتت را تصحیح کردی' : 'بگو و بازخورد دقیق بگیر')), LL.icon('arrowL', 20)),
      h('div', { class: 'two' },
        h('a', { class: 'card link-card', href: '#/review' }, h('span', { class: 'link-ico' }, '🔁'), h('div', { class: 'link-main' }, h('b', {}, 'مرور لغت‌ها'), h('span', { class: 'muted' }, due ? faNum(due) + ' کلمه سرِ موعد' : 'همه چی سرِ موعد')), due ? h('span', { class: 'badge-n' }, faNum(due)) : null),
        h('a', { class: 'card link-card', href: '#/lab' }, h('span', { class: 'link-ico' }, '🧪'), h('div', { class: 'link-main' }, h('b', {}, 'آزمایشگاه'), h('span', { class: 'muted' }, 'تمرین آزاد چهار مهارت')))),
      h('a', { class: 'card link-card', href: '#/path' }, h('span', { class: 'link-ico' }, '🗺️'), h('div', { class: 'link-main' }, h('b', {}, 'مسیر یادگیری'), h('span', { class: 'muted' }, faNum(St.doneCount()) + ' از ' + faNum(D().order.length) + ' درس تمام شده'))));
    // count the four tiles up on first paint
    if (LL.Motion) view.querySelectorAll('.stat-box b[data-count]').forEach((el, i) => {
      setTimeout(() => LL.Motion.count(el, Number(el.dataset.count), { dur: 620 }), 120 + i * 70);
    });
  };

  /* ───────── path ───────── */
  P.path = (view, seg) => {
    const St = LL.Store, nextL = D().lesson[St.nextLesson()];
    const cur = seg[0] && D().stage[seg[0]] ? seg[0] : nextL ? nextL.stage : D().stages[0].id;
    view.append(pageHead('🗺️', 'مسیر یادگیری', 'از A1 تا C2 و بعد پل آیلتس — هر درس آموزش، لغت و تمرینِ هر چهار مهارت داره.'));
    /* level map: the six CEFR levels with their topics */
    const levels = D().stages.filter((st) => Array.isArray(st.topics) && st.topics.length);
    if (levels.length) {
      const map = h('div', { class: 'level-map' });
      levels.forEach((st) => {
        const p = St.stageProgress(st.id);
        map.append(h('a', { class: 'level-row' + (st.id === cur ? ' on' : ''), href: '#/path/' + st.id },
          h('div', { class: 'level-badge' }, LL.Icon(st.icon)),
          h('div', { class: 'level-main' },
            h('div', { class: 'level-top' }, h('b', {}, st.title), h('span', { class: 'muted small' }, faNum(p.done) + '/' + faNum(p.total))),
            h('div', { class: 'level-topics' }, st.topics.map((t) => h('span', { class: 'level-topic' }, t))))));
      });
      view.append(h('section', { class: 'card' }, h('h3', {}, '🧭 نقشه‌ی سطح‌ها'), map));
    }
    const chips = h('div', { class: 'chips scroll' });
    D().stages.forEach((st) => {
      const p = St.stageProgress(st.id);
      chips.append(h('a', { class: 'chip stage-chip' + (st.id === cur ? ' on' : '') + (p.done >= p.total && p.total ? ' full' : ''), href: '#/path/' + st.id }, LL.Icon(st.icon, 16), ' ' + st.title, h('span', { class: 'chip-n' }, faNum(p.done) + '/' + faNum(p.total))));
    });
    view.append(chips);
    const st = D().stage[cur], p = St.stageProgress(cur);
    const bar = UI.progress();
    bar.set(p.done / Math.max(1, p.total));
    const passed = (S().exams || {})[cur];
    view.append(h('div', { class: 'stage-head' }, h('div', { class: 'stage-emoji' }, LL.Icon(st.icon)), h('div', {}, h('h2', {}, st.title), st.en ? h('div', { class: 'muted', dir: 'ltr' }, st.en) : null), h('div', { class: 'muted' }, faNum(p.done) + ' از ' + faNum(p.total) + ' درس')), bar.el);
    if (Array.isArray(st.topics) && st.topics.length) view.append(h('div', { class: 'stage-topics' }, st.topics.map((t) => h('span', { class: 'stage-topic' }, t))));
    for (const u of st.units) {
      const lessons = u.all.map((id) => D().lesson[id]).filter(Boolean);
      const undone = lessons.filter((l) => !St.isDone(l.id)).length;
      const head = h('div', { class: 'unit-head' }, h('h3', {}, u.title), undone && lessons.length > 1 ? h('a', { class: 'pill-btn', href: '#/lesson/' + encodeURIComponent('exam:unit:' + u.id), title: 'با قبولی در آزمون، درس‌های این واحد «انجام‌شده» می‌شن' }, 'آزمون واحد ⏭') : h('span', { class: 'tag done-tag' }, '✓ تمام شد'));
      view.append(h('section', { class: 'card unit' }, head, lessons.map((l) => lessonRow(l))));
    }
    view.append(h('section', { class: 'card exam-card' }, h('div', {}, h('h3', {}, '🏁 آزمون مرحله‌ی «' + st.title + '»'), h('p', { class: 'muted' }, 'از همه‌ی درس‌های این مرحله سؤال میاد.' + (passed != null ? ' بهترین نمره‌ات: ' + faNum(passed) + '٪' : ''))),
      h('a', { class: 'btn primary', href: '#/lesson/' + encodeURIComponent('exam:stage:' + cur) }, passed != null ? 'دوباره' : 'شروع آزمون', LL.icon('arrowL', 18))));
  };

  /* ───────── review ───────── */
  function reviewSteps(ids) {
    return ids.map((id) => {
      const v = D().vocabById[id];
      if (!v) return null;
      const c = LL.SRS.get(id);
      const modes = v.fa ? ['recog', 'listen', 'prod'] : ['recog', 'listen'];
      return { t: 'srs', v, mode: modes[(c ? c.n : 0) % modes.length] };
    }).filter(Boolean);
  }
  function startReview(ids, title, from) {
    const steps = reviewSteps(ids);
    if (!steps.length) return UI.toast('کلمه‌ای برای مرور پیدا نشد');
    LL.Run.start({
      kind: 'review', id: 'review', title, steps,
      onFinish: (sum) => {
        LL.Store.markBlock('review');
        LL.Audio.sfx('win');
        LL.Run.resultScreen(
          h('div', { class: 'result-hero' }, h('div', { class: 'result-emoji' }, sum.wrong ? '🧠' : '🎉'), h('h2', {}, 'مرور تمام شد!'),
            h('p', { class: 'result-sub' }, faNum(sum.total - sum.wrong) + ' کلمه بلد بودی · ' + faNum(sum.wrong) + ' کلمه فردا دوباره میاد'),
            h('p', { class: 'result-xp' }, '+' + faNum(sum.xp), LL.icon('bolt', 18), ' امتیاز')),
          h('div', { class: 'result-actions' }, h('button', { class: 'btn primary', type: 'button', onclick: () => LL.Router.go('review') }, 'برگشت به مرور'), h('button', { class: 'btn ghost', type: 'button', onclick: () => LL.Router.go('home') }, 'خانه')));
      }
    });
  }
  P.review = (view) => {
    const due = LL.SRS.due(), c = LL.SRS.counts(), hard = LL.SRS.hard(20);
    view.append(pageHead('🔁', 'مرور لغت‌ها', 'لغت‌هایی که یاد گرفتی، درست سرِ وقتی که دارن فراموش می‌شن، دوباره می‌آیند.'));
    view.append(h('section', { class: 'card center review-hero' },
      h('div', { class: 'big-num' }, faNum(due.length)),
      h('p', {}, due.length ? 'کلمه امروز سرِ موعدِ مروره' : 'امروز چیزی برای مرور نداری 🎉'),
      h('button', { class: 'btn primary big', type: 'button', disabled: !due.length, onclick: () => startReview(due.slice(0, 40), 'مرور روزانه') }, 'شروع مرور', LL.icon('arrowL', 20))));
    view.append(h('section', { class: 'stat-grid' },
      h('div', { class: 'stat-box' }, h('b', {}, faNum(c.total)), h('span', {}, 'همه‌ی کلمه‌ها')),
      h('div', { class: 'stat-box' }, h('b', {}, faNum(c.learning)), h('span', {}, 'در حال یادگیری')),
      h('div', { class: 'stat-box' }, h('b', {}, faNum(c.mastered)), h('span', {}, 'استاد شده'))));
    if (hard.length) view.append(h('a', { class: 'card link-card', onclick: () => startReview(hard, 'تمرین کلمه‌های سخت'), role: 'button', tabindex: '0' }, h('span', { class: 'link-ico' }, '⛔'), h('div', { class: 'link-main' }, h('b', {}, 'کلمه‌های سخت'), h('span', { class: 'muted' }, faNum(hard.length) + ' کلمه‌ای که یه بار یادت رفته'))));
    if (c.learning && !due.length) view.append(h('a', { class: 'card link-card', onclick: () => startReview(LL.shuffle(Object.keys(S().srs).filter((id) => S().srs[id].b < 5)).slice(0, 20), 'مرور اضافه'), role: 'button', tabindex: '0' }, h('span', { class: 'link-ico' }, '➕'), h('div', { class: 'link-main' }, h('b', {}, 'مرور اضافه'), h('span', { class: 'muted' }, 'بیست کلمه‌ی تصادفی از چیزی که یاد گرفتی'))));
    if (!c.total) view.append(UI.empty('🌱', 'هنوز کلمه‌ای توی مرور نیست', 'وقتی درس‌ها رو تموم کنی، کلمه‌هاش خودکار اینجا اضافه می‌شن.', h('a', { class: 'btn primary', href: '#/path' }, 'برو سراغ درس‌ها')));
    view.append(h('section', { class: 'card' }, h('h3', {}, 'چطور کار می‌کنه؟'), h('ul', { class: 'bullets' },
      h('li', {}, 'کلمه‌ها پنج جعبه دارن: هر بار که جواب بدی، یک جعبه جلو می‌ره و فاصله‌ی مرور بیشتر می‌شه: ', h('b', {}, '۱ ← ۲ ← ۴ ← ۹ ← ۲۱ روز')),
      h('li', {}, 'اگه جواب رو فراموش کنی، کلمه برمی‌گرده جعبه‌ی اول.'),
      h('li', {}, 'هر کلمه گاهی به شکل دیدن، گاهی شنیدن و گاهی نوشتن میاد.'))));
  };

  /* ───────── labs (endless practice from what you have learned) ───────── */
  const Labs = (LL.Labs = {
    known() { const s = S(); return D().vocab.filter((v) => s.srs[v.id] || (v.lesson && s.lessons[v.lesson] && s.lessons[v.lesson].done)); },
    doneLessons() { return D().order.filter((id) => LL.Store.isDone(id)).map((id) => D().lesson[id]); },
    authored(types, n) { return LL.sample(this.doneLessons().flatMap((l) => l.steps.filter((st) => types.includes(st.t)).map((st) => Object.assign({}, st))), n); },
    sentences() {
      const seen = {}, out = [];
      for (const l of this.doneLessons()) for (const st of l.steps) {
        let en = '', fa = '';
        if (st.t === 'unscramble') { en = st.a || (st.words || []).join(' '); fa = st.fa || ''; }
        else if (st.t === 'speak') { en = st.say; fa = st.fa || ''; }
        else if (st.t === 'speakq') { en = st.model; fa = st.modelFa || ''; }
        else if (st.t === 'dict') { en = st.say; }
        if (en && !seen[en]) { seen[en] = 1; out.push({ en, fa }); }
      }
      return out;
    },
    distractors(v, pool, n) {
      return LL.sample(pool.filter((x) => x.w !== v.w && x.fa !== v.fa).sort((a, b) => Math.abs(a.w.length - v.w.length) - Math.abs(b.w.length - v.w.length)).slice(0, 14), n);
    },
    build(skill, n) {
      const words = this.known().filter((v) => /^[a-z' -]+$/i.test(v.w));
      const sents = this.sentences().filter((x) => x.en.length < 70);
      const sfa = sents.filter((x) => x.fa);
      const out = [];
      const add = (st) => out.push(Object.assign({ skill }, st));
      if (skill === 'listening') {
        for (let i = 0; i < 4 && words.length >= 4; i++) { const v = LL.pick(words); const m = mcq(v.w, this.distractors(v, words, 3).map((x) => x.w)); add({ t: 'listen', say: v.say || v.w, q: 'چی شنیدی؟', opts: m.opts, a: m.a }); }
        for (let i = 0; i < 3 && sfa.length >= 3; i++) { const s = LL.pick(sfa); const m = mcq(s.fa, LL.sample(sfa.filter((x) => x.fa !== s.fa), 2).map((x) => x.fa)); add({ t: 'listen', say: s.en, q: 'جمله‌ای که شنیدی یعنی چی؟', opts: m.opts, a: m.a }); }
        this.authored(['listen', 'dict', 'dialogue'], 3).forEach(add);
      } else if (skill === 'reading') {
        for (let i = 0; i < 3 && words.length >= 4; i++) { const v = LL.pick(words.filter((x) => x.fa)); const m = mcq(v.fa, this.distractors(v, words.filter((x) => x.fa), 3).map((x) => x.fa)); add({ t: 'choice', show: v.w, q: 'معنی این کلمه چیه؟', opts: m.opts, a: m.a }); }
        for (let i = 0; i < 2 && sfa.length >= 3; i++) { const s = LL.pick(sfa); const m = mcq(s.fa, LL.sample(sfa.filter((x) => x.fa !== s.fa), 2).map((x) => x.fa)); add({ t: 'choice', show: s.en, q: 'این جمله یعنی چی؟', opts: m.opts, a: m.a }); }
        if (words.length >= 5) add({ t: 'match', pairs: LL.sample(words.filter((x) => x.fa), 5).map((v) => [v.w, v.fa]) });
        this.authored(['read', 'tf', 'choice', 'sort'], 3).forEach(add);
      } else if (skill === 'writing') {
        const uniq = words.filter((v) => v.fa && words.filter((x) => x.fa === v.fa).length === 1);
        for (let i = 0; i < 3 && uniq.length; i++) { const v = LL.pick(uniq); add({ t: 'type', q: '«' + v.fa + '» به انگلیسی چی می‌شه؟', a: [v.w] }); }
        for (let i = 0; i < 2 && sfa.length; i++) { const s = LL.pick(sfa); add({ t: 'unscramble', words: s.en.split(' '), a: s.en, fa: s.fa }); }
        for (let i = 0; i < 2 && sents.length; i++) add({ t: 'dict', say: LL.pick(sents).en });
        this.authored(['fill', 'unscramble', 'type', 'write'], 3).forEach(add);
      } else if (skill === 'speaking') {
        for (let i = 0; i < 2 && words.length; i++) { const v = LL.pick(words); add({ t: 'speak', say: v.w, fa: v.fa, q: 'این کلمه رو بعد از معلم تکرار کن' }); }
        for (let i = 0; i < 2 && sfa.length; i++) { const s = LL.pick(sfa); add({ t: 'speak', say: s.en, fa: s.fa }); }
        const pairs = [];
        for (let i = 0; i < words.length && pairs.length < 6; i++) for (let j = i + 1; j < words.length; j++) if (Math.abs(words[i].w.length - words[j].w.length) <= 1 && LL.lev(words[i].w, words[j].w) <= 2 && LL.lev(words[i].w, words[j].w) > 0) { pairs.push([words[i], words[j]]); break; }
        for (let i = 0; i < 2 && pairs.length; i++) { const p = LL.pick(pairs), a = Math.round(Math.random()); add({ t: 'listenpair', pair: [p[0].w, p[1].w], a, say: p[a].w, q: 'کدوم کلمه رو شنیدی؟ بعد هر دو رو بلند تکرار کن.' }); }
        this.authored(['speakq', 'dialogue', 'speak'], 3).forEach(add);
      }
      return LL.shuffle(out).slice(0, n);
    }
  });

  P.lab = (view, seg) => {
    const skill = seg[0];
    if (skill && LL.SKILL_META[skill]) {
      const steps = Labs.build(skill, 10);
      if (steps.length < 3) return LL.Router.go('lab') || UI.toast('برای این آزمایشگاه به چند درس دیگه نیاز داری', 'warn');
      return LL.Run.start({ kind: 'lab', id: 'lab-' + skill, title: 'آزمایشگاه ' + LL.SKILL_META[skill].fa, steps, lab: skill, onFinish: (sum) => {
        LL.Store.markBlock('lab');
        LL.Audio.sfx('win');
        LL.Run.resultScreen(
          h('div', { class: 'result-hero' }, h('div', { class: 'result-emoji' }, LL.Icon(LL.SKILL_META[skill].icon)), h('h2', {}, 'تمرین تموم شد!'), h('p', { class: 'result-sub' }, faNum(sum.pct) + '٪ دقت · ' + faNum(sum.total) + ' تمرین'), h('p', { class: 'result-xp' }, '+' + faNum(sum.xp), LL.icon('bolt', 18), ' امتیاز')),
          LL.Run.skillBreakdown(sum.bySkill),
          h('div', { class: 'result-actions' }, h('button', { class: 'btn primary', type: 'button', onclick: () => LL.Router.go('lab/' + skill) }, 'یه تمرین دیگه', LL.icon('review', 18)), h('button', { class: 'btn ghost', type: 'button', onclick: () => LL.Router.go('lab') }, 'آزمایشگاه‌ها')));
      } });
    }
    view.append(pageHead('🧪', 'آزمایشگاه چهار مهارت', 'تمرین بی‌نهایت از لغت‌ها و جمله‌هایی که تا الان یاد گرفتی.'));
    const known = Labs.known().length;
    if (!known) view.append(UI.empty('🌱', 'اول چند درس انجام بده', 'وقتی درس‌ها رو تموم کنی، اینجا با همون کلمه‌ها برات تمرین ساخته می‌شه.', h('a', { class: 'btn primary', href: '#/path' }, 'برو سراغ درس‌ها')));
    view.append(h('div', { class: 'lab-grid' }, LL.SKILLS.map((k) => {
      const m = LL.SKILL_META[k];
      return h('a', { class: 'lab-card', href: '#/lab/' + k, style: { '--c': m.color } }, h('span', { class: 'lab-ico' }, LL.Icon(m.icon)), h('b', {}, m.fa), h('span', { class: 'muted', dir: 'ltr' }, m.en), h('span', { class: 'lab-xp' }, faNum(S().xpSkill[k]) + ' امتیاز'));
    })));
    view.append(h('section', { class: 'card' }, h('h3', {}, 'هر آزمایشگاه چی تمرین می‌ده؟'), h('ul', { class: 'bullets' },
      h('li', {}, '🎧 شنیدن: ', 'شنیدن کلمه و جمله و پیدا کردن معنی، دیکته، درک مکالمه.'),
      h('li', {}, '📖 خوندن: ', 'معنی کلمه و جمله، وصل‌کردنی، درک متن، درست/غلط.'),
      h('li', {}, '✏️ نوشتن: ', 'نوشتن کلمه از روی معنی، چیدن جمله، جای خالی، نوشتن آزاد.'),
      h('li', {}, '🗣️ حرف زدن: ', 'تکرار بعد از معلم با ضبط صدا، جواب به سؤال، بازی نقش، تشخیص صداهای شبیه.'))));
  };

  /* ───────── dictionary ───────── */
  function wordModal(v) {
    const c = LL.SRS.get(v.id), l = D().lesson[v.lesson];
    UI.modal({
      title: 'واژه', sticky: false,
      body: UI.vocabCard(v),
      actions: [
        c ? { label: 'در مرور: ' + LL.SRS.label(c), kind: 'ghost' } : { label: '➕ اضافه به مرور', kind: 'ghost', onClick: (close) => { LL.SRS.add([v.id]); UI.toast('به مرور اضافه شد'); close(); } },
        l ? { label: 'درسش: ' + l.title, onClick: (close) => { close(); LL.Router.go('lesson/' + l.id); } } : null,
        { label: 'بستن', kind: 'primary' }
      ].filter(Boolean)
    });
  }
  P.dict = (view, seg) => {
    let q = '', stage = seg[0] && D().stage[seg[0]] ? seg[0] : '', limit = 60, results = [];
    const list = h('div', { class: 'dict-list' });
    const count = h('span', { class: 'muted' });
    const input = h('input', { class: 'search', type: 'search', placeholder: 'جستجو با انگلیسی یا فارسی…', lang: 'fa' });
    const chips = h('div', { class: 'chips scroll' }, h('a', { class: 'chip' + (!stage ? ' on' : ''), href: '#/dict' }, 'همه'), D().stages.map((s) => h('a', { class: 'chip' + (s.id === stage ? ' on' : ''), href: '#/dict/' + s.id }, LL.Icon(s.icon, 16), ' ' + s.title)));
    const more = h('button', { class: 'btn ghost', type: 'button', onclick: () => { limit += 60; render(); } }, 'نمایش بیشتر');
    const render = () => {
      const ql = q.trim().toLowerCase(), qln = LL.norm(q);
      const all = D().vocab.filter((v) => (!stage || v.stage === stage) && (!ql || v.w.toLowerCase().includes(ql) || LL.norm(v.fa).includes(qln)));
      results = all;
      clear(list);
      all.slice(0, limit).forEach((v) => {
        const row = h('button', { class: 'dict-row', type: 'button', onclick: () => wordModal(v) },
          h('span', { class: 'dict-emoji' }, LL.Icon.word(v.w, 24)), h('span', { class: 'dict-w', dir: 'ltr' }, v.w), h('span', { class: 'dict-fa' }, v.fa), UI.speakBtn(v.say || v.w));
        list.append(row);
      });
      count.textContent = faNum(all.length) + ' کلمه';
      more.style.display = all.length > limit ? '' : 'none';
      if (!all.length) list.append(UI.empty('🔍', 'چیزی پیدا نشد', 'یه کلمه‌ی دیگه رو امتحان کن یا فیلتر مرحله رو بردار.'));
    };
    let t = 0;
    input.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { q = input.value; limit = 60; render(); }, 120); });
    view.append(pageHead('📚', 'واژه‌نامه', 'همه‌ی کلمه‌های دوره با معنی، تلفظ، مثال و صدا.'));
    view.append(input, chips, h('div', { class: 'dict-count' }, count), list, more);
    render();
  };

  /* ───────── stats ───────── */
  P.stats = (view) => {
    const s = S(), St = LL.Store, lv = LL.levelOf(s.xp), c = LL.SRS.counts();
    const bar = UI.progress();
    bar.set(lv.into / lv.need);
    view.append(pageHead('📊', 'آمار من', 'قدم‌هات در یک نگاه.'));
    view.append(h('section', { class: 'card level-card' }, h('div', {}, h('div', { class: 'muted' }, 'سطح ' + faNum(lv.level)), h('h2', {}, lv.title)), h('div', { class: 'level-bar' }, h('div', { class: 'muted small' }, faNum(s.xp) + ' امتیاز · تا سطح بعد ' + faNum(Math.max(0, lv.need - lv.into)) + ' امتیاز مونده'), bar.el)));
    view.append(h('section', { class: 'stat-grid' },
      h('div', { class: 'stat-box' }, h('b', { dataset: { count: St.doneCount() } }, faNum(St.doneCount())), h('span', {}, 'درس از ' + faNum(D().order.length))),
      h('div', { class: 'stat-box' }, h('b', { dataset: { count: c.total } }, faNum(c.total)), h('span', {}, 'کلمه')),
      h('div', { class: 'stat-box' }, h('b', { dataset: { count: c.mastered } }, faNum(c.mastered)), h('span', {}, 'کلمه‌ی استاد شده')),
      h('div', { class: 'stat-box' }, h('b', { dataset: { count: s.counters.reviews || 0 } }, faNum(s.counters.reviews || 0)), h('span', {}, 'مرور'))));
    if (LL.Motion) view.querySelectorAll('.stat-box b[data-count]').forEach((el, i) => {
      setTimeout(() => LL.Motion.count(el, Number(el.dataset.count), { dur: 620 }), 120 + i * 70);
    });
    view.append(h('section', { class: 'card' }, h('h3', {}, 'مهارت‌ها'), LL.SKILLS.map((k) => {
      const m = LL.SKILL_META[k], b = UI.progress(), mx = Math.max(1, ...LL.SKILLS.map((x) => s.xpSkill[x]));
      b.set(s.xpSkill[k] / mx);
      return h('div', { class: 'skill-bar', style: { '--c': m.color } }, h('span', { class: 'skill-name' }, LL.Icon(m.icon, 16), ' ' + m.fa), b.el, h('span', { class: 'skill-val' }, faNum(s.xpSkill[k])));
    })));
    // activity heatmap: 16 weeks, weeks start on Saturday
    const today = new Date();
    const end = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const off = (end.getDay() + 1) % 7;
    const start = new Date(end.getFullYear(), end.getMonth(), end.getDate() - off - 7 * 15);
    const heat = h('div', { class: 'heat' });
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      const xp = s.days[LL.dateKey(d)] || 0;
      heat.append(h('i', { class: 'heat-cell l' + (xp ? Math.min(4, Math.ceil(xp / 60)) : 0), title: d.toLocaleDateString('fa-IR') + (xp ? ' · ' + faNum(xp) + ' امتیاز' : '') }));
    }
    view.append(h('section', { class: 'card' }, h('h3', {}, 'فعالیت ۱۶ هفته‌ی اخیر'), heat, h('div', { class: 'heat-legend' }, h('span', { class: 'muted small' }, 'کمتر'), [0, 1, 2, 3, 4].map((i) => h('i', { class: 'heat-cell l' + i })), h('span', { class: 'muted small' }, 'بیشتر'))));
    const earned = Object.keys(s.badges).length, all = LL.BADGES.concat(D().stages.map((st) => ({ id: 'st-' + st.id, icon: st.icon || 'trophy', title: 'فاتح ' + st.title, desc: 'همه‌ی درس‌های این مرحله' })));
    view.append(h('section', { class: 'card' }, h('h3', {}, 'نشان‌ها (' + faNum(earned) + ' از ' + faNum(all.length) + ')'), h('div', { class: 'badges' }, all.map((b) => h('div', { class: 'badge' + (s.badges[b.id] ? ' on' : ''), title: b.desc }, h('span', { class: 'badge-ico' }, LL.Icon(b.icon)), h('span', {}, b.title))))));
  };

  /* ───────── settings ───────── */
  P.settings = (view) => {
    const s = S(), set = s.settings;
    const row = (label, control, hint) => h('div', { class: 'set-row' }, h('div', { class: 'set-label' }, h('div', {}, label), hint ? h('div', { class: 'muted small' }, hint) : null), control);
    const toggle = (key, onChange) => {
      const b = h('button', { class: 'toggle' + (set[key] ? ' on' : ''), type: 'button', role: 'switch', 'aria-checked': set[key] ? 'true' : 'false' });
      b.addEventListener('click', () => { set[key] = !set[key]; b.classList.toggle('on', set[key]); b.setAttribute('aria-checked', set[key] ? 'true' : 'false'); LL.Store.save(); if (onChange) onChange(); });
      return b;
    };
    const segs = (options, cur, onPick) => { const box = h('div', { class: 'segs' }); options.forEach(([v, label]) => { const b = h('button', { class: 'seg' + (v === cur ? ' on' : ''), type: 'button' }, label); b.addEventListener('click', () => { box.querySelectorAll('.seg').forEach((x) => x.classList.remove('on')); b.classList.add('on'); onPick(v); }); box.append(b); }); return box; };

    view.append(pageHead('⚙️', 'تنظیمات', 'سطح شروع، صدا، تلفظ، هدف روزانه، نصب روی گوشی و پشتیبان‌گیری.'));

    /* voice */
    const voiceSel = h('select', { class: 'select' });
    const fillVoices = () => {
      clear(voiceSel).append(h('option', { value: '' }, 'خودکار (بهترین صدای موجود)'));
      LL.Audio.voices.forEach((v) => voiceSel.append(h('option', { value: v.name }, v.name)));
      voiceSel.value = set.voice;
      if (set.voice && !LL.Audio.voices.some((v) => v.name === set.voice)) voiceSel.append(h('option', { value: set.voice }, set.voice + ' (این دستگاه نداره)'));
    };
    fillVoices();
    voiceSel.addEventListener('change', () => { set.voice = voiceSel.value; LL.Audio.pick(); LL.Store.save(); UI.toast('صدا ذخیره شد'); });
    const rate = h('input', { type: 'range', min: '0.6', max: '1.1', step: '0.05', value: set.rate });
    const rateVal = h('b', {}, set.rate.toFixed(2) + '×');
    rate.addEventListener('input', () => { set.rate = parseFloat(rate.value); rateVal.textContent = set.rate.toFixed(2) + '×'; LL.Store.save(); });
    const tryBtn = h('button', { class: 'btn ghost', type: 'button' }, '🔊 امتحان صدا');
    tryBtn.addEventListener('click', () => LL.Audio.say('Hello! Welcome to Lingo Lab. Let\'s learn English together.'));
    view.append(h('section', { class: 'card' }, h('h3', {}, '🔊 صدا'),
      row('صدای معلم', h('div', { class: 'col' }, voiceSel, tryBtn), LL.Audio.supported ? 'برای کلمه‌ها و جمله‌ها از صدای داخل مرورگر استفاده می‌شه.' : 'مرورگرت از گفتار پشتیبانی نمی‌کنه؛ فقط فایل‌های حروف و آوا پخش می‌شن.'),
      row('سرعت گفتار', h('div', { class: 'row-inline' }, rate, rateVal), 'با دکمه‌ی 🐢 هر جمله رو آهسته هم می‌تونی بشنوی.'),
      row('پخش خودکار صدا', toggle('autoPlay'), 'در تمرین‌های شنیداری، صدا خودکار پخش بشه؟'),
      row('صداهای درست/غلط', toggle('sfx'), 'افکت‌های کوتاه وقتی جواب می‌دی.'),
      row('صدای حروف و آواها (آلفا و فونیکس)', segs([['f', '👩 صدای زن'], ['m', '👨 صدای مرد']], set.teacher, (v) => { set.teacher = v; LL.Store.save(); LL.Audio.letter('b'); }), 'فایل صوتی آماده‌ی اسم حروف و آواها.')));
    /* pronunciation */
    view.append(h('section', { class: 'card' }, h('h3', {}, '🗣️ تلفظ'),
      row('راهنمای فینگلیش', toggle('fin'), 'نوشتن تلفظ با حروف فارسی، کنار تلفظ لاتین.'),
      row('رد خودکار با نمره‌ی بالا', toggle('autoPass'), 'اگه نمره‌ی تصحیح گفتار ۹۰ یا بالاتر بشه، خودکار می‌ره مرحله‌ی بعد.'),
      row('کیبورد انگلیسی روی صفحه', segs([['auto', 'خودکار'], ['on', 'همیشه'], ['off', 'هرگز']], set.osk, (v) => { set.osk = v; LL.Store.save(); }), 'اگه کیبورد گوشیت حروف انگلیسی نداره، روشن‌ش نگه دار.')));
    /* design systems */
    const designGrid = h('div', { class: 'design-picker' });
    const renderDesigns = () => {
      clear(designGrid);
      const list = (LL.Designs && LL.Designs.list) || [];
      list.forEach((d) => {
        const sw = LL.Designs.swatches(d.id);
        const on = (set.design || 'aurora') === d.id;
        const b = h('button', { class: 'design-opt' + (on ? ' on' : ''), type: 'button', title: d.desc, 'aria-pressed': on ? 'true' : 'false' },
          h('span', { class: 'design-sw' }, sw.map((c) => h('i', { style: { background: c } }))),
          h('b', {}, d.name),
          h('small', {}, d.en));
        b.addEventListener('click', () => {
          set.design = d.id; LL.Store.save(); UI.applyTheme();
          designGrid.querySelectorAll('.design-opt').forEach((x) => { x.classList.remove('on'); x.setAttribute('aria-pressed', 'false'); });
          b.classList.add('on'); b.setAttribute('aria-pressed', 'true');
          UI.toast('طرح «' + d.name + '» فعال شد');
        });
        designGrid.append(b);
      });
    };
    renderDesigns();
    /* goal & theme */
    view.append(h('section', { class: 'card' }, h('h3', {}, '🎯 برنامه و ظاهر'),
      row('هدف روزانه', segs([[15, '۱۵ دقیقه'], [30, '۳۰ دقیقه'], [45, '۴۵ دقیقه'], [60, '۶۰ دقیقه']], set.dailyMin, (v) => { set.dailyMin = v; LL.Store.save(); UI.refreshTop(); }), 'برنامه‌ی «امروز» بر اساس این تنظیم می‌شه.'),
      row('ظاهر', segs([['auto', 'خودکار'], ['light', 'روشن'], ['dark', 'تیره']], set.theme, (v) => { set.theme = v; LL.Store.save(); UI.applyTheme(); renderDesigns(); }), 'روشن یا تیره؛ طرح انتخابی هر دو نسخه را دارد.'),
      row('طرح', designGrid, 'ظاهر کل برنامه را عوض می‌کند؛ ساختار و امکانات همان می‌ماند.')));
    /* start level */
    const levelSel = h('select', { class: 'select' });
    const group = (label, ids) => {
      const g = h('optgroup', { label });
      D().stages.filter((st) => ids.includes(st.id) && st.total > 0).forEach((st) => {
        g.append(h('option', { value: st.id }, st.title + (st.en ? ' (' + st.en + ')' : '')));
      });
      return g;
    };
    levelSel.append(group('پایه (اختیاری)', ['al', 'ph']), group('سطح‌های اصلی', ['a1', 'a2', 'b1', 'b2', 'c1', 'c2']), group('آمادگی آزمون', ['xl']));
    levelSel.value = set.startStage;
    levelSel.addEventListener('change', () => {
      set.startStage = levelSel.value; s.lastLesson = ''; s.active = {}; LL.Store.save();
      const st = D().stage[levelSel.value];
      UI.toast('باشه! از «' + (st ? st.title : levelSel.value) + '» شروع می‌کنیم');
      UI.refreshTop();
      LL.Router.run();
    });
    view.append(h('section', { class: 'card' }, h('h3', {}, '🎚️ سطح شروع مسیر'),
      row('درس بعدی از کجا شروع بشه؟', levelSel, 'اولین درسی که پیشنهاد می‌شه از این سطح انتخاب می‌شه. پیشرفت قبلی‌ات پاک نمی‌شه.'),
      row('الان کجایی؟', h('span', { class: 'muted small' }, 'مرحله‌ی فعلی: ' + startStageName()), 'با عوض کردن سطح، مسیر از همین‌جا ادامه پیدا می‌کنه.')));
    /* install */
    const installed = LL.isStandalone();
    const installBtn = h('button', { class: 'btn primary', type: 'button' }, '📲 نصب روی گوشی');
    installBtn.addEventListener('click', async () => {
      if (LL.installPrompt) {
        const ok = await LL.installPrompt();
        if (ok) return;
      }
      const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
      const isAndroid = /android/i.test(navigator.userAgent);
      const fromFile = location.protocol === 'file:';
      UI.modal({
        title: 'نصب لینگولب روی گوشی',
        body: h('div', {},
          fromFile
            ? h('p', {}, 'فایل رو مستقیم از روی کامپیوتر باز کردی. برای نصب، فایل‌ها باید از یک آدرس HTTPS باز بشن (مثلاً روی یک هاست یا سرور محلی با گواهی امن).')
            : h('p', {}, 'مرورگرت دکمه‌ی نصب خودکار نداد؛ از منوی مرورگر نصب کن:'),
          h('ul', { class: 'bullets' },
            h('li', {}, isIOS ? 'آیفون/آیپد (Safari): دکمه‌ی Share ⬆️ ← «Add to Home Screen» (افزودن به صفحه‌ی خانه).' : 'آیفون/آیپد (Safari): Share ⬆️ ← Add to Home Screen.'),
            h('li', {}, isAndroid ? 'اندروید (Chrome): منوی ⋮ ← «Install app» یا «Add to Home screen».' : 'اندروید (Chrome): منوی ⋮ ← Install app / Add to Home screen.'),
            h('li', {}, 'کامپیوتر (Chrome/Edge): آیکون نصب در نوار آدرس ← Install.')),
          h('p', { class: 'muted small' }, 'بعد از نصب، لینگولب یک آیکون مستقل روی صفحه‌ی گوشی داره و بدون اینترنت هم باز می‌شه.')),
        actions: [{ label: 'باشه، متوجه شدم' }]
      });
    });
    view.append(h('section', { class: 'card' }, h('h3', {}, '📲 نصب روی گوشی'),
      row('وضعیت', installed ? h('span', { class: 'tag done-tag' }, '✓ نصب‌شده') : installBtn,
        installed ? 'لینگولب در حالت اپ مستقل اجرا می‌شه.' : 'با نصب، آیکون لینگولب روی صفحه‌ی گوشی می‌آد و بدون اینترنت باز می‌شه.')));
    /* microphone */
    const micStat = h('span', { class: 'muted small' }, LL.Mic.supported ? '' : 'مرورگرت از ضبط صدا پشتیبانی نمی‌کنه.');
    const micBtn = h('button', { class: 'btn ghost', type: 'button' }, '🎤 تست میکروفون');
    micBtn.addEventListener('click', async () => { LL.setRich(micStat, 'در حال ضبط… چیزی بگو!'); const r = await LL.Mic.check(); LL.setRich(micStat, r.ok ? '✅ میکروفون کار می‌کنه' : '❌ ' + (r.error || 'کار نکرد')); });
    view.append(h('section', { class: 'card' }, h('h3', {}, '🎤 میکروفون'),
      row('تست', h('div', { class: 'col' }, micBtn, micStat), 'برای تمرین حرف زدن، یک بار اجازه‌ی میکروفون رو باید بدی.')));
    /* lan sync */
    const Sync = LL.Sync;
    const syncStatus = h('div', { class: 'sync-status' });
    const syncAddrs = h('div', { class: 'sync-addrs' });
    const qrBox = h('div', { class: 'sync-qr' });
    const qrRow = row('اتصال با QR', h('div', { class: 'sync-qr-wrap' }, qrBox, h('div', { class: 'sync-qr-hint' }, 'با دوربین گوشی این کد را اسکن کن تا نسخه‌ی وب لینگولب باز شود.')), 'برای گوشی‌هایی که برنامه نصب ندارند؛ بعد از باز شدن، سینک خودکار همین پیشرفت را می‌آورد.');
    if (!Sync || Sync.isAndroid()) qrRow.classList.add('hidden');
    let syncAddr = null;
    const syncToggle = h('button', { class: 'toggle' + (Sync && Sync.enabled() ? ' on' : ''), type: 'button', role: 'switch', 'aria-checked': Sync && Sync.enabled() ? 'true' : 'false' });
    const paintSync = (st) => {
      if (!Sync) { syncStatus.className = 'sync-status off'; syncStatus.textContent = 'این نسخه سینک ندارد.'; return; }
      const s = st || Sync.status();
      clear(syncStatus);
      syncStatus.className = 'sync-status ' + s.state;
      syncStatus.append(h('span', { class: 'sync-dot' }), h('span', {}, s.text));
      if (s.hub) syncStatus.append(h('span', { class: 'sync-hub', dir: 'ltr' }, s.hub.replace(/^https?:\/\//, '')));
      clear(syncAddrs);
      const lan = (s.lan && s.lan[0]) || '';
      const port = s.port || (s.hub && (s.hub.match(/:(\d+)$/) || [])[1]) || location.port || '8123';
      const add = (label, value) => {
        if (!value) return;
        const chip = h('span', { class: 'sync-chip' },
          h('span', {}, label),
          h('span', { class: 'sync-chip-addr', dir: 'ltr' }, value));
        const cp = h('button', { class: 'sync-copy', type: 'button', title: 'کپی آدرس', 'aria-label': 'کپی آدرس' }, '📋');
        cp.addEventListener('click', () => {
          const text = value;
          const done = () => UI.toast('آدرس کپی شد: ' + text);
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, done);
          else done();
        });
        chip.append(cp);
        syncAddrs.append(chip);
      };
      add(Sync.isAndroid() ? 'آدرس لپ‌تاپ: ' : 'آدرس این لپ‌تاپ: ', lan ? lan + ':' + port : '');
      if (Sync.isAndroid() && s.client) add('IP گوشی در شبکه: ', s.client);
      if (syncAddr) {
        if (lan) syncAddr.placeholder = lan + ':' + port;
        const shown = Sync.manual() || Sync.autoUrl() || '';
        if (document.activeElement !== syncAddr && shown && syncAddr.value !== shown) syncAddr.value = shown;
      }
      if (!Sync.isAndroid() && lan && window.qrcode) {
        const url = 'http://' + lan + ':' + port;
        if (qrBox.getAttribute('data-url') !== url) {
          clear(qrBox);
          try {
            const qr = window.qrcode(0, 'M');
            qr.addData(url);
            qr.make();
            qrBox.innerHTML = qr.createImgTag(4, 8);
            qrBox.setAttribute('data-url', url);
          } catch (e) { clear(qrBox); }
        }
        qrRow.classList.remove('hidden');
      } else if (!Sync.isAndroid()) {
        qrRow.classList.add('hidden');
      }
    };
    paintSync();
    if (Sync) {
      const timer = setInterval(() => {
        if (!document.body.contains(syncStatus)) { clearInterval(timer); return; }
        paintSync();
      }, 1500);
      syncToggle.addEventListener('click', () => {
        const on = !Sync.enabled();
        Sync.setEnabled(on);
        syncToggle.classList.toggle('on', on);
        syncToggle.setAttribute('aria-checked', on ? 'true' : 'false');
        paintSync();
      });
    }
    syncAddr = h('input', { class: 'answer-input sync-addr', type: 'url', inputmode: 'url', placeholder: 'آدرس لپ‌تاپ در شبکه', value: Sync ? (Sync.manual() || Sync.autoUrl() || '') : '' });
    const connectSync = h('button', { class: 'btn ghost', type: 'button' }, 'اتصال');
    const findSync = h('button', { class: 'btn ghost', type: 'button' }, '🔍 پیدا کن');
    const clearSync = h('button', { class: 'btn ghost', type: 'button' }, 'پاک کردن');
    const nowSync = h('button', { class: 'btn primary', type: 'button' }, '🔄 همین حالا سینک کن');
    if (Sync) {
      connectSync.addEventListener('click', () => { const u = Sync.setManual(syncAddr.value); if (u) { syncAddr.value = u; UI.toast('اتصال به لپ‌تاپ شروع شد'); } });
      findSync.addEventListener('click', () => { Sync.discover(); Sync.now(); });
      clearSync.addEventListener('click', () => { Sync.clearManual(); syncAddr.value = ''; paintSync(); });
      nowSync.addEventListener('click', () => { Sync.now(); UI.toast('در حال سینک…'); });
    }
    view.append(h('section', { class: 'card sync-card' }, h('h3', {}, '🔄 سینک خودکار لپ‌تاپ و گوشی'),
      row('سینک خودکار', syncToggle, 'وقتی هر دو در یک وای‌فای باشند و لینگولب روی لپ‌تاپ باز باشد، پیشرفت خودکار یکی می‌شود.'),
      row('وضعیت', h('div', { class: 'col' }, syncStatus, syncAddrs), 'اولین بار ممکن است چند ثانیه طول بکشد تا لپ‌تاپ پیدا شود.'),
      qrRow,
      row('آدرس لپ‌تاپ', h('div', { class: 'col' }, syncAddr, h('div', { class: 'row-inline wrap' }, connectSync, findSync, clearSync)), 'اگر پیدا نشد، همان آدرس «آدرس لپ‌تاپ» را که بالاتر نشان داده می‌شود وارد کن؛ هر دو باید به یک وای‌فای وصل باشند.'),
      row('سینک فوری', nowSync, 'برای وقتی که همین الان پیشرفت جدیدی داشته‌ای.'),
      h('p', { class: 'muted small' }, 'سینک فقط روی شبکه‌ی محلی و بدون اینترنت انجام می‌شود. اطلاعات به سرور بیرونی نمی‌رود.')));

    /* data */
    const file = h('input', { type: 'file', accept: '.json,application/json', class: 'hidden-file' });
    file.addEventListener('change', () => {
      const f = file.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => { try { LL.Store.import(r.result); UI.toast('پشتیبان بازیابی شد ✅'); LL.Router.run(); } catch (e) { UI.toast(e.message || 'فایل معتبر نیست', 'err'); } };
      r.readAsText(f);
    });
    const exportBackup = () => saveBackup('lingolab-backup-' + LL.dateKey() + '.json', LL.Store.export());
    const pickBackup = () => {
      if (window.AndroidBackup && typeof window.AndroidBackup.pick === 'function') {
        UI.toast('فایل پشتیبان را انتخاب کن');
        window.AndroidBackup.pick();
      } else file.click();
    };
    view.append(h('section', { class: 'card' }, h('h3', {}, '💾 پیشرفت و پشتیبان'),
      row('پیشرفت کجاست؟', h('p', { class: 'muted small' }, 'همه‌چیز روی همین دستگاه ذخیره می‌شه. با سینک خودکار بین لپ‌تاپ و گوشی جابه‌جا می‌شه؛ فایل پشتیبان هم برای انتقال یا نگه‌داری مطمئن است.')),
      row('خروجی گرفتن', h('button', { class: 'btn ghost', type: 'button', onclick: exportBackup }, '⬇️ ذخیره‌ی فایل پشتیبان'), window.AndroidBackup ? 'در اندروید محل ذخیره را خودت انتخاب می‌کنی (مثلاً Downloads).' : ''),
      row('بازیابی', h('div', { class: 'col' }, h('button', { class: 'btn ghost', type: 'button', onclick: pickBackup }, '⬆️ انتخاب فایل پشتیبان'), file), 'پیشرفت فعلی با فایل پشتیبان جایگزین می‌شه.'),
      row('شروع از نو', h('button', { class: 'btn danger', type: 'button', onclick: () => UI.modal({ title: 'همه‌چیز پاک بشه؟', body: h('p', {}, 'همه‌ی پیشرفت، امتیاز و کلمه‌های مرور پاک می‌شن و برنمی‌گردن.'), actions: [{ label: 'نه، بی‌خیال' }, { label: 'پاک کن', kind: 'danger', onClick: () => { LL.Store.reset(); LL.Router.go('home'); LL.Router.run(); } }] }) }, '🗑️ پاک کردن همه‌ی پیشرفت'))));
    /* update */
    const U = LL.Update;
    const upState = h('div', { class: 'col update-state' });
    const upBtn = h('button', { class: 'btn primary', type: 'button' }, 'بررسی به‌روزرسانی');
    const paintUpdate = () => {
      const st = U.state();
      clear(upState);
      upState.append(h('div', {}, h('b', {}, 'نسخه‌ی نصب‌شده: ' + faNum(st.installed) + (st.code ? ' (' + faNum(st.code) + ')' : ''))));
      if (st.newer) {
        upState.append(h('div', { class: 'update-new' }, '🎉 نسخه‌ی ' + faNum(st.latest.version) + ' آماده‌ست'));
        LL.setRich(upBtn, U.isAndroid() ? '⬇️ دانلود و نصب به‌روزرسانی' : '⬆️ به‌روزرسانی همین حالا');
      } else if (st.latest) {
        upState.append(h('div', { class: 'muted small' }, 'لینگولب به‌روز است ✅'));
        upBtn.textContent = 'بررسی دوباره';
      } else if (st.error) {
        upState.append(h('div', { class: 'muted small' }, 'برای بررسی به‌روزرسانی به اینترنت وصل شو.'));
      }
    };
    paintUpdate();
    upBtn.addEventListener('click', () => {
      if (updateAvailable()) { updateAction(); return; }
      upBtn.disabled = true;
      upBtn.textContent = 'در حال بررسی…';
      U.check().then(() => { upBtn.disabled = false; paintUpdate(); });
    });
    view.append(h('section', { class: 'card update-card' }, h('h3', {}, '🔄 به‌روزرسانی'),
      h('p', { class: 'muted small' }, 'لینگولب خودش نسخه‌ی جدید را چک می‌کند و همین‌جا نشان می‌دهد.'),
      upState,
      h('div', { class: 'update-progress' }, h('div', { class: 'bar' }, h('div', { class: 'bar-fill', style: { width: '0%' } }))),
      h('div', { class: 'update-actions' }, upBtn),
      h('p', { class: 'muted small' }, U.isAndroid() ? 'در نسخه‌ی اندروید، فایل APK دانلود و پنجره‌ی نصب گوشی باز می‌شود. پیشرفتت هم دست‌نخورده می‌مونه.' : 'در نسخه‌ی وب، نسخه‌ی جدید از روی هاست گرفته و خودکار فعال می‌شود.')));
    view.append(h('p', { class: 'muted small center-text' }, 'لینگولب نسخه ' + faNum(LL.VERSION) + ' · بدون اینترنت هم کار می‌کنه'));
  };

  /* ───────── daily plan ───────── */
  P.daily = (view) => {
    const s = S(), St = LL.Store, d = s.daily;
    const due = LL.SRS.due().length, goal = St.dailyGoalLessons(), left = Math.max(0, goal - d.lesson);
    const weakest = LL.SKILLS.slice().sort((a, b) => s.xpSkill[a] - s.xpSkill[b])[0];
    const next = D().lesson[St.nextLesson()];
    const blocks = [
      { key: 'review', ico: '🔁', title: 'مرور لغت‌ها', sub: due ? faNum(due) + ' کلمه سرِ موعد' : 'امروز چیزی سرِ موعد نیست', done: d.review || !due, can: due > 0, go: () => startReview(LL.SRS.due().slice(0, 40), 'مرور روزانه') },
      { key: 'lesson', ico: '📖', title: 'درس جدید', sub: left ? faNum(left) + ' درس مونده (' + (next ? next.title : '—') + ')' : 'هدف امروز زده شد 🎉', done: !left, can: !!next, go: () => next && LL.Router.go('lesson/' + next.id + '/from/daily') },
      { key: 'lab', ico: '🧪', title: 'تمرین مهارت ' + LL.SKILL_META[weakest].fa, sub: Labs.known().length ? 'کم‌امتیازترین مهارتت رو تقویت کن' : 'بعد از اولین درس فعال می‌شه', done: d.lab, can: Labs.known().length > 0, go: () => LL.Router.go('lab/' + weakest) }
    ];
    const doneN = blocks.filter((b) => b.done).length;
    view.append(pageHead('📅', 'برنامه‌ی امروز', new Date().toLocaleDateString('fa-IR', { weekday: 'long', day: 'numeric', month: 'long' }) + ' · ' + faNum(doneN) + ' از ' + faNum(blocks.length) + ' قسمت انجام شد'));
    const bar = UI.progress();
    bar.set(St.xpToday() / St.goalXP());
    view.append(h('section', { class: 'card' }, h('div', { class: 'row-inline spread' }, h('b', {}, 'امتیاز امروز: ' + faNum(St.xpToday()) + ' / ' + faNum(St.goalXP())), h('span', { class: 'muted' }, faNum(s.settings.dailyMin) + ' دقیقه در روز')), bar.el));
    view.append(h('div', { class: 'daily-list' }, blocks.map((b, i) => h('section', { class: 'card daily-block' + (b.done ? ' done' : '') },
      h('span', { class: 'daily-ico' }, b.done ? '✅' : b.ico),
      h('div', { class: 'link-main' }, h('b', {}, faNum(i + 1) + '. ' + b.title), h('span', { class: 'muted' }, b.sub)),
      b.done ? null : h('button', { class: 'btn ' + (i === 0 ? 'primary' : 'ghost'), type: 'button', disabled: !b.can, onclick: b.go }, 'شروع')))));
    view.append(h('section', { class: 'card' }, h('h3', {}, 'چطور پیش می‌کنیم؟'), h('ul', { class: 'bullets' },
      h('li', {}, 'هر قسمت رو که تموم کنی، خودکار برمی‌گردی به همین صفحه.'),
      h('li', {}, 'سعی کن هر روز زنجیره‌ات رو نگه داری 🔥 — حتی ۱۵ دقیقه کافیه.'),
      h('li', {}, 'اگه روزی وقت نداشتی، فقط «مرور» رو انجام بده تا لغت‌ها فراموش نشن.'))));
  };

  /* ───────── speaking practice ───────── */
  P.speaking = (view) => {
    const sp = LL.Speech.stats();
    const cats = ['همه', 'روزمره', 'سفر', 'کار و آیلتس', 'تلفظ'];
    const byId = {};
    SPEAKING_PROMPTS.forEach((p) => { byId[p.id] = p; });
    let cat = 'همه';
    let order = [];
    let idx = 0;

    const statAttempts = h('b', {}, faNum(sp.attempts));
    const statAvg = h('b', {}, faNum(sp.avg));
    const statBest = h('b', {}, faNum(sp.best));
    const statToday = h('b', {}, faNum(sp.today));
    view.append(pageHead('🎯', 'تمرین speaking', 'بگو، تصحیح بگیر و صداهای سخت را درست کن.'));
    view.append(h('section', { class: 'card' }, h('div', { class: 'speech-stats' },
      h('div', { class: 'speech-stat' }, statAttempts, h('span', {}, 'تصحیح‌شده')),
      h('div', { class: 'speech-stat' }, statAvg, h('span', {}, 'میانگین')),
      h('div', { class: 'speech-stat' }, statBest, h('span', {}, 'بهترین')),
      h('div', { class: 'speech-stat' }, statToday, h('span', {}, 'امروز')))));

    const chipRow = h('div', { class: 'chips scroll' });
    const host = h('div');

    function refreshStats() {
      const n = LL.Speech.stats();
      statAttempts.textContent = faNum(n.attempts);
      statAvg.textContent = faNum(n.avg);
      statBest.textContent = faNum(n.best);
      statToday.textContent = faNum(n.today);
    }

    function buildChips() {
      LL.clear(chipRow);
      cats.forEach((c) => {
        chipRow.append(h('button', { class: 'chip' + (c === cat ? ' on' : ''), type: 'button', onclick: () => apply(c) }, c));
      });
    }

    function apply(c) {
      cat = c;
      order = LL.shuffle(SPEAKING_PROMPTS.filter((p) => c === 'همه' || p.cat === c)).map((p) => p.id);
      idx = 0;
      buildChips();
      render();
    }

    function render() {
      LL.clear(host);
      if (!order.length) return;
      const p = byId[order[idx]];
      const prevBest = sp.prompts[p.id] && sp.prompts[p.id].best;
      const bestEl = h('div', { class: 'prompt-best' }, prevBest ? 'بهترین امتیاز تو: ' : 'هر بار بهتر می‌شوی؛ اولین امتیازت را بساز.');
      if (prevBest) bestEl.append(h('b', {}, faNum(prevBest)));

      const check = LL.Speech.check(p.en, {
        promptId: p.id,
        tag: p.level,
        hint: 'دکمه را بزن، جمله را واضح بگو؛ امتیاز و اشکال‌ها را نشان می‌دهم.',
        onScore: (score) => {
          const now = LL.Speech.stats();
          const best = now.prompts[p.id] ? now.prompts[p.id].best : score;
          LL.clear(bestEl);
          bestEl.append('بهترین امتیاز تو: ', h('b', {}, faNum(best)));
          refreshStats();
        }
      });

      host.append(h('section', { class: 'card speaking-card' },
        h('div', { class: 'prompt-meta' },
          h('span', { class: 'tag go' }, p.level),
          h('span', { class: 'tag' }, p.cat),
          h('span', { class: 'muted small' }, faNum(idx + 1) + ' / ' + faNum(order.length))),
        h('div', { class: 'prompt-en', dir: 'ltr' }, p.en),
        h('div', { class: 'prompt-fa' }, p.fa),
        h('div', { class: 'speak-row' }, UI.speakBtn(p.en, { big: true }), UI.slowBtn(p.en)),
        bestEl,
        check,
        h('div', { class: 'prompt-nav' },
          h('button', { class: 'btn ghost', type: 'button', onclick: () => { idx = (idx - 1 + order.length) % order.length; render(); } }, 'قبلی'),
          h('button', { class: 'btn primary', type: 'button', onclick: () => { idx = (idx + 1) % order.length; render(); } }, 'بعدی'))));
      setTimeout(() => { if (S().autoPlay) LL.Audio.say(p.en); }, 250);
    }

    view.append(chipRow, host);
    apply('همه');
    view.append(h('p', { class: 'muted small center-text' }, 'تصحیح گفتار به میکروفون نیاز دارد؛ در نسخه‌ی اندروید از موتور گفتار گوشی استفاده می‌شود.'));
  };

  /* ───────── more ───────── */
  P.more = (view) => {
    view.append(pageHead('📋', 'بیشتر', 'ابزارهای دیگه‌ی لینگولب.'));
    const item = (ico, title, sub, href, onClick) => h('a', { class: 'card link-card', href: href || '#', onclick: onClick }, h('span', { class: 'link-ico' }, ico), h('div', { class: 'link-main' }, h('b', {}, title), h('span', { class: 'muted' }, sub)));
    view.append(
      item('📅', 'برنامه‌ی امروز', 'مرور + درس جدید + تمرین مهارت', '#/daily'),
      item('🧪', 'آزمایشگاه چهار مهارت', 'تمرین بی‌نهایت از چیزی که یاد گرفتی', '#/lab'),
      item('🎯', 'تصحیح speaking', 'بگو، امتیاز بگیر و صداهای سخت را درست کن', '#/speaking'),
      item('📊', 'آمار من', 'سطح، مهارت‌ها، فعالیت و نشان‌ها', '#/stats'),
      item('⚙️', 'تنظیمات', 'سطح شروع، صدا، هدف روزانه، نصب روی گوشی', '#/settings'),
      item('⬆️', 'به‌روزرسانی', updateAvailable() ? 'نسخه‌ی جدید آماده‌ی نصب است' : 'نسخه‌ی ' + faNum(LL.VERSION) + ' نصب شده', null,
        (e) => { e.preventDefault(); if (updateAvailable()) updateAction(); else LL.Router.go('settings'); }),
      item('❓', 'راهنما', 'چطور با لینگولب کار کنم', null, (e) => { e.preventDefault(); help(); }));
  };
  function help() {
    UI.modal({ title: 'راهنمای لینگولب', body: h('div', {}, h('ul', { class: 'bullets' },
      h('li', {}, 'مسیر از A1 شروع می‌شه و تا B1 و آیلتس می‌ره. درس‌ها به ترتیب چیده شدن، ولی هیچی قفل نیست.'),
      h('li', {}, 'هر درس: آموزش کوتاه ← کلمه‌های جدید ← تمرین خوندن، نوشتن، شنیدن و حرف زدن.'),
      h('li', {}, 'دکمه‌ی 🔊 صدا رو پخش می‌کنه؛ دکمه‌ی 🐢 همون رو آهسته می‌گه.'),
      h('li', {}, 'در تمرین حرف زدن، صدات ضبط می‌شه تا با صدای معلم مقایسه‌ش کنی. اگه میکروفون نداری، بلند تکرار کن و تأیید بزن.'),
      h('li', {}, 'دکمه‌ی «بگو تا تصحیح کنم» دوباره به حرفت گوش می‌ده، متن شنیده‌شده را نشان می‌ده و می‌گه کدام کلمه‌ها را نگفتی یا اشتباه گفتی.'),
      h('li', {}, 'جواب غلط؟ اشکالی نداره — دو بار فرصت داری و آخر درس همگی یک بار دیگه مرور می‌شن.'),
      h('li', {}, 'لغت‌ها خودکار وارد «مرور» می‌شن؛ هر روز سرِ موعد برمی‌گردن تا جا نمونن.'),
      h('li', {}, 'بهتره با Edge یا Chrome بازش کنی و هدف روزانه‌ات رو در تنظیمات انتخاب کنی.'))) });
  }

  Object.assign(LL.Router.routes, { home: P.home, path: P.path, review: P.review, lab: P.lab, dict: P.dict, stats: P.stats, settings: P.settings, daily: P.daily, speaking: P.speaking, more: P.more });
})(window, document);

/* LingoLab — boot: load content, then start the app */
(function (window, document) {
  'use strict';
  const LL = window.LL;
  const DATA_FILES = [
    'js/data/00_curriculum.js',
    'js/data/01_tables.js',
    'js/data/10_alphabet.js',
    'js/data/20_phonics.js',
    'js/data/30_a1.js',
    'js/data/40_a2_a.js',
    'js/data/41_a2_b.js',
    'js/data/50_b1_a.js',
    'js/data/51_b1_b.js',
    'js/data/52_b1_c.js',
    'js/data/60_b2_a.js',
    'js/data/61_b2_b.js',
    'js/data/62_b2_c.js',
    'js/data/63_b2_d.js',
    'js/data/64_b2_e.js',
    'js/data/70_c1.js',
    'js/data/72_c2.js',
    'js/data/80_ielts.js'
  ];

  /* Install prompt: Chrome/Edge/Android fire beforeinstallprompt; iOS has no event,
     so the settings page shows manual "Add to Home Screen" steps instead. */
  LL.install = { event: null, installed: false };
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    LL.install.event = e;
    document.dispatchEvent(new CustomEvent('ll-installable'));
  });
  window.addEventListener('appinstalled', () => {
    LL.install.installed = true;
    LL.install.event = null;
    if (LL.UI) LL.UI.toast('لینگولب روی گوشی نصب شد 🎉');
  });
  LL.installPrompt = async () => {
    const e = LL.install.event;
    if (!e) return false;
    e.prompt();
    try { await e.userChoice; } catch (err) {}
    LL.install.event = null;
    return true;
  };
  LL.isStandalone = () => {
    try {
      return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    } catch (e) { return false; }
  };

  function welcome() {
    const s = LL.Store.s;
    const name = LL.h('input', { class: 'answer-input rtl', type: 'text', placeholder: 'اسمت چیه؟ (اختیاری)', lang: 'fa' });
    const finish = (stage) => {
      s.name = name.value.trim().slice(0, 30);
      s.settings.startStage = stage;
      s.lastLesson = '';
      s.onboarded = true;
      LL.Store.save();
      LL.Audio.sfx('win');
      LL.Audio.say('Hello! Welcome to Lingo Lab!');
      LL.Router.go('home');
      LL.Router.run();
    };
    LL.UI.modal({
      title: 'به لینگولب خوش اومدی 👋',
      sticky: true,
      body: LL.h('div', {},
        LL.h('p', {}, 'لینگولب مسیر انگلیسی رو از سطح A1 شروع می‌کنه و قدم‌به‌قدم تا C2 و پل آیلتس می‌ره؛ با تمرینِ خوندن، نوشتن، شنیدن و حرف زدن.'),
        LL.h('ul', { class: 'bullets' },
          LL.h('li', {}, 'دکمه‌ی 🔊 هر کلمه یا جمله رو برات می‌خونه.'),
          LL.h('li', {}, 'برای تمرین حرف زدن به میکروفون اجازه بده؛ اگه نبود، بلند تکرار کن و تأیید بزن.'),
          LL.h('li', {}, 'هر روز یه کمی: برنامه‌ی «امروز» برات آماده‌ست.')),
        LL.h('p', { class: 'muted small' }, 'اگه کاملاً تازه‌کاری و هنوز حروف الفبا رو یاد نگرفتی، می‌تونی از الفبا شروع کنی. بعداً هم از تنظیمات می‌تونی سطح شروع رو عوض کنی.'),
        LL.h('div', { class: 'field' }, LL.h('label', { class: 'muted small' }, 'چطور صدات کنیم؟'), name)),
      actions: [
        { label: 'شروع از A1', kind: 'primary', onClick: (close) => { finish('a1'); close(); } },
        { label: 'از الفبا شروع می‌کنم', onClick: (close) => { finish('al'); close(); } }
      ]
    });
    setTimeout(() => LL.Audio.say('Welcome to Lingo Lab!'), 500);
  }

  LL.Data.load(DATA_FILES, () => {
    LL.Data.finalize();
    LL.Store.load();
    LL.Audio.init();
    LL.UI.mount();
    LL.Router.start();
    if (LL.Sync) LL.Sync.init();
    if (!LL.Store.s.onboarded) welcome();
    if (LL.Data.warnings.length) console.info('[LingoLab] content not written yet:', LL.Data.warnings);
    if (LL.Data.errors.length) {
      console.warn('[LingoLab] content problems:', LL.Data.errors);
      LL.UI.toast('چند درس مشکل ساختاری داره — جزئیات در کنسول مرورگر', 'err', 6000);
    }
    if (LL.Update) LL.Update.init();
    if ('serviceWorker' in navigator && location.protocol === 'https:') {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    }
  });
})(window, document);

/* LingoLab — design system registry
   Six complete looks live in css/designs.css; this file only carries their
   names, descriptions and preview swatches, and applies the chosen one to
   <html data-design="…">. */
(function (window) {
  'use strict';
  const LL = (window.LL = window.LL || {});

  const DESIGNS = [
    {
      id: 'classic', name: 'کلاسیک', en: 'Classic',
      desc: 'همان ظاهر سه‌بعدی فعلی؛ بنفش، کاشی‌های برجسته و سایه‌ی نرم.',
      dark: ['#0c0f1c', '#161a2c', '#8b7bff', '#22d3ee'],
      light: ['#f5f6fc', '#ffffff', '#6553e6', '#00cec9']
    },
    {
      id: 'aurora', name: 'شفق', en: 'Aurora Glass',
      desc: 'شیشه‌ی مات روی گرادیان شبانه، حاشیه‌ی نازک روشن و نوار پایین شناور.',
      dark: ['#070912', '#151a2e', '#a78bfa', '#22d3ee'],
      light: ['#eef2fb', '#ffffff', '#7c3aed', '#0891b2']
    },
    {
      id: 'bento', name: 'بنتو', en: 'Bento',
      desc: 'شبکه‌ی منظم با حاشیه‌ی مویی، گوشه‌های کم و لهجه‌ی لیمویی.',
      dark: ['#0d0d0d', '#161616', '#d7ff3e', '#f4f4f0'],
      light: ['#f1f1ee', '#ffffff', '#111111', '#d7ff3e']
    },
    {
      id: 'clay', name: 'خاک نرم', en: 'Soft Clay',
      desc: 'گوشه‌های خیلی گِرد، سایه‌ی نرم و دکمه‌های قرصی؛ لمس‌پذیر.',
      dark: ['#141424', '#1d1e33', '#a78bfa', '#c4b5fd'],
      light: ['#edf0fb', '#ffffff', '#6d5ae8', '#8b7bf5']
    },
    {
      id: 'brutal', name: 'نئوبروتال', en: 'Neo-brutal',
      desc: 'حاشیه‌ی ضخیم، سایه‌ی سخت و رنگ اسیدی؛ جسور و گرافیکی.',
      dark: ['#17140e', '#221d14', '#ffe14d', '#ff5c8a'],
      light: ['#fdf3d8', '#ffffff', '#ffe14d', '#ff5c8a']
    },
    {
      id: 'swiss', name: 'سوئیسی', en: 'Swiss',
      desc: 'سفید، خط مویی، تایپ درشت و یک لهجه‌ی قرمز؛ خلوت و دقیق.',
      dark: ['#0b0b0b', '#121212', '#fb7185', '#f5f5f5'],
      light: ['#ffffff', '#f4f4f4', '#e11d48', '#111111']
    },
    {
      id: 'midnight', name: 'نیمه‌شب', en: 'Midnight',
      desc: 'مشکی آبی با درخشش ملایم و کارت‌های کم‌عمق؛ آرام و مدرن.',
      dark: ['#070a12', '#0d1322', '#38bdf8', '#818cf8'],
      light: ['#eef4ff', '#ffffff', '#2563eb', '#7c3aed']
    }
  ];

  const byId = {};
  DESIGNS.forEach((d) => { byId[d.id] = d; });

  function isDark() {
    const t = document.documentElement.dataset.theme;
    if (t === 'dark') return true;
    if (t === 'light') return false;
    return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  }

  function swatches(id) {
    const d = byId[id] || byId.classic;
    return isDark() ? d.dark : d.light;
  }

  function apply(id) {
    const el = document.documentElement;
    if (!byId[id]) id = 'classic';
    el.dataset.design = id;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      const c = swatches(id)[0];
      meta.setAttribute('content', c);
    }
  }

  LL.DESIGNS = DESIGNS;
  LL.Designs = { list: DESIGNS, byId, apply, swatches, isDark };
})(window);

#!/usr/bin/env node
/* Build a single-file, fully offline copy of LingoLab: node tools/build_single.js
   Output: dist/lingolab-offline.html (open it directly, or send it on WhatsApp/Telegram). */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'dist');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const dataUri = (p, type) => 'data:' + type + ';base64,' + fs.readFileSync(path.join(ROOT, p)).toString('base64');

const dataFiles = [
  'js/data/00_curriculum.js', 'js/data/01_tables.js', 'js/data/10_alphabet.js',
  'js/data/20_phonics.js', 'js/data/30_a1.js', 'js/data/40_a2_a.js',
  'js/data/41_a2_b.js', 'js/data/50_b1_a.js', 'js/data/51_b1_b.js',
  'js/data/52_b1_c.js', 'js/data/60_b2_a.js', 'js/data/61_b2_b.js',
  'js/data/62_b2_c.js', 'js/data/63_b2_d.js', 'js/data/64_b2_e.js',
  'js/data/70_c1.js', 'js/data/72_c2.js', 'js/data/80_ielts.js'
];

/* fonts → data URIs */
let css = read('css/app.css').replace(/url\('\.\.\/assets\/fonts\/([^']+)'\)/g,
  (m, f) => "url('" + dataUri('assets/fonts/' + f, 'font/woff2') + "')");
css += '\n' + read('css/designs.css');

/* clips → data URIs */
const clips = {};
for (const dir of ['letters', 'phonemes']) {
  for (const f of fs.readdirSync(path.join(ROOT, 'assets/audio', dir))) {
    if (f.endsWith('.mp3')) clips[dir + '/' + f] = dataUri('assets/audio/' + dir + '/' + f, 'audio/mpeg');
  }
}

/* patch the two clip lookups so they resolve against the embedded map */
let audio = read('js/audio.js')
  .replace("LL.ASSET + 'letters/' + this.teacher() + '-' + ch + '.mp3'",
    "window.LL_CLIP('letters/' + this.teacher() + '-' + ch + '.mp3')")
  .replace("LL.ASSET + 'phonemes/' + this.teacher() + '-' + code + '.mp3'",
    "window.LL_CLIP('phonemes/' + this.teacher() + '-' + code + '.mp3')");
if (!audio.includes('LL_CLIP')) throw new Error('audio patch failed');

/* boot: run the load callback immediately instead of injecting <script src> */
let boot = read('js/boot.js')
  .replace('LL.Data.load(DATA_FILES, () => {', '(() => {')
  .replace(/\n  \}\);\n\}\)\(window, document\);\n?$/, '\n  })();\n})(window, document);\n');
if (!boot.includes('(() => {')) throw new Error('boot patch failed');

const parts = [
  read('js/core.js'), read('js/designs.js'), read('js/icons.js'), read('js/wordart.js'), read('js/srs.js'), audio, read('js/mic.js'), read('js/speech.js'), read('js/merge.js'), read('js/sync.js'), read('js/qrcode.min.js'), read('js/ui.js'),
  read('js/exercises.js'), read('js/lesson.js'), read('js/pages.js'),
  ...dataFiles.map(read), boot
].map((s) => s.replace(/<\/script/gi, '<\\/script'));

const html = `<!doctype html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#6c5ce7">
<meta name="description" content="لینگولب — آموزش تعاملی انگلیسی از A1 تا C2 و آیلتس">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="لینگولب">
<title>لینگولب — آموزش انگلیسی از A1 تا C2 و آیلتس</title>
<link rel="icon" href="${dataUri('icons/icon.svg', 'image/svg+xml')}" type="image/svg+xml">
<link rel="apple-touch-icon" href="${dataUri('icons/icon-180.png', 'image/png')}">
<style>${css}</style>
</head>
<body>
<noscript><p style="padding:24px;text-align:center">برای اجرای لینگولب، جاوااسکریپت مرورگرت رو فعال کن.</p></noscript>
<div id="app" class="app"><p class="boot-msg">در حال آماده‌سازی لینگولب…</p></div>
<div id="overlay" class="overlay-root"></div>
<script>
window.LL_CLIPS = ${JSON.stringify(clips)};
window.LL_CLIP = function (key) { return window.LL_CLIPS[key] || ('assets/audio/' + key); };
</script>
${parts.map((s) => '<script>\n' + s + '\n</script>').join('\n')}
</body>
</html>
`;

fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'lingolab-offline.html'), html);
console.log('built dist/lingolab-offline.html', (Buffer.byteLength(html) / 1024 / 1024).toFixed(2) + ' MB');

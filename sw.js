/* LingoLab service worker — cache-first for everything, so the site works offline */
'use strict';
const CACHE = 'lingolab-v20';
const CORE = [
  './', './index.html', './manifest.json', './version.json',
  './css/app.css', './css/designs.css',
  './js/core.js', './js/designs.js', './js/wordart.js', './js/srs.js', './js/audio.js', './js/mic.js', './js/speech.js',
  './js/merge.js', './js/sync.js', './js/qrcode.min.js', './js/update.js', './js/ui.js',
  './js/exercises.js', './js/lesson.js', './js/pages.js', './js/boot.js',
  './js/data/00_curriculum.js', './js/data/01_tables.js',
  './js/data/10_alphabet.js', './js/data/20_phonics.js',
  './js/data/30_a1.js', './js/data/40_a2_a.js', './js/data/41_a2_b.js',
  './js/data/50_b1_a.js', './js/data/51_b1_b.js', './js/data/52_b1_c.js',
  './js/data/60_b2_a.js', './js/data/61_b2_b.js', './js/data/62_b2_c.js',
  './js/data/63_b2_d.js', './js/data/64_b2_e.js',
  './js/data/70_c1.js', './js/data/72_c2.js', './js/data/80_ielts.js',
  './icons/icon.svg', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-180.png',
  './assets/fonts/Vazirmatn-Regular.woff2', './assets/fonts/Vazirmatn-Medium.woff2',
  './assets/fonts/Vazirmatn-Bold.woff2', './assets/fonts/Vazirmatn-Black.woff2', './assets/fonts/Andika-Regular.woff2'
];
const LETTERS = 'abcdefghijklmnopqrstuvwxyz'.split('');
const PHONES = ['ae', 'eh', 'ih', 'aa', 'ah', 'ax', 'uh', 'iy', 'ao', 'uw', 'er', 'ey', 'ay', 'oy', 'aw', 'ow',
  'p', 'b', 't', 'd', 'k', 'g', 'ch', 'jh', 'f', 'v', 'th', 'dh', 's', 'z', 'sh', 'zh', 'h', 'm', 'n', 'ng', 'l', 'r', 'y', 'w',
  'ihr', 'ehr', 'uhr', 'ar', 'er2', 'ir', 'or', 'ur'];
const AUDIO = LETTERS.flatMap((ch) => ['f', 'm'].map((v) => `./assets/audio/letters/${v}-${ch}.mp3`))
  .concat(PHONES.flatMap((p) => ['f', 'm'].map((v) => `./assets/audio/phonemes/${v}-${p}.mp3`)));

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(CORE);
    // audio clips in the background — install must not fail if one is missing
    await Promise.allSettled(AUDIO.map((url) => cache.add(url)));
    self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter((n) => n !== CACHE).map((n) => caches.delete(n)));
    await self.clients.claim();
  })());
});

/* Pages (HTML) and the version metadata go to the network first, so a new release
   actually reaches installed copies. Assets stay cache-first for offline speed. */
function isLive(url) {
  return /\/version\.json(\?|$)/.test(url)
    || /\.html?(\?|$)/.test(url)
    || /\/(LingoLab\/)?(\?|$)/.test(url);
}

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = e.request.url;
  if (url.startsWith(self.location.origin) && isLive(url)) {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const res = await fetch(e.request, { cache: 'no-store' });
        if (res.ok) cache.put(e.request, res.clone());
        return res;
      } catch (err) {
        const hit = await cache.match(e.request, { ignoreSearch: true })
          || await cache.match('./index.html', { ignoreSearch: true });
        if (hit) return hit;
        throw err;
      }
    })());
    return;
  }
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    // Exact match first: a new ?v=<version> must miss the old entry so the fresh
    // file is fetched. ignoreSearch is only a fallback for older cache entries.
    const hit = (await cache.match(e.request)) || (await cache.match(e.request, { ignoreSearch: true }));
    if (hit) return hit;
    try {
      const res = await fetch(e.request);
      if (res.ok && url.startsWith(self.location.origin)) cache.put(e.request, res.clone());
      return res;
    } catch (err) {
      const any = await cache.match('./index.html', { ignoreSearch: true });
      if (any) return any;
      throw err;
    }
  })());
});

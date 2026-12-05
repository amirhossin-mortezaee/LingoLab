/* LingoLab — word artwork
   Each vocabulary item gets a small rounded picture. When the device is online
   the picture comes from Wikipedia's lead image for that word and is cached;
   offline (or when there is no suitable picture) the same slot falls back to
   the app-icon letter tile. No emoji is involved.

   Quality guards, learned by testing the whole word list against the API:
   · function words, inflections and multi-word phrases never ask for a picture
   · the article's short description is checked; abstract topics ("state of…",
     "process", "colour", "profession"…) keep the letter tile
   · logos, coats of arms, maps, diagrams and extreme aspect ratios are skipped
   · a short override table points ambiguous words at the right article
   · lookups are lazy (only near the viewport) and run two at a time            */
(function (window, document) {
  'use strict';
  const LL = (window.LL = window.LL || {});

  const TONES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
  const KEY = 'll.wimg.';
  const TTL = 1000 * 60 * 60 * 24 * 45;   // a found picture stays for 45 days
  const TTL_MISS = 1000 * 60 * 60 * 12;   // a miss is retried after half a day
  const MAX_REQ = 2;
  const mem = new Map();
  const pending = new Map();

  /* words that make no sense as a picture, or whose lead image is famously
     off-topic — they keep the letter tile */
  const SKIP = new Set((
    'the a an and or but so if because while before after until since although though however therefore ' +
    'moreover besides instead unless whether this that these those there here where when why how what which who whom whose ' +
    'i you he she it we they me him her us them my your his its our their mine yours hers ours theirs ' +
    'am is are was were be been being have has had do does did will would shall should can could may might must ' +
    'not no yes very too just still even well really quite rather almost enough again already always never often ' +
    'sometimes usually soon later now then only also own same such both few little many much some any all every each ' +
    'other another more most less least first last next new old young good bad nice big small large little long short ' +
    'high low hot cold warm cool fast slow quick hard soft easy difficult happy sad angry tired hungry thirsty ' +
    'beautiful ugly important different right wrong true false sure ready busy free full empty open close ' +
    'hello hi goodbye bye please sorry thanks thank welcome okay ok yeah yep nope ' +
    'about above across after against along among around at before behind below beneath beside between beyond by ' +
    'down during except for from in inside into like near of off on onto out outside over past per since through ' +
    'throughout till to toward under underneath until up upon with within without ' +
    'wanna gonna gotta lemme dunno kinda sorta ' +
    'one two three four five six seven eight nine ten hundred thousand million ' +
    'monday tuesday wednesday thursday friday saturday sunday ' +
    'today tomorrow yesterday tonight ' +
    'abroad actually already always am american anyway anywhere apparently are arguably asleep attached ' +
    'average became bigger could did early exactly ever false faster finally first five found free half ' +
    'however instead later likely meanwhile more moreover most much must near necessary never nevertheless ' +
    'no now often old one only otherwise probably rarely same seven should since six small smaller so ' +
    'soon suddenly ten than that the then thereby therefore these this those though three thus today twice ' +
    'two under unless until usually very was were when whereas whether while will would yes yet ' +
    'many enough few less least lot lots bunch piece sort kind type bit'
  ).split(/\s+/));

  /* ambiguous words whose own article is a disambiguation page */
  const ARTICLE = {
    key: 'Key (lock)',
    can: 'Drink can',
    pan: 'Frying pan',
    fan: 'Fan (machine)',
    cab: 'Taxi',
    tube: 'Tube (container)',
    queen: 'Queen regnant',
    snow: 'Snowflake',
    ship: 'Cargo ship',
    game: 'Board game',
    note: 'Paper'
  };

  /* lead images that are technically on-topic but read wrong in a vocabulary
     chip (a train for "snow", a coin for "know", overalls for "overall"…) */
  const BAD = new Set([
    'apple', 'overall', 'refuse', 'regret', 'sarcasm', 'size', 'tried', 'saw',
    'funny', 'opinion', 'apologise', 'convenient', 'comfort', 'fall', 'star',
    'dot', 'net', 'ring', 'play', 'top', 'power', 'ask', 'see', 'hop', 'gap',
    'day', 'down', 'big', 'hot', 'quick', 'stop', 'good', 'name', 'know',
    'white', 'blue', 'red', 'write', 'think', 'friend', 'nurse', 'hope'
  ]);

  /* abstract-topic markers in Wikipedia's one-line description */
  const ABSTRACT = /\b(state|process|concept|quality|ability|act of|practice|activity|feeling|emotion|condition|phenomenon|idea|term|word|words|awareness|representation|affection|profession|occupation|relationship|situation|experience|behaviou?r|event|period|amount|degree|measure|method|technique|principle|theory|belief|attitude|value|law|rule|role|status|position|rank|category|number|quantity|country|season|colou?r|letter|symbol|punctuation|alphabet|glyph|surname|given name|album|song|film|novel|band|company|brand|product|software|website|video game|mythology|deity|goddess|same term)\b/i;

  function clean(word) {
    return String(word || '').replace(/^[^A-Za-z]+/, '').replace(/[^A-Za-z' -]+/g, '').trim();
  }
  function letterOf(w) { return (w[0] || '?').toUpperCase(); }
  function toneOf(w) {
    let sum = 0;
    for (let i = 0; i < w.length; i++) sum = (sum * 31 + w.charCodeAt(i)) % 997;
    return TONES[sum % TONES.length];
  }
  function eligible(w) {
    const s = w.toLowerCase();
    if (s.length < 2 || s.length > 24) return false;
    if (s.indexOf(' ') !== -1) return false;
    if (SKIP.has(s)) return false;
    if (!/^[a-z][a-z'-]*$/.test(s)) return false;
    return true;
  }

  function readCache(w) {
    try {
      const raw = localStorage.getItem(KEY + w);
      if (!raw) return undefined;
      const o = JSON.parse(raw);
      if (!o || typeof o.t !== 'number') return undefined;
      const ttl = o.u ? TTL : TTL_MISS;
      if (Date.now() - o.t > ttl) return undefined;
      return o.u || null;
    } catch (e) { return undefined; }
  }
  function writeCache(w, url) {
    try { localStorage.setItem(KEY + w, JSON.stringify({ u: url || '', t: Date.now() })); } catch (e) { /* quota */ }
  }

  function pickThumb(json, word) {
    const pages = (json && json.query && json.query.pages) || {};
    let best = null;
    Object.keys(pages).forEach((k) => {
      const p = pages[k];
      if (!p || !p.thumbnail || !p.thumbnail.source) return;
      if (ABSTRACT.test(p.description || '')) return;
      const t = p.thumbnail;
      const ratio = (t.width && t.height) ? t.width / t.height : 1;
      if (ratio < 0.62 || ratio > 1.85) return;
      const src = t.source;
      let file = '';
      try { file = decodeURIComponent(src.split('/').pop() || '').toLowerCase(); } catch (e) { file = src.toLowerCase(); }
      if (/\.svg\.png($|\?)/.test(file)) return;               // logos, coats of arms
      if (/(^|[_\-.])(map|logo|flag|diagram|chart|seal|signature|symbol|icon|emblem|locator|plan|graph|poster|cover|screenshot)([_\-.]|$)/.test(file)) return;
      const title = String(p.title || '').toLowerCase().replace(/\s*\(.*\)\s*$/, '').trim();
      const score = (title === word ? 2 : 0) + (1 - Math.min(1, Math.abs(ratio - 1)));
      if (!best || score > best.score) best = { url: src, score: score };
    });
    return best ? best.url : null;
  }

  function fetchWiki(w) {
    const title = ARTICLE[w] || w;
    const api = 'https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*' +
      '&prop=pageimages|description&piprop=thumbnail&pithumbsize=480&redirects=1&titles=' +
      encodeURIComponent(title);
    return fetch(api, { mode: 'cors', credentials: 'omit' })
      .then((r) => r.json())
      .then((json) => pickThumb(json, w));
  }

  /* two requests at a time, so a long dictionary page never floods the API */
  const queue = [];
  let active = 0;
  function pump() {
    while (active < MAX_REQ && queue.length) {
      const job = queue.shift();
      active++;
      job().then((v) => { active--; pump(); return v; }, () => { active--; pump(); });
    }
  }
  function enqueue(fn) { queue.push(fn); pump(); }

  function resolve(w) {
    const key = w.toLowerCase();
    if (mem.has(key)) return Promise.resolve(mem.get(key));
    const c = readCache(key);
    if (c !== undefined) { mem.set(key, c); return Promise.resolve(c); }
    if (BAD.has(key)) { mem.set(key, null); return Promise.resolve(null); }
    if (!navigator.onLine) return Promise.resolve(null);
    if (pending.has(key)) return pending.get(key);
    const p = new Promise((res) => {
      enqueue(() => fetchWiki(key).then((url) => {
        mem.set(key, url);
        writeCache(key, url);
        pending.delete(key);
        res(url);
      }).catch(() => { pending.delete(key); res(null); }));
    });
    pending.set(key, p);
    return p;
  }

  /* one shared observer: only chips near the viewport ask for a picture */
  let io = null;
  const waiting = new WeakMap();
  function watch(el, start) {
    if (!('IntersectionObserver' in window)) { start(); return; }
    if (!io) {
      io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const fn = waiting.get(e.target);
          io.unobserve(e.target);
          waiting.delete(e.target);
          if (fn) fn();
        });
      }, { rootMargin: '300px 0px' });
    }
    waiting.set(el, start);
    io.observe(el);
  }

  /**
   * LL.WordArt(word, size?) → span.w-art
   * Shows the cached/online picture, or the letter tile when unavailable.
   */
  function WordArt(word, size) {
    const w = clean(word);
    const el = document.createElement('span');
    el.className = 'w-art t-' + toneOf(w);
    if (size) el.style.setProperty('--wa', size + 'px');

    const letter = document.createElement('span');
    letter.className = 'wa-letter';
    letter.textContent = letterOf(w);
    el.append(letter);
    el.setAttribute('aria-hidden', 'true');

    if (!eligible(w)) return el;

    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      resolve(w).then((url) => {
        if (!url || !el.isConnected) return;
        const img = document.createElement('img');
        img.className = 'wa-img';
        img.alt = '';
        img.loading = 'lazy';
        img.decoding = 'async';
        img.referrerPolicy = 'no-referrer';
        img.addEventListener('load', () => el.classList.add('has-img'));
        img.addEventListener('error', () => { img.remove(); el.classList.remove('has-img'); });
        img.src = url;
        el.append(img);
      });
    };
    watch(el, start);
    return el;
  }

  WordArt.resolve = resolve;
  WordArt.clear = function (word) {
    const w = String(word || '').toLowerCase();
    mem.delete(w);
    try { localStorage.removeItem(KEY + w); } catch (e) { /* ignore */ }
  };
  LL.WordArt = WordArt;
  if (LL.Icon) LL.Icon.word = WordArt;
})(window, document);

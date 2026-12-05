/* LingoLab — icon set
   Every pictogram in the app is a white vector glyph on a soft, rounded
   "app icon" tile (iOS style): gentle vertical gradient, hairline top
   highlight, short cast shadow. No emoji is ever rendered — emoji tokens found
   in authored strings are swapped for the matching tile here (and unknown ones
   are dropped). */
(function (window, document) {
  'use strict';
  const LL = (window.LL = window.LL || {});

  /* stroke glyphs on a 24×24 grid — one family, rounded caps */
  const G = {
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V10"/>',
    path: '<circle cx="6" cy="19" r="2.4"/><circle cx="12" cy="12" r="2.4"/><circle cx="18" cy="5" r="2.4"/><path d="M8 17l2.3-2.3M13.7 10.3 16 8"/>',
    review: '<path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 4v5h-5"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    books: '<path d="M3 5.5A2.5 2.5 0 0 1 5.5 3H9v18H5.5A2.5 2.5 0 0 1 3 18.5z"/><path d="M9 3h4.5A2.5 2.5 0 0 1 16 5.5v13a2.5 2.5 0 0 1-2.5 2.5H9"/><path d="M16 6l4 1-3.5 13"/>',
    more: '<circle cx="5" cy="12" r="1.7" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.7" fill="currentColor" stroke="none"/>',
    speaker: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.6 5.4a9.5 9.5 0 0 1 0 13.2"/>',
    mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><path d="M12 17v4"/><path d="M8 21h8"/>',
    play: '<path d="M7 4.5v15l12-7.5z" fill="currentColor" stroke="none"/>',
    stop: '<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" stroke="none"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    arrowL: '<path d="M15 18l-6-6 6-6"/>',
    arrowR: '<path d="M9 18l6-6-6-6"/>',
    arrowUp: '<path d="M12 20V4"/><path d="M6 10l6-6 6 6"/>',
    arrowDown: '<path d="M12 4v16"/><path d="M6 14l6 6 6-6"/>',
    star: '<path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z"/>',
    flame: '<path d="M12 22c4.4 0 7.5-3 7.5-7.2 0-3.1-1.8-5.6-3.6-7.5-.3 1.9-1.2 3.3-2.6 4.2.3-3.2-.9-6.4-3.3-8.5C9 6 6.5 9.3 6.5 14.8 6.5 19 7.6 22 12 22z"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    chevD: '<path d="M6 9l6 6 6-6"/>',
    turtle: '<path d="M3 12.5c2-4 5-6 9-6s7 2 9 6c-2 3.5-5 5-9 5s-7-1.5-9-5z"/><path d="M12 6.5V4M5 9l-2-1.5M19 9l2-1.5M5 16l-1.5 2M19 16l1.5 2"/>',
    pencil: '<path d="M4 20h4L18.5 9.5a2.8 2.8 0 0 0-4-4L4 16z"/><path d="M13.5 6.5l4 4"/><path d="M4 20l1-4"/>',
    headphones: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2.5" y="13.5" width="4.5" height="6.5" rx="2"/><rect x="17" y="13.5" width="4.5" height="6.5" rx="2"/>',
    speak: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.6 5.4a9.5 9.5 0 0 1 0 13.2"/>',
    target: '<circle cx="12" cy="12" r="8.2"/><circle cx="12" cy="12" r="4.4"/><circle cx="12" cy="12" r="1.1" fill="currentColor" stroke="none"/>',
    flask: '<path d="M9 3h6"/><path d="M10 3v6L4.8 18a2 2 0 0 0 1.7 3h11a2 2 0 0 0 1.7-3L14 9V3"/><path d="M7 15h10"/>',
    map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
    flag: '<path d="M5 21V4"/><path d="M5 5h11l-2 4 2 4H5"/>',
    brain: '<path d="M9.5 4.5A3 3 0 0 0 6 7.5 3 3 0 0 0 5 13a3 3 0 0 0 2 5 3 3 0 0 0 5 .5V4.5a3 3 0 0 0-2.5 0z"/><path d="M14.5 4.5A3 3 0 0 1 18 7.5 3 3 0 0 1 19 13a3 3 0 0 1-2 5 3 3 0 0 1-5 .5V4.5a3 3 0 0 1 2.5 0z"/>',
    sparkles: '<path d="M12 3l1.8 4.9L19 9.7l-5.2 1.8L12 16l-1.8-4.5L5 9.7l5.2-1.8z"/><path d="M18 15l.9 2.4L21 18.3l-2.1.9L18 21.5l-.9-2.3L15 18.3l2.1-.9z"/>',
    party: '<path d="M4 20l4.3-11.4L16 16.3z"/><path d="M12.5 4l1 2M17 6l1.5 1.5M19 12l2 .6M15.5 11l.6-2"/>',
    alert: '<path d="M12 3 2.5 20h19z"/><path d="M12 9v5"/><circle cx="12" cy="17.4" r=".95" fill="currentColor" stroke="none"/>',
    ban: '<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    chart: '<path d="M3 20h18"/><rect x="5" y="11" width="3.4" height="9" rx="1"/><rect x="10.3" y="6" width="3.4" height="14" rx="1"/><rect x="15.6" y="9" width="3.4" height="11" rx="1"/>',
    gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5 5l2.1 2.1M16.9 16.9 19 19M19 5l-2.1 2.1M7.1 16.9 5 19"/>',
    download: '<path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M4 20h16"/>',
    upload: '<path d="M12 21V9"/><path d="M7 14l5-5 5 5"/><path d="M4 4h16"/>',
    trash: '<path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6 7l1 13h10l1-13"/><path d="M10 11v5M14 11v5"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',
    sync: '<path d="M20 12a8 8 0 0 1-13.6 5.7L4 15.5"/><path d="M4 20v-4.5h4.5"/><path d="M4 12a8 8 0 0 1 13.6-5.7L20 8.5"/><path d="M20 4v4.5h-4.5"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 5H5v2a3 3 0 0 0 3 3M16 5h3v2a3 3 0 0 1-3 3"/><path d="M12 13v4M9 21h6M10 17h4"/>',
    medal: '<circle cx="12" cy="9" r="5.2"/><path d="M8.7 13.4 7 21l5-2.5L17 21l-1.7-7.6"/><path d="M12 6.6l1 2 2.2.2-1.7 1.5.5 2.1-2-1.2-2 1.2.5-2.1-1.7-1.5 2.2-.2z" fill="currentColor" stroke="none"/>',
    seed: '<path d="M12 21v-6"/><path d="M12 15c-5 0-7-3-7-7 5 0 7 3 7 7z"/><path d="M12 15c5 0 7-3 7-7-5 0-7 3-7 7z"/>',
    leaf: '<path d="M20 4C10 4 4 9 4 16v4"/><path d="M4 20c0-4 4-9 14-12"/>',
    tree: '<path d="M12 3 6 11h3l-4 6h5v4h4v-4h5l-4-6h3z"/>',
    mountain: '<path d="M3 20 10 7l4 6 2-3 5 10z"/><path d="M8 20l4-5 4 5"/>',
    cap: '<path d="M12 4 2 9l10 5 10-5z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/>',
    rocket: '<path d="M14 4c4 1 6 3 6 6 0 5-4 7-7 9l-3-3c2-3 4-7 4-12z"/><path d="M10 16l-3-3-3 1 5 5 1-3z"/><circle cx="15" cy="9" r="1.4"/>',
    crown: '<path d="M3 18h18l-1.5-9-4.5 4-3-6-3 6L4.5 9z"/><path d="M3 18v2h18v-2"/>',
    rainbow: '<path d="M3 18a9 9 0 0 1 18 0"/><path d="M6 18a6 6 0 0 1 12 0"/><path d="M9 18a3 3 0 0 1 6 0"/>',
    bulb: '<path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
    question: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.6 2.6 0 1 1 3.6 2.4c-.7.3-1.1 1-1.1 1.8v.3"/><circle cx="12" cy="17" r=".95" fill="currentColor" stroke="none"/>',
    puzzle: '<path d="M10 4h4a1 1 0 0 1 1 1v3h2.5a1 1 0 0 1 0 2H15v4h3v4h-4v-2.5a1 1 0 0 0-2 0V18H8v-4H5.5a1 1 0 0 1 0-2H8V5a1 1 0 0 1 1-1z"/>',
    keyboard: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6 10h.6M9.2 10h.6M12.4 10h.6M15.6 10h.6M18.4 10h.6M7 13.2h.6M10.2 13.2h.6M13.4 13.2h.6M16.6 13.2h.6M8 16h8"/>',
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
    wave: '<path d="M3 12c2-4 4-4 6 0s4 4 6 0 4-4 6 0"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 5.2a3.5 3.5 0 0 1 0 6.6M17 14.4a6.5 6.5 0 0 1 4.5 5.6"/>',
    eye: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="2.6"/>',
    save: '<path d="M5 3h11l3 3v15H5z"/><path d="M8 3v6h7V3M8 21v-7h8v7"/>',
    letter: '<path d="M4 19 10 5h1l6 14"/><path d="M6.4 14h8.2"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 2.5V7M16 2.5V7"/>',
    forward: '<path d="M5 5v14l9-7z" fill="currentColor" stroke="none"/><path d="M19 5v14"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.6" r=".95" fill="currentColor" stroke="none"/>',
    dumbbell: '<path d="M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12"/>',
    smile: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.6 4.6 0 0 0 7 0"/><path d="M9 9.5h.01M15 9.5h.01"/>',
    waveHand: '<path d="M7 12V6a1.5 1.5 0 0 1 3 0v5M10 11V5a1.5 1.5 0 0 1 3 0v6M13 11V6a1.5 1.5 0 0 1 3 0v6"/><path d="M16 12V8a1.5 1.5 0 0 1 3 0v7c0 3.5-3 6.5-6.5 6.5H12c-3 0-5-2-6-5l-1-3a1.5 1.5 0 0 1 2.8-1L8 14"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
    heart: '<path d="M12 20.5S3.5 15 3.5 8.7A4.7 4.7 0 0 1 12 5.6a4.7 4.7 0 0 1 8.5 3.1C20.5 15 12 20.5 12 20.5z"/>',
    sun: '<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M19.1 4.9l-1.8 1.8M6.7 17.3l-1.8 1.8"/>',
    moon: '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>'
  };
  LL.ICONS = G;

  /* which tile colour each family gets (light → shadow) */
  const TONES = {
    flame: 'a', bolt: 'b', star: 'b', medal: 'b', trophy: 'b', crown: 'b', sun: 'b', bulb: 'b',
    book: 'c', books: 'c', pencil: 'd', brain: 'd', party: 'd', sparkles: 'd', heart: 'd',
    headphones: 'e', speaker: 'e', speak: 'e', mic: 'e', wave: 'e', play: 'e',
    check: 'f', seed: 'f', leaf: 'f', tree: 'f', smile: 'f', rocket: 'f', rainbow: 'f',
    x: 'g', ban: 'g', alert: 'g', trash: 'g', stop: 'g', gear: 'h'
  };
  const TONE_VARS = {
    a: ['#ffb347', '#f0762a'], b: ['#ffd66b', '#e8a10f'], c: ['#7ea6ff', '#4468e8'],
    d: ['#f8a0d4', '#d4409f'], e: ['#6fd4f5', '#1f9fc9'], f: ['#7ee0a8', '#22a55f'],
    g: ['#ff9a9a', '#d63a3a'], h: ['#b4b9d6', '#6c739a']
  };

  function svgFor(name, size) {
    const glyph = G[name] || G.sparkles;
    return '<svg viewBox="0 0 24 24" width="' + size + '" height="' + size + '" fill="none" stroke="currentColor" ' +
      'stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      glyph + '</svg>';
  }

  /**
   * LL.Icon(name, size?, opts?)
   *   opts.tile  → app-icon tile with a white glyph (default when no opts)
   *   opts.plain → bare glyph, inherits the surrounding colour
   *   opts.tone  → 'a'…'h'
   *   opts.label → aria-label / title
   */
  function Icon(name, size, opts) {
    const o = typeof size === 'object' && size ? size : (opts || {});
    const px = typeof size === 'number' ? size : (o.size || 0);
    const plain = !!o.plain;
    const tone = o.tone || TONES[name] || 'h';
    const span = document.createElement('span');
    span.className = 'icon ic3d' + (plain ? ' plain' : ' t-' + tone) + (o.cls ? ' ' + o.cls : '');
    if (px) span.style.setProperty('--ic-size', px + 'px');
    if (o.label) { span.setAttribute('role', 'img'); span.setAttribute('aria-label', o.label); span.title = o.label; }
    else span.setAttribute('aria-hidden', 'true');
    span.innerHTML = svgFor(name, 24);
    return span;
  }
  /* named colour helper used by CSS: expose the gradients as custom props */
  Icon.toneVars = TONE_VARS;

  /** An app-icon letter tile standing in for a word's illustration. */
  function wordTile(word, size) {
    const w = String(word || '').replace(/^[^A-Za-z]+/, '');
    const ch = (w[0] || '?').toUpperCase();
    const span = document.createElement('span');
    let sum = 0;
    for (let i = 0; i < w.length; i++) sum = (sum * 31 + w.charCodeAt(i)) % 997;
    span.className = 'w-tile t-' + 'abcdefgh'[sum % 8];
    if (size) span.style.setProperty('--wt-size', size + 'px');
    span.textContent = ch;
    span.setAttribute('aria-hidden', 'true');
    return span;
  }
  Icon.word = wordTile;

  /* ── emoji → 3D icon ──
     Authored strings still carry a few emoji tokens; they are never shown as
     emoji. Each token is swapped for a matching tile, unknown pictographs are
     dropped so no colourful glyph can leak into the UI. */
  const EMO = {
    '📖': 'book', '✏️': 'pencil', '✍️': 'pencil', '📝': 'pencil', '🎧': 'headphones',
    '🗣️': 'speak', '🎙': 'mic', '🎤': 'mic', '🔊': 'speaker', '🎵': 'speaker',
    '🌱': 'seed', '🌿': 'leaf', '🌳': 'tree', '⛰️': 'mountain', '🚀': 'rocket',
    '⭐': 'star', '🌟': 'sparkles', '✨': 'sparkles', '🎉': 'party', '🎊': 'party',
    '🏅': 'medal', '🥇': 'medal', '🥈': 'medal', '🥉': 'medal', '👑': 'crown',
    '🔥': 'flame', '🚒': 'flame', '🌋': 'flame', '🌈': 'rainbow', '⚡': 'bolt',
    '📚': 'books', '💯': 'check', '🎯': 'target', '🏆': 'trophy', '🧠': 'brain',
    '👋': 'waveHand', '📅': 'calendar', '🗓️': 'calendar', '🔁': 'review', '🔄': 'sync',
    '🧪': 'flask', '🗺️': 'map', '🧭': 'compass', '🏁': 'flag', '⛔': 'ban', '🚫': 'ban',
    '➕': 'plus', '🔍': 'search', '📊': 'chart', '📈': 'chart', '⚙️': 'gear', '⚙': 'gear',
    '🐢': 'turtle', '👩': 'user', '👨': 'user', '👧': 'user', '👦': 'user', '🙋': 'user',
    '📲': 'phone', '📱': 'phone', '⬆️': 'upload', '⬇️': 'download', '🗑️': 'trash',
    '📋': 'copy', '💾': 'save', '❓': 'question', '🤔': 'brain', '😄': 'smile',
    '👍': 'check', '💪': 'dumbbell', '✅': 'check', '❌': 'x', '✖️': 'x', '⚠️': 'alert',
    '⌨️': 'keyboard', '🧩': 'puzzle', '💡': 'bulb', '🎬': 'play', '🎓': 'cap',
    '🔤': 'letter', '🔠': 'letter', '🎨': 'sparkles', '🌍': 'globe', '🌎': 'globe',
    '☀️': 'sun', '🌙': 'moon', '❤️': 'heart', '☕': 'heart', '📄': 'book', '📑': 'book',
    '💼': 'books', '🏠': 'home', '🚪': 'home', '⏰': 'clock', '⌛': 'clock',
    '🛡️': 'check', '💬': 'speak', '🗨️': 'speak', '📢': 'speak', '🔔': 'bell',
    '🔴': 'mic', '👏': 'party', '👌': 'check', '🧽': 'trash', '🎚️': 'gear', '🎚': 'gear'
  };
  const EMO_RE = /[\u{1F000}-\u{1FAFF}\u{2300}-\u{23FF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}](?:\uFE0F|\u200D[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}])*/u;
  const EMO_ALL = /[\u{1F000}-\u{1FAFF}\u{2300}-\u{23FF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}](?:\uFE0F|\u200D[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}])*/gu;

  /**
   * Splits a string into plain text and icon tokens.
   * Returns null when there is nothing to convert (fast path).
   */
  const ICON_SIZES = { '📚': 18, '🎯': 18, '🧪': 18, '🗺️': 18, '🏆': 20 };
  const KEEP_GLYPH = /^[✓✗→←↑↓⇧⇩↵⌫⌘⋮✕↺↻]$/;
  function richParts(text) {
    if (typeof text !== 'string' || !EMO_RE.test(text)) return null;
    const out = [];
    let last = 0;
    text.replace(EMO_ALL, (m, idx) => {
      if (idx > last) out.push(text.slice(last, idx));
      const name = EMO[m] || EMO[m.replace(/\uFE0F/g, '')];
      if (name) out.push({ icon: name, size: ICON_SIZES[m] || 0 });
      else if (KEEP_GLYPH.test(m)) out.push(m);
      last = idx + m.length;
      return m;
    });
    if (last < text.length) out.push(text.slice(last));
    // trim a dangling space left behind by a dropped leading emoji
    return out;
  }

  /** Replaces an element's content with an optional icon plus text. */
  function setLabel(el, name, text, size, opts) {
    if (!el) return el;
    el.textContent = '';
    if (name) el.append(Icon(name, size, opts));
    if (text) el.append(document.createTextNode(' ' + text));
    return el;
  }

  LL.Icon = Icon;
  LL.richParts = richParts;
  /** Replaces an element's content with text whose emoji tokens become icons. */
  function setRich(el, text) {
    if (!el) return el;
    const parts = richParts(text);
    if (!parts) { el.textContent = text == null ? '' : text; return el; }
    el.textContent = '';
    parts.forEach((p) => {
      if (typeof p === 'string') el.append(document.createTextNode(p));
      else el.append(Icon(p.icon, p.size || 0));
    });
    return el;
  }
  LL.setRich = setRich;
  LL.setLabel = setLabel;
  LL.emojiIcon = function (ch) { return EMO[ch] ? Icon(EMO[ch]) : null; };
})(window, document);

/* LingoLab — reference tables: the 26 letters and the 44 English sounds */
(function () {
  'use strict';
  const D = window.LL.Data;

  /* Letter name in Persian letters, the sound(s) the letter makes (SAPI code of the clip file) and an example word. */
  D.alphabet = {
    a: { fa: 'اِی', sounds: [{ code: 'ae', ipa: 'æ', w: 'apple', emoji: '🍎', fa: 'سیب' }, { code: 'ey', ipa: 'eɪ', w: 'cake', emoji: '🍰', fa: 'کیک' }], tip: 'A دو تا صدای معروف داره: کوتاه (apple) و بلند (cake).' },
    b: { fa: 'بی', sounds: [{ code: 'b', ipa: 'b', w: 'ball', emoji: '⚽', fa: 'توپ' }] },
    c: { fa: 'سی', sounds: [{ code: 'k', ipa: 'k', w: 'cat', emoji: '🐱', fa: 'گربه' }, { code: 's', ipa: 's', w: 'city', emoji: '🏙️', fa: 'شهر' }], tip: 'C قبل از e, i, y صدای s می‌ده و بقیه‌ی جاها صدای k.' },
    d: { fa: 'دی', sounds: [{ code: 'd', ipa: 'd', w: 'dog', emoji: '🐶', fa: 'سگ' }] },
    e: { fa: 'ای', sounds: [{ code: 'eh', ipa: 'e', w: 'egg', emoji: '🥚', fa: 'تخم‌مرغ' }, { code: 'iy', ipa: 'iː', w: 'he', emoji: '👦', fa: 'او (مذکر)' }] },
    f: { fa: 'اِف', sounds: [{ code: 'f', ipa: 'f', w: 'fish', emoji: '🐟', fa: 'ماهی' }] },
    g: { fa: 'جی', sounds: [{ code: 'g', ipa: 'g', w: 'goat', emoji: '🐐', fa: 'بز' }, { code: 'jh', ipa: 'dʒ', w: 'giraffe', emoji: '🦒', fa: 'زرافه' }], tip: 'G مثل C می‌تونه دو صدا بده: g (goat) و j (giraffe).' },
    h: { fa: 'اِیچ', sounds: [{ code: 'h', ipa: 'h', w: 'hat', emoji: '🎩', fa: 'کلاه' }] },
    i: { fa: 'آی', sounds: [{ code: 'ih', ipa: 'ɪ', w: 'igloo', emoji: '🧊', fa: 'کلبه‌ی یخی' }, { code: 'ay', ipa: 'aɪ', w: 'ice cream', emoji: '🍦', fa: 'بستنی' }] },
    j: { fa: 'جِی', sounds: [{ code: 'jh', ipa: 'dʒ', w: 'juice', emoji: '🧃', fa: 'آبمیوه' }] },
    k: { fa: 'کِی', sounds: [{ code: 'k', ipa: 'k', w: 'kite', emoji: '🪁', fa: 'بادبادک' }] },
    l: { fa: 'اِل', sounds: [{ code: 'l', ipa: 'l', w: 'lion', emoji: '🦁', fa: 'شیر' }] },
    m: { fa: 'اِم', sounds: [{ code: 'm', ipa: 'm', w: 'moon', emoji: '🌙', fa: 'ماه' }] },
    n: { fa: 'اِن', sounds: [{ code: 'n', ipa: 'n', w: 'nose', emoji: '👃', fa: 'بینی' }] },
    o: { fa: 'اُو', sounds: [{ code: 'aa', ipa: 'ɒ', w: 'octopus', emoji: '🐙', fa: 'اختاپوس' }, { code: 'ow', ipa: 'oʊ', w: 'boat', emoji: '⛵', fa: 'قایق' }] },
    p: { fa: 'پی', sounds: [{ code: 'p', ipa: 'p', w: 'pizza', emoji: '🍕', fa: 'پیتزا' }] },
    q: { fa: 'کیو', sounds: [{ code: null, ipa: 'kw', w: 'queen', emoji: '👑', fa: 'ملکه' }], tip: 'Q تقریباً همیشه کنار u میاد و با هم صدای kw می‌دن.' },
    r: { fa: 'آر', sounds: [{ code: 'r', ipa: 'r', w: 'rain', emoji: '🌧️', fa: 'باران' }] },
    s: { fa: 'اِس', sounds: [{ code: 's', ipa: 's', w: 'sun', emoji: '☀️', fa: 'خورشید' }] },
    t: { fa: 'تی', sounds: [{ code: 't', ipa: 't', w: 'tiger', emoji: '🐯', fa: 'ببر' }] },
    u: { fa: 'یو', sounds: [{ code: 'uh', ipa: 'ʊ', w: 'umbrella', emoji: '☂️', fa: 'چتر' }, { code: 'uw', ipa: 'uː', w: 'ruler', emoji: '📏', fa: 'خط‌کش' }] },
    v: { fa: 'وی', sounds: [{ code: 'v', ipa: 'v', w: 'van', emoji: '🚐', fa: 'ون' }] },
    w: { fa: 'دابِلیو', sounds: [{ code: 'w', ipa: 'w', w: 'watermelon', emoji: '🍉', fa: 'هندوانه' }] },
    x: { fa: 'اِکس', sounds: [{ code: null, ipa: 'ks', w: 'box', emoji: '📦', fa: 'جعبه' }], tip: 'X معمولاً آخر کلمه میاد و صدای ks می‌ده.' },
    y: { fa: 'وای', sounds: [{ code: 'y', ipa: 'j', w: 'yogurt', emoji: '🥛', fa: 'ماست' }, { code: 'ay', ipa: 'aɪ', w: 'fly', emoji: '🪰', fa: 'مگس' }], tip: 'Y اول کلمه صدای y می‌ده و آخر کلمه معمولاً صدای آی.' },
    z: { fa: 'زِد', sounds: [{ code: 'z', ipa: 'z', w: 'zebra', emoji: '🦓', fa: 'گورخر' }] }
  };

  /* 44 sounds. code = clip file, ipa = dictionary symbol, spell = common spellings. */
  D.phonemes = [
    { code: 'ae', ipa: 'æ', kind: 'vowel', spell: 'a', w: 'cat', emoji: '🐱', fa: 'گربه', more: ['hat', 'map', 'apple', 'bag', 'happy'] },
    { code: 'eh', ipa: 'e', kind: 'vowel', spell: 'e', w: 'bed', emoji: '🛏️', fa: 'تخت', more: ['red', 'ten', 'egg', 'best', 'friend'] },
    { code: 'ih', ipa: 'ɪ', kind: 'vowel', spell: 'i', w: 'ship', emoji: '🚢', fa: 'کشتی', more: ['sit', 'big', 'fish', 'milk', 'city'] },
    { code: 'aa', ipa: 'ɒ', kind: 'vowel', spell: 'o', w: 'hot', emoji: '🔥', fa: 'داغ', more: ['dog', 'stop', 'box', 'shop', 'watch'] },
    { code: 'ah', ipa: 'ʌ', kind: 'vowel', spell: 'u', w: 'cup', emoji: '☕', fa: 'فنجان', more: ['bus', 'sun', 'mother', 'love', 'money'] },
    { code: 'ax', ipa: 'ə', kind: 'vowel', spell: 'a, e, o, u', w: 'banana', emoji: '🍌', fa: 'موز', more: ['about', 'sofa', 'pizza', 'the'] },
    { code: 'uh', ipa: 'ʊ', kind: 'vowel', spell: 'oo, u', w: 'book', emoji: '📖', fa: 'کتاب', more: ['good', 'put', 'foot', 'sugar', 'would'] },
    { code: 'iy', ipa: 'iː', kind: 'vowel', spell: 'ee, ea, e', w: 'see', emoji: '👁️', fa: 'دیدن', more: ['tree', 'meat', 'he', 'key', 'eat'] },
    { code: 'aa', ipa: 'ɑː', kind: 'vowel', spell: 'ar, a', w: 'car', emoji: '🚗', fa: 'ماشین', more: ['father', 'art', 'half', 'heart', 'park'] },
    { code: 'ao', ipa: 'ɔː', kind: 'vowel', spell: 'aw, or, al', w: 'saw', emoji: '🪚', fa: 'اره', more: ['law', 'ball', 'door', 'four', 'talk'] },
    { code: 'uw', ipa: 'uː', kind: 'vowel', spell: 'oo, ue, ew, o', w: 'moon', emoji: '🌙', fa: 'ماه', more: ['food', 'blue', 'new', 'two', 'shoe'] },
    { code: 'er', ipa: 'ɜː', kind: 'vowel', spell: 'ir, er, ur', w: 'bird', emoji: '🐦', fa: 'پرنده', more: ['girl', 'her', 'turn', 'word', 'work'] },
    { code: 'ey', ipa: 'eɪ', kind: 'diphthong', spell: 'ai, ay, a_e, ey', w: 'day', emoji: '☀️', fa: 'روز', more: ['rain', 'name', 'say', 'eight', 'they'] },
    { code: 'ay', ipa: 'aɪ', kind: 'diphthong', spell: 'i_e, y, igh', w: 'time', emoji: '⏰', fa: 'زمان', more: ['my', 'night', 'like', 'high', 'buy'] },
    { code: 'oy', ipa: 'ɔɪ', kind: 'diphthong', spell: 'oi, oy', w: 'boy', emoji: '👦', fa: 'پسر', more: ['coin', 'toy', 'oil', 'enjoy', 'noise'] },
    { code: 'aw', ipa: 'aʊ', kind: 'diphthong', spell: 'ow, ou', w: 'house', emoji: '🏠', fa: 'خانه', more: ['cow', 'now', 'out', 'about', 'down'] },
    { code: 'ow', ipa: 'oʊ', kind: 'diphthong', spell: 'oa, o_e, ow', w: 'boat', emoji: '⛵', fa: 'قایق', more: ['go', 'home', 'snow', 'know', 'open'] },
    { code: 'ihr', ipa: 'ɪə', kind: 'diphthong', spell: 'ear, ere, eer', w: 'ear', emoji: '👂', fa: 'گوش', more: ['here', 'near', 'idea', 'zero'] },
    { code: 'ehr', ipa: 'eə', kind: 'diphthong', spell: 'air, are, ear', w: 'hair', emoji: '💇', fa: 'مو', more: ['care', 'there', 'pear', 'where'] },
    { code: 'uhr', ipa: 'ʊə', kind: 'diphthong', spell: 'ure, our', w: 'tour', emoji: '🧳', fa: 'سفر', more: ['sure', 'pure', 'cure'] },
    { code: 'p', ipa: 'p', kind: 'consonant', spell: 'p, pp', w: 'pen', emoji: '🖊️', fa: 'خودکار', more: ['stop', 'happy', 'play', 'park'] },
    { code: 'b', ipa: 'b', kind: 'consonant', spell: 'b, bb', w: 'ball', emoji: '⚽', fa: 'توپ', more: ['baby', 'job', 'rubber', 'big'] },
    { code: 't', ipa: 't', kind: 'consonant', spell: 't, tt, ed', w: 'tea', emoji: '🍵', fa: 'چای', more: ['time', 'little', 'stopped', 'water'] },
    { code: 'd', ipa: 'd', kind: 'consonant', spell: 'd, dd, ed', w: 'dog', emoji: '🐶', fa: 'سگ', more: ['day', 'ladder', 'played', 'read'] },
    { code: 'k', ipa: 'k', kind: 'consonant', spell: 'k, c, ck, ch, q', w: 'key', emoji: '🔑', fa: 'کلید', more: ['cat', 'school', 'back', 'queen', 'music'] },
    { code: 'g', ipa: 'g', kind: 'consonant', spell: 'g, gg, gh', w: 'goat', emoji: '🐐', fa: 'بز', more: ['go', 'egg', 'ghost', 'big', 'garden'] },
    { code: 'ch', ipa: 'tʃ', kind: 'consonant', spell: 'ch, tch', w: 'chair', emoji: '💺', fa: 'صندلی', more: ['chess', 'watch', 'teacher', 'kitchen'] },
    { code: 'jh', ipa: 'dʒ', kind: 'consonant', spell: 'j, ge, gi, dge', w: 'juice', emoji: '🧃', fa: 'آبمیوه', more: ['jet', 'bridge', 'large', 'magic'] },
    { code: 'f', ipa: 'f', kind: 'consonant', spell: 'f, ff, ph, gh', w: 'fish', emoji: '🐟', fa: 'ماهی', more: ['phone', 'laugh', 'coffee', 'off'] },
    { code: 'v', ipa: 'v', kind: 'consonant', spell: 'v, f', w: 'van', emoji: '🚐', fa: 'ون', more: ['very', 'of', 'love', 'five', 'give'] },
    { code: 'th', ipa: 'θ', kind: 'consonant', spell: 'th', w: 'think', emoji: '🤔', fa: 'فکر کردن', more: ['three', 'mouth', 'bath', 'birthday'], tip: 'زبانت رو بین دندون‌ها بذار، ولی صدا نده — مثل «س» ولی نرم‌تر.' },
    { code: 'dh', ipa: 'ð', kind: 'consonant', spell: 'th', w: 'this', emoji: '👆', fa: 'این', more: ['mother', 'the', 'weather', 'breathe'], tip: 'همون جای زبان، ولی این بار با صدا — مثل «ز» ولی نرم‌تر.' },
    { code: 's', ipa: 's', kind: 'consonant', spell: 's, ss, c, ce', w: 'snake', emoji: '🐍', fa: 'مار', more: ['bus', 'city', 'dance', 'cinema'] },
    { code: 'z', ipa: 'z', kind: 'consonant', spell: 'z, s, se', w: 'zoo', emoji: '🦁', fa: 'باغ‌وحش', more: ['is', 'easy', 'dogs', 'cheese', 'zero'] },
    { code: 'sh', ipa: 'ʃ', kind: 'consonant', spell: 'sh, ti, ci, ssi', w: 'ship', emoji: '🚢', fa: 'کشتی', more: ['nation', 'special', 'sugar', 'mission'] },
    { code: 'zh', ipa: 'ʒ', kind: 'consonant', spell: 'si, s, ge', w: 'television', emoji: '📺', fa: 'تلویزیون', more: ['measure', 'usual', 'decision', 'garage'] },
    { code: 'h', ipa: 'h', kind: 'consonant', spell: 'h, wh', w: 'hat', emoji: '🎩', fa: 'کلاه', more: ['who', 'hello', 'house', 'behind'] },
    { code: 'm', ipa: 'm', kind: 'consonant', spell: 'm, mm', w: 'mouse', emoji: '🐭', fa: 'موش', more: ['summer', 'comb', 'come', 'swim'] },
    { code: 'n', ipa: 'n', kind: 'consonant', spell: 'n, nn, kn', w: 'nose', emoji: '👃', fa: 'بینی', more: ['dinner', 'know', 'sun', 'night'] },
    { code: 'ng', ipa: 'ŋ', kind: 'consonant', spell: 'ng, n', w: 'ring', emoji: '💍', fa: 'انگشتر', more: ['sing', 'long', 'think', 'bank'] },
    { code: 'l', ipa: 'l', kind: 'consonant', spell: 'l, ll', w: 'lion', emoji: '🦁', fa: 'شیر', more: ['ball', 'yellow', 'light', 'feel'] },
    { code: 'r', ipa: 'r', kind: 'consonant', spell: 'r, rr, wr', w: 'rain', emoji: '🌧️', fa: 'باران', more: ['red', 'sorry', 'write', 'wrong'] },
    { code: 'y', ipa: 'j', kind: 'consonant', spell: 'y, i', w: 'yes', emoji: '✅', fa: 'بله', more: ['you', 'young', 'onion', 'beautiful'] },
    { code: 'w', ipa: 'w', kind: 'consonant', spell: 'w, wh, u', w: 'window', emoji: '🪟', fa: 'پنجره', more: ['we', 'what', 'quick', 'language'] }
  ];
  D.phonemeBy = {};
  const dup = { 'ɑː': 'aa-long', 'iː': null };
  D.phonemes.forEach((p) => {
    const key = p.ipa === 'ɑː' ? 'aa-long' : p.code;
    D.phonemeBy[key] = Object.assign({ file: p.code }, p, { key });
  });
  // r-controlled vowels for the phonics lessons (ar, er, ir, or, ur)
  Object.assign(D.phonemeBy, {
    ar: { key: 'ar', code: 'ar', file: 'ar', ipa: 'ɑːr', spell: 'ar', w: 'car', emoji: '🚗', fa: 'ماشین', more: ['park', 'star', 'hard', 'garden'], kind: 'r' },
    er: { key: 'er', code: 'er', file: 'er2', ipa: 'ɜːr', spell: 'er', w: 'her', emoji: '👧', fa: 'او (مونث)', more: ['teacher', 'under', 'person', 'verb'], kind: 'r' },
    ir: { key: 'ir', code: 'ir', file: 'ir', ipa: 'ɜːr', spell: 'ir', w: 'bird', emoji: '🐦', fa: 'پرنده', more: ['girl', 'first', 'shirt', 'thirteen'], kind: 'r' },
    or: { key: 'or', code: 'or', file: 'or', ipa: 'ɔːr', spell: 'or', w: 'horse', emoji: '🐴', fa: 'اسب', more: ['sport', 'forty', 'morning', 'short'], kind: 'r' },
    ur: { key: 'ur', code: 'ur', file: 'ur', ipa: 'ɜːr', spell: 'ur', w: 'nurse', emoji: '👩‍⚕️', fa: 'پرستار', more: ['turn', 'hurt', 'purple', 'Thursday'], kind: 'r' }
  });
})();

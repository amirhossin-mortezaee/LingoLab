/* LingoLab — Stage: Alphabet & Keyboard (lessons al-01 … al-10) */
(function () {
  'use strict';
  const D = window.LL.Data;
  D.addLessons([

  /* ─────────────────────────── al-01 ─────────────────────────── */
  { id: 'al-01', unit: 'al-u1', steps: [
    { t: 'info', html: '<p>به اولین درس خوش اومدی! 🎉</p><p>زبان انگلیسی <b>۲۶ تا حرف</b> داره. هر حرف دو تا شکل داره:</p><div class="big">A a</div><p>حرف بزرگ (Capital) اول اسم‌ها و اول جمله‌ها میاد و حرف کوچک (small) توی بقیه‌ی کلمه‌ها.</p><p>اسم هر حرف با صدایی که توی کلمه‌ها می‌ده فرق داره. اسم حرف اول رو بشنو:</p><div class="ex"><span class="say" data-say="A">A</span> اسمش «اِی» است و <span class="say" data-say="apple">apple</span> (سیب) با صدای آ-اِ می‌شروع می‌شه.</div><div class="tip">برای حرف‌های جدول پایین، اسم حرف رو با دکمه‌ی 🔊 گوش کن و با صدای بلند تکرار کن.</div>' },
    { t: 'abc', letters: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'], skill: 'reading' },
    { t: 'vocab', title: 'کلمه‌های این درس', items: [
      { w: 'apple', fa: 'سیب', pr: 'A-pəl', prFa: 'اَپ‌ل', ipa: 'ˈæpl', emoji: '🍎', ex: 'An apple, please.', exFa: 'یک سیب، لطفاً.' },
      { w: 'ball', fa: 'توپ', pr: 'bol', prFa: 'بُل', ipa: 'bɔːl', emoji: '⚽' },
      { w: 'cat', fa: 'گربه', pr: 'kat', prFa: 'کَت', ipa: 'kæt', emoji: '🐱' },
      { w: 'dog', fa: 'سگ', pr: 'dog', prFa: 'دُگ', ipa: 'dɒg', emoji: '🐶' },
      { w: 'egg', fa: 'تخم‌مرغ', pr: 'eg', prFa: 'اِگ', ipa: 'eg', emoji: '🥚' },
      { w: 'fish', fa: 'ماهی', pr: 'fish', prFa: 'فیش', ipa: 'fɪʃ', emoji: '🐟' },
      { w: 'goat', fa: 'بز', pr: 'goht', prFa: 'گوت', ipa: 'goʊt', emoji: '🐐' },
      { w: 'hat', fa: 'کلاه', pr: 'hat', prFa: 'هَت', ipa: 'hæt', emoji: '🎩' }
    ] },
    { t: 'listen', letter: 'A', q: 'کدوم حرف رو شنیدی؟', opts: ['A', 'E', 'H', 'K'], a: 0, skill: 'listening' },
    { t: 'listen', letter: 'G', q: 'کدوم حرف رو شنیدی؟', opts: ['D', 'G', 'B', 'P'], a: 1, skill: 'listening' },
    { t: 'listen', letter: 'H', q: 'کدوم حرف رو شنیدی؟', opts: ['A', 'C', 'H', 'F'], a: 2, skill: 'listening' },
    { t: 'choice', show: 'Bb', q: 'اسم این حرف چیه؟', opts: ['بی', 'دی', 'پی', 'تی'], a: 0, why: 'B اسمش «بی» است؛ D «دی» است و P «پی».', skill: 'reading' },
    { t: 'choice', show: 'cat', q: 'این کلمه با کدوم حرف شروع می‌شه؟', opts: ['C', 'H', 'B', 'D'], a: 0, skill: 'reading' },
    { t: 'trace', targets: ['A', 'b', 'e', 'g'], skill: 'writing' },
    { t: 'speak', say: 'A B C D', show: 'A B C D', q: 'اسم حروف رو بعد از معلم تکرار کن', tip: 'به اسم هر حرف خوب گوش کن؛ اسم‌ها با هم شبیه‌اند: بی و دی و پی.', skill: 'speaking' },
    { t: 'speak', say: 'E F G H', show: 'E F G H', q: 'ادامه بده', skill: 'speaking' },
    { t: 'keytyping', text: 'abcdefg', label: 'حروف رو تایپ کن', skill: 'writing' },
    { t: 'choice', show: 'hat', q: 'کدوم کلمه «کلاه» است؟', opts: ['hat', 'cat', 'ball', 'egg'], a: 0, skill: 'reading' }
  ] },

  /* ─────────────────────────── al-02 ─────────────────────────── */
  { id: 'al-02', unit: 'al-u1', steps: [
    { t: 'info', html: '<p>۸ حرف بعدی: از I تا P.</p><div class="big">I i · J j · K k …</div><p>دقت کن که اسم بعضی حرف‌ها خیلی به هم شبیه است: <span class="say" data-say="G">G</span> (جی) و <span class="say" data-say="J">J</span> (جِی) فقط یک جا فرق دارن!</p>' },
    { t: 'abc', letters: ['I', 'J', 'K', 'L', 'M', 'N', 'O', 'P'], skill: 'reading' },
    { t: 'vocab', title: 'کلمه‌های این درس', items: [
      { w: 'juice', fa: 'آبمیوه', pr: 'JOOS', prFa: 'جوس', ipa: 'dʒuːs', emoji: '🧃' },
      { w: 'kite', fa: 'بادبادک', pr: 'kite', prFa: 'کایت', ipa: 'kaɪt', emoji: '🪁' },
      { w: 'lion', fa: 'شیر', pr: 'LY-ən', prFa: 'لای‌اُن', ipa: 'ˈlaɪən', emoji: '🦁' },
      { w: 'moon', fa: 'ماه', pr: 'moon', prFa: 'مون', ipa: 'muːn', emoji: '🌙' },
      { w: 'nose', fa: 'بینی', pr: 'nohz', prFa: 'نوز', ipa: 'noʊz', emoji: '👃' },
      { w: 'pizza', fa: 'پیتزا', pr: 'PEET-sə', prFa: 'پیت‌سا', ipa: 'ˈpiːtsə', emoji: '🍕' },
      { w: 'sun', fa: 'خورشید', pr: 'sən', prFa: 'سَن', ipa: 'sʌn', emoji: '☀️' },
      { w: 'tiger', fa: 'ببر', pr: 'TY-gər', prFa: 'تای‌گِر', ipa: 'ˈtaɪgər', emoji: '🐯' }
    ] },
    { t: 'listen', letter: 'I', q: 'کدوم حرف رو شنیدی؟', opts: ['I', 'Y', 'E', 'A'], a: 0, skill: 'listening' },
    { t: 'listen', letter: 'L', q: 'کدوم حرف رو شنیدی؟', opts: ['R', 'L', 'O', 'M'], a: 1, skill: 'listening' },
    { t: 'listen', letter: 'P', q: 'کدوم حرف رو شنیدی؟', opts: ['B', 'T', 'D', 'P'], a: 3, skill: 'listening' },
    { t: 'listenpair', pair: ['G', 'J'], a: 0, say: 'G', q: 'کدوم اسم حرف رو شنیدی؟', skill: 'listening' },
    { t: 'choice', show: 'moon', q: 'این کلمه یعنی…؟', opts: ['ماه', 'بینی', 'شیر', 'توپ'], a: 0, skill: 'reading' },
    { t: 'match', q: 'هر حرف رو به کلمه‌ای که با اون شروع می‌شه وصل کن', pairs: [['J', 'juice'], ['K', 'kite'], ['L', 'lion'], ['M', 'moon'], ['P', 'pizza']], skill: 'reading' },
    { t: 'trace', targets: ['I', 'j', 'k', 'p'], skill: 'writing' },
    { t: 'speak', say: 'I J K L', show: 'I J K L', q: 'اسم حروف رو تکرار کن', skill: 'speaking' },
    { t: 'speak', say: 'M N O P', show: 'M N O P', q: 'ادامه بده', skill: 'speaking' },
    { t: 'keytyping', text: 'ijklmnop', label: 'حروف تازه رو تایپ کن', skill: 'writing' },
    { t: 'choice', show: 'tiger', q: 'کدوم کلمه «ببر» است؟', opts: ['tiger', 'lion', 'kite', 'moon'], a: 0, skill: 'reading' }
  ] },

  /* ─────────────────────────── al-03 ─────────────────────────── */
  { id: 'al-03', unit: 'al-u1', steps: [
    { t: 'info', html: '<p>آخرین ۸ حرف: از Q تا Z. 🏁</p><p>خلاصه کن: <b>۲۶ حرف</b> داری! اسم همه رو می‌دونی، فقط باید تمرین کنی تا محکم بشن.</p><div class="ex"><span class="say" data-say="Q">Q</span> تقریباً همیشه با <span class="say" data-say="u">u</span> میاد: <span class="say" data-say="queen">queen</span> (ملکه).</div>' },
    { t: 'abc', letters: ['Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'], skill: 'reading' },
    { t: 'vocab', title: 'کلمه‌های این درس', items: [
      { w: 'queen', fa: 'ملکه', pr: 'KWEEN', prFa: 'کوین', ipa: 'kwiːn', emoji: '👑' },
      { w: 'rain', fa: 'باران', pr: 'rayn', prFa: 'رِین', ipa: 'reɪn', emoji: '🌧️' },
      { w: 'van', fa: 'ون', pr: 'van', prFa: 'وَن', ipa: 'væn', emoji: '🚐' },
      { w: 'watermelon', fa: 'هندوانه', pr: 'WOT-ər-mel-ən', prFa: 'واتِرمِلِن', ipa: 'ˈwɔːtərmelən', emoji: '🍉' },
      { w: 'box', fa: 'جعبه', pr: 'box', prFa: 'باکس', ipa: 'bɒks', emoji: '📦' },
      { w: 'yogurt', fa: 'ماست', pr: 'YO-gərt', prFa: 'یوگِرت', ipa: 'ˈjoʊgərt', emoji: '🥛' },
      { w: 'zebra', fa: 'گورخر', pr: 'ZEE-brə', prFa: 'زیبرا', ipa: 'ˈziːbrə', emoji: '🦓' },
      { w: 'umbrella', fa: 'چتر', pr: 'əm-BREL-ə', prFa: 'اَم‌بِرِلا', ipa: 'ʌmˈbrelə', emoji: '☂️' }
    ] },
    { t: 'listen', letter: 'Q', q: 'کدوم حرف رو شنیدی؟', opts: ['Q', 'K', 'W', 'U'], a: 0, skill: 'listening' },
    { t: 'listen', letter: 'W', q: 'کدوم حرف رو شنیدی؟ دقت کن، طولانیه!', opts: ['W', 'U', 'V', 'M'], a: 0, skill: 'listening' },
    { t: 'listen', letter: 'Z', q: 'کدوم حرف رو شنیدی؟', opts: ['Z', 'S', 'C', 'X'], a: 0, skill: 'listening' },
    { t: 'listenpair', pair: ['V', 'W'], a: 1, say: 'W', q: 'کدوم رو شنیدی؟', skill: 'listening' },
    { t: 'match', q: 'حرف‌ها رو به کلمه‌هاشون وصل کن', pairs: [['Q', 'queen'], ['R', 'rain'], ['V', 'van'], ['X', 'box'], ['Z', 'zebra']], skill: 'reading' },
    { t: 'sort', q: 'هر کلمه رو بردار و بذار روی حرف اولش', cats: ['T…', 'W…', 'Y…'], items: [{ x: 'tiger', c: 0 }, { x: 'ten', c: 0 }, { x: 'watermelon', c: 1 }, { x: 'wind', c: 1 }, { x: 'yogurt', c: 2 }, { x: 'yellow', c: 2 }], skill: 'reading' },
    { t: 'trace', targets: ['Q', 'x', 'y', 'z'], skill: 'writing' },
    { t: 'speak', say: 'Q R S T U', show: 'Q R S T U', q: 'اسم حروف رو تکرار کن', skill: 'speaking' },
    { t: 'speak', say: 'V W X Y Z', show: 'V W X Y Z', q: 'و آخری‌ها!', skill: 'speaking' },
    { t: 'keytyping', text: 'qrstuvwxyz', label: 'حروف آخر رو تایپ کن', skill: 'writing' },
    { t: 'choice', show: 'zebra', q: 'کدوم کلمه «گورخر» است؟', opts: ['zebra', 'van', 'box', 'queen'], a: 0, skill: 'reading' }
  ] },

  /* ─────────────────────────── al-04 ─────────────────────────── */
  { id: 'al-04', unit: 'al-u2', steps: [
    { t: 'info', html: '<p>حروف دو تا خانواده دارن:</p><ul><li><b>صدادارها (Vowels):</b> فقط ۵ تا — <span class="say" data-say="A">A</span>، <span class="say" data-say="E">E</span>، <span class="say" data-say="I">I</span>، <span class="say" data-say="O">O</span>، <span class="say" data-say="U">U</span> — و گاهی هم <span class="say" data-say="Y">Y</span>!</li><li><b>بی‌صدادارها (Consonants):</b> بقیه‌ی ۲۱ حرف.</li></ul><p>هر کلمه‌ی انگلیسی حداقل یک صدادار داره. صدادارها «قلب» کلمه‌اند.</p><div class="tip">کلمه‌ی VOWEL یعنی صدادار و CONSONANT یعنی بی‌صدادار.</div>' },
    { t: 'vocab', title: 'دو کلمه‌ی مهم', items: [
      { w: 'vowel', fa: 'حرف صدادار', pr: 'VOW-əl', prFa: 'واوِل', ipa: 'ˈvaʊəl', emoji: '🅰️' },
      { w: 'consonant', fa: 'حرف بی‌صدادار', pr: 'KON-sə-nənt', prFa: 'کان‌سِ‌نِنت', ipa: 'ˈkɒnsənənt', emoji: '🅱️' }
    ] },
    { t: 'sort', q: 'حرف‌ها رو به خانواده‌شون ببر', cats: ['صدادار (Vowel)', 'بی‌صدادار (Consonant)'], items: [{ x: 'a', c: 0 }, { x: 'e', c: 0 }, { x: 'i', c: 0 }, { x: 'o', c: 0 }, { x: 'u', c: 0 }, { x: 'b', c: 1 }, { x: 'k', c: 1 }, { x: 't', c: 1 }, { x: 'g', c: 1 }], skill: 'reading' },
    { t: 'choice', show: 'M', q: 'این حرف صداداره یا بی‌صدادار؟', opts: ['بی‌صدادار', 'صدادار', 'هر دو'], a: 0, why: 'صدادارها فقط A E I O U (و گاهی Y) هستند.', skill: 'reading' },
    { t: 'choice', show: 'U', q: 'این یکی چطور؟', opts: ['صدادار', 'بی‌صدادار', 'هر دو'], a: 0, skill: 'reading' },
    { t: 'listen', ph: 'ae', q: 'این صدای کدوم حرف است (توی کلمه‌ها)؟', opts: ['A', 'E', 'O', 'U'], a: 0, why: 'این صدای «آ-اِ» است؛ مثل apple و cat.', skill: 'listening' },
    { t: 'listen', ph: 'ih', q: 'این صدای کدوم حرف است؟', opts: ['I', 'E', 'A', 'O'], a: 0, why: 'مثل fish و big.', skill: 'listening' },
    { t: 'fill', q: 'با یک صدادار، کلمه رو کامل کن', text: 'c_t', a: ['a'], opts: ['a', 'e', 'i', 'o', 'u'], say: 'cat', skill: 'writing' },
    { t: 'match', q: 'حرف صدادار رو به کلمه‌ش وصل کن', pairs: [['A', 'apple'], ['E', 'egg'], ['I', 'igloo'], ['O', 'octopus'], ['U', 'umbrella']], skill: 'reading' },
    { t: 'speak', say: 'A E I O U', show: 'A E I O U', q: 'اسم صدادارها رو بلند بگو', skill: 'speaking' },
    { t: 'keytyping', text: 'aeiou', label: 'صدادارها رو تایپ کن', skill: 'writing' },
    { t: 'tf', text: 'درباره‌ی حرف‌های انگلیسی', items: [{ s: 'انگلیسی ۲۶ حرف دارد.', v: true, why: 'درست است: از A تا Z.' }, { s: 'پنج حرف صدادار دارد: A, E, I, O, U.', v: true }, { s: 'کلمه‌های انگلیسی می‌توانند بدون صدادار باشند.', v: false, why: 'تقریباً همه‌ی کلمه‌ها حداقل یک صدادار دارند.' }], skill: 'reading' }
  ] },

  /* ─────────────────────────── al-05 ─────────────────────────── */
  { id: 'al-05', unit: 'al-u2', steps: [
    { t: 'info', html: '<p>حالا اعداد و علامت‌ها:</p><p>توی انگلیسی اعداد با <b>حرف</b> هم نوشته می‌شن: <span class="say" data-say="one">one</span>، <span class="say" data-say="two">two</span>…</p><div class="tip">علامت‌های مهم برای ایمیل و اینترنت: @ (اَت)، . (دات)، _ (زیرخط).</div>' },
    { t: 'vocab', title: 'اعداد ۱ تا ۱۰', items: [
      { w: 'one', fa: 'یک', pr: 'wən', prFa: 'وَن', ipa: 'wʌn', emoji: '1️⃣' },
      { w: 'two', fa: 'دو', pr: 'too', prFa: 'تو', ipa: 'tuː', emoji: '2️⃣' },
      { w: 'three', fa: 'سه', pr: 'three', prFa: 'ثری', ipa: 'θriː', emoji: '3️⃣' },
      { w: 'four', fa: 'چهار', pr: 'for', prFa: 'فور', ipa: 'fɔːr', emoji: '4️⃣' },
      { w: 'five', fa: 'پنج', pr: 'fiv', prFa: 'فایو', ipa: 'faɪv', emoji: '5️⃣' },
      { w: 'six', fa: 'شش', pr: 'siks', prFa: 'سیکس', ipa: 'sɪks', emoji: '6️⃣' },
      { w: 'seven', fa: 'هفت', pr: 'SEV-ən', prFa: 'سِوِن', ipa: 'ˈsevən', emoji: '7️⃣' },
      { w: 'eight', fa: 'هشت', pr: 'ayt', prFa: 'اِیت', ipa: 'eɪt', emoji: '8️⃣' },
      { w: 'nine', fa: 'نه', pr: 'nyn', prFa: 'ناین', ipa: 'naɪn', emoji: '9️⃣' },
      { w: 'ten', fa: 'ده', pr: 'ten', prFa: 'تِن', ipa: 'ten', emoji: '🔟' }
    ] },
    { t: 'vocab', title: 'علامت‌های اینترنت', items: [
      { w: '@', fa: 'اَت — در ایمیل‌ها', pr: 'at', prFa: 'اَت', say: 'at', emoji: '📧', ex: 'ali@gmail.com', exFa: 'ایمیل علی' },
      { w: 'dot', fa: 'نقطه', pr: 'dot', prFa: 'دات', ipa: 'dɒt', emoji: '·', ex: 'gmail dot com', exFa: 'جیمیل دات کام' }
    ] },
    { t: 'listen', say: 'three', q: 'کدوم عدد رو شنیدی؟', opts: ['three', 'five', 'nine', 'two'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'eight', q: 'کدوم عدد رو شنیدی؟', opts: ['five', 'eight', 'four', 'one'], a: 1, skill: 'listening' },
    { t: 'listen', say: 'seven', q: 'کدوم عدد رو شنیدی؟', opts: ['seven', 'eleven', 'ten', 'six'], a: 0, skill: 'listening' },
    { t: 'choice', show: '6', q: 'به انگلیسی چی می‌شه؟', opts: ['six', 'sixteen', 'seven', 'sixty'], a: 0, skill: 'reading' },
    { t: 'match', q: 'عدد رو به اسمش وصل کن', pairs: [['1', 'one'], ['3', 'three'], ['5', 'five'], ['7', 'seven'], ['9', 'nine']], skill: 'reading' },
    { t: 'fill', q: 'جای خالی رو با عدد انگلیسی پر کن', text: 'I have ___ cats.', a: [['two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'one']], skill: 'writing' },
    { t: 'speak', say: 'one two three four five six seven eight nine ten', show: '1 2 3 4 5 6 7 8 9 10', q: 'اعداد رو با صدای بلند بشمار', skill: 'speaking' },
    { t: 'keytyping', text: '12345', label: 'اعداد رو با ردیف بالای کیبورد تایپ کن', skill: 'writing' },
    { t: 'type', q: 'با حروف انگلیسی بنویس: «۹»', a: ['nine'], skill: 'writing' }
  ] },

  /* ─────────────────────────── al-06 ─────────────────────────── */
  { id: 'al-06', unit: 'al-u2', steps: [
    { t: 'info', html: '<p>وقتی می‌خوای املای یک کلمه رو بگی یا بپرسی:</p><div class="ex"><span class="say" data-say="How do you spell your name?">How do you spell your name?</span> — املای اسمت رو چطور می‌گی؟</div><div class="ex"><span class="say" data-say="K A T E">K-A-T-E.</span></div><p>دو تا نکته:</p><ul><li>اسم افراد همیشه با <b>حرف بزرگ</b> شروع می‌شه: Amir، Sara.</li><li>برای املا دادن، حرف‌ها رو جدا و واضح می‌گن.</li></ul>' },
    { t: 'dialogue', title: 'در کلاس زبان', lines: [
      { who: 'Teacher', en: 'What is your name?', fa: 'اسمت چیه؟' },
      { who: 'Sara', en: 'My name is Sara.', fa: 'اسم من ساراست.' },
      { who: 'Teacher', en: 'How do you spell it?', fa: 'املایش رو بگو.' },
      { who: 'Sara', en: 'S A R A.', fa: 'س-ا-ر-ا.' },
      { who: 'Teacher', en: 'Great! Thank you, Sara.', fa: 'عالیه! ممنون، سارا.' }
    ], skill: 'listening' },
    { t: 'choice', show: 'How do you spell it?', q: 'این جمله یعنی…؟', opts: ['املایش رو چطور می‌گی؟', 'اسمت چیه؟', 'کجایی؟', 'چند سالته؟'], a: 0, skill: 'reading' },
    { t: 'dict', say: 'K A T E', q: 'املا رو گوش کن و کلمه رو بنویس', a: ['kate'], skill: 'writing' },
    { t: 'dict', say: 'S U N', q: 'یکی دیگه!', a: ['sun'], skill: 'writing' },
    { t: 'type', q: 'اسم «سارا» رو انگلیسی بنویس — یادت باشه اسم‌ها با حرف بزرگ شروع می‌شن', a: ['sara'], skill: 'writing' },
    { t: 'fill', q: 'جای خالی رو پر کن', text: 'My name ___ Amir.', a: ['is'], say: 'My name is Amir.', skill: 'writing' },
    { t: 'trace', targets: ['S', 'a', 'r'], skill: 'writing' },
    { t: 'speak', say: 'A M I R', show: 'A-M-I-R', q: 'املا رو بعد از معلم بگو', skill: 'speaking' },
    { t: 'speakq', q: 'What is your name?', qFa: 'اسمت چیه؟', model: 'My name is Sara.', modelFa: 'اسم من ساراست.', tip: 'بگو MY NAME IS … و بعد اسمت رو املا بده.', skill: 'speaking' },
    { t: 'dialogue', title: 'بازی نقش', role: 2, lines: [
      { who: 'Ali', en: 'Hi! What is your name?', fa: 'سلام! اسمت چیه؟' },
      { who: 'You', en: 'My name is …', fa: 'اسم من … است.' },
      { who: 'Ali', en: 'How do you spell it?', fa: 'املایش رو بگو.' },
      { who: 'You', en: '…', fa: '(حرف‌های اسمت رو جدا بگو)' }
    ], skill: 'speaking' },
    { t: 'keytyping', text: 'My name is Amir.', label: 'این جمله رو با حرف بزرگِ اول تایپ کن', skill: 'writing' }
  ] },

  /* ─────────────────────────── al-07 ─────────────────────────── */
  { id: 'al-07', unit: 'al-u3', steps: [
    { t: 'info', html: '<p>تایپ با ده انگشت از «ردیف پایه» شروع می‌شه — همون جایی که انگشت‌هات استراحت می‌کنن:</p><table><tr><th>دست چپ</th><th>دست راست</th></tr><tr><td>A S D F</td><td>J K L ;</td></tr></table><ul><li>انگشت‌های اشاره روی <b>F</b> و <b>J</b> می‌رن — این دو تا حرف یک برجستگی کوچک دارن که بدون نگاه پیداش می‌کنی.</li><li>شست‌ها روی <b>کلید فاصله (space)</b>.</li><li>مچ‌ها شناور، شونه‌ها ریلکس. 👌</li></ul><div class="tip">قانون طلایی: به کیبورد نگاه نکن! اول سخته، بعد از سه روز عادت می‌شه.</div>' },
    { t: 'keytyping', text: 'asdf jkl;', label: 'انگشت‌هات رو روی ردیف پایه بذار و تایپ کن', skill: 'writing' },
    { t: 'keytyping', text: 'sad dad fall ask lad', label: 'کلمه‌های ردیف پایه', skill: 'writing' },
    { t: 'vocab', title: 'کلمه‌های این درس', items: [
      { w: 'dad', fa: 'بابا', pr: 'dad', prFa: 'دَد', ipa: 'dæd', emoji: '👨' },
      { w: 'fall', fa: 'افتادن', pr: 'fol', prFa: 'فُل', ipa: 'fɔːl', emoji: '🍂' },
      { w: 'ask', fa: 'پرسیدن', pr: 'ask', prFa: 'اَسک', ipa: 'æsk', emoji: '❓' },
      { w: 'sad', fa: 'ناراحت', pr: 'sad', prFa: 'سَد', ipa: 'sæd', emoji: '😢' }
    ] },
    { t: 'choice', q: 'کدوم ردیف، ردیف پایه (home row) است؟', opts: ['A S D F J K L', 'Q W E R T Y', 'Z X C V B N M'], a: 0, skill: 'reading' },
    { t: 'listen', letter: 'F', q: 'کدوم حرف رو شنیدی؟', opts: ['F', 'J', 'S', 'D'], a: 0, skill: 'listening' },
    { t: 'listen', letter: 'K', q: 'کدوم حرف رو شنیدی؟', opts: ['K', 'A', 'L', 'S'], a: 0, skill: 'listening' },
    { t: 'speak', say: 'A S D F J K L', show: 'A S D F · J K L', q: 'اسم حروف ردیف پایه رو بلند بگو', skill: 'speaking' },
    { t: 'unscramble', words: ['a', 'sad', 'dad'], a: 'a sad dad', fa: 'یک بابای ناراحت', skill: 'reading' },
    { t: 'keytyping', text: 'a sad dad asks a lad', label: 'جمله با ردیف پایه', skill: 'writing' },
    { t: 'speakq', q: 'Where do your fingers rest?', qFa: 'انگشت‌هات کجا استراحت می‌کنن؟', model: 'My fingers rest on A S D F and J K L.', modelFa: 'انگشت‌های من روی A S D F و J K L هستند.', skill: 'speaking' },
    { t: 'tf', title: 'تایپ با ده انگشت', items: [{ s: 'انگشت‌های اشاره روی F و J قرار می‌گیرند.', v: true }, { s: 'برای تایپ سریع باید مدام به کیبورد نگاه کنی.', v: false, why: 'برعکس! حرفه‌ای‌ها بدون نگاه تایپ می‌کنند.' }], skill: 'reading' }
  ] },

  /* ─────────────────────────── al-08 ─────────────────────────── */
  { id: 'al-08', unit: 'al-u3', steps: [
    { t: 'info', html: '<p>ردیف بالا: <b>Q W E R T Y U I O P</b></p><p>برای رسیدن به این ردیف، انگشت‌ها از ردیف پایه بالا می‌رن و بعد سریع برمی‌گردن. اسم کیبورد انگلیسی از همین ردیف میاد: <b>QWERTY</b>.</p><div class="tip">بعد از هر ضربه، انگشت به ردیف پایه برمی‌گرده — مثل فنر.</div>' },
    { t: 'keytyping', text: 'qwertyuiop', label: 'ردیف بالا رو تایپ کن', skill: 'writing' },
    { t: 'vocab', title: 'کلمه‌های این درس', items: [
      { w: 'type', fa: 'تایپ کردن', pr: 'typ', prFa: 'تایپ', ipa: 'taɪp', emoji: '⌨️', ex: 'I can type fast.', exFa: 'می‌تونم سریع تایپ کنم.' },
      { w: 'write', fa: 'نوشتن', pr: 'ryt', prFa: 'رایت', ipa: 'raɪt', emoji: '✍️', ex: 'Write your name.', exFa: 'اسمت رو بنویس.' },
      { w: 'you', fa: 'تو', pr: 'yoo', prFa: 'یو', ipa: 'juː', emoji: '🫵' },
      { w: 'toy', fa: 'اسباب‌بازی', pr: 'toy', prFa: 'توی', ipa: 'tɔɪ', emoji: '🧸' },
      { w: 'power', fa: 'قدرت', pr: 'PAW-ər', prFa: 'پاوار', ipa: 'ˈpaʊər', emoji: '⚡' }
    ] },
    { t: 'keytyping', text: 'type your quote', label: 'همه‌ی حروفش در ردیف بالا و پایه است', skill: 'writing' },
    { t: 'listen', letter: 'Q', q: 'کدوم حرف رو شنیدی؟', opts: ['Q', 'P', 'W', 'O'], a: 0, skill: 'listening' },
    { t: 'listen', letter: 'Y', q: 'کدوم حرف رو شنیدی؟', opts: ['Y', 'I', 'U', 'T'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'W', q: 'حرف W در کدوم ردیف است؟', opts: ['ردیف بالا', 'ردیف پایه', 'ردیف پایین'], a: 0, skill: 'reading' },
    { t: 'speak', say: 'Q W E R T Y', show: 'Q W E R T Y', q: 'اسم حروف ردیف بالا رو بگو', skill: 'speaking' },
    { t: 'unscramble', words: ['you', 'are', 'my', 'toy'], a: 'you are my toy', fa: 'تو اسباب‌بازی منی', skill: 'reading' },
    { t: 'keytyping', text: 'you write it, i type it', label: 'جمله با ردیف بالا', skill: 'writing' },
    { t: 'speakq', q: 'Can you type fast?', qFa: 'می‌تونی سریع تایپ کنی؟', model: 'Yes, I can type fast.', modelFa: 'بله، می‌تونم سریع تایپ کنم.', tip: 'برای جواب مثبت با CAN شروع کن: Yes, I can …', skill: 'speaking' },
    { t: 'fill', q: 'جای خالی رو پر کن', text: 'I ___ my name.', a: ['write'], opts: ['write', 'type', 'power', 'toy'], say: 'I write my name.', skill: 'writing' }
  ] },

  /* ─────────────────────────── al-09 ─────────────────────────── */
  { id: 'al-09', unit: 'al-u3', steps: [
    { t: 'info', html: '<p>ردیف پایین: <b>Z X C V B N M</b></p><p>سخت‌ترین ردیفه چون انگشت‌ها باید پایین برن. انگشت اشاره‌ی چپ B و G رو می‌گیره، اشاره‌ی راست Y و H رو.</p><div class="tip">حالا هر سه ردیف رو بلدی: از بالا QWERTYUIOP، پایه ASDF JKL و پایین ZXCVBNM. 💪</div>' },
    { t: 'keytyping', text: 'zxcvbnm', label: 'ردیف پایین رو تایپ کن', skill: 'writing' },
    { t: 'vocab', title: 'کلمه‌های این درس', items: [
      { w: 'bank', fa: 'بانک', pr: 'bank', prFa: 'بَنک', ipa: 'bæŋk', emoji: '🏦' },
      { w: 'man', fa: 'مرد', pr: 'man', prFa: 'مَن', ipa: 'mæn', emoji: '👨' },
      { w: 'fan', fa: 'پنکه / هوادار', pr: 'fan', prFa: 'فَن', ipa: 'fæn', emoji: '🪭' },
      { w: 'cab', fa: 'تاکسی', pr: 'kab', prFa: 'کَب', ipa: 'kæb', emoji: '🚕' },
      { w: 'van', fa: 'ون', pr: 'van', prFa: 'وَن', ipa: 'væn', emoji: '🚐' }
    ] },
    { t: 'keytyping', text: 'bank man fans van', label: 'کلمه‌های ردیف پایین و پایه', skill: 'writing' },
    { t: 'listen', letter: 'B', q: 'کدوم حرف رو شنیدی؟', opts: ['B', 'D', 'P', 'V'], a: 0, skill: 'listening' },
    { t: 'listen', letter: 'V', q: 'کدوم حرف رو شنیدی؟', opts: ['V', 'B', 'W', 'M'], a: 0, skill: 'listening' },
    { t: 'listenpair', pair: ['B', 'V'], a: 0, say: 'B', q: 'کدوم رو شنیدی؟ (شبیه هم‌اند!)', skill: 'listening' },
    { t: 'match', q: 'حرف رو به کلمه‌ش وصل کن', pairs: [['Z', 'zebra'], ['V', 'van'], ['B', 'bank'], ['M', 'moon'], ['N', 'nose']], skill: 'reading' },
    { t: 'speak', say: 'Z X C V B N M', show: 'Z X C V B N M', q: 'اسم حروف ردیف پایین رو بگو', skill: 'speaking' },
    { t: 'unscramble', words: ['the', 'man', 'has', 'a', 'van'], a: 'the man has a van', fa: 'آن مرد یک ون دارد', skill: 'reading' },
    { t: 'keytyping', text: 'a man and a van', label: 'جمله با هر سه ردیف', skill: 'writing' },
    { t: 'choice', show: 'cab', q: 'کدوم کلمه «تاکسی» است؟', opts: ['cab', 'van', 'fan', 'man'], a: 0, skill: 'reading' }
  ] },

  /* ─────────────────────────── al-10 ─────────────────────────── */
  { id: 'al-10', unit: 'al-u3', steps: [
    { t: 'info', html: '<p>🎓 آخرین درس مرحله‌ی الفبا! چند تا قانون تایپ حرفه‌ای:</p><ul><li>اول جمله با حرف بزرگ: <span class="say" data-say="The cat is big.">The cat is big.</span></li><li>بعد از نقطه یک فاصله می‌ذاریم.</li><li>برای حرف بزرگ، کلید <b>Shift</b> رو با انگشت کوچک نگه دار و با انگشت دیگه تایپ کن.</li></ul>' },
    { t: 'keytyping', text: 'The cat is on the mat.', label: 'جمله با حرف بزرگ و نقطه', skill: 'writing' },
    { t: 'keytyping', text: 'My name is Sara.', label: 'یک جمله دیگر', skill: 'writing' },
    { t: 'unscramble', words: ['I', 'am', 'ten', 'years', 'old'], a: 'I am ten years old', fa: 'من ده سال دارم', skill: 'reading' },
    { t: 'dict', say: 'THE CAT IS BIG', q: 'جمله رو گوش کن و بنویس', a: ['the cat is big'], skill: 'listening' },
    { t: 'type', q: 'به انگلیسی بنویس: «تو اسباب‌بازی منی»', a: ['you are my toy', 'you are my toys'], skill: 'writing' },
    { t: 'speak', say: 'I am ten years old.', show: 'I am ten years old.', q: 'جمله رو بلند تکرار کن', skill: 'speaking' },
    { t: 'speakq', q: 'How old are you?', qFa: 'چند سالته؟', model: 'I am ten years old.', modelFa: 'من ده سال دارم.', tip: 'جواب با I AM شروع می‌شه. سن واقعی‌ات رو بگو!', skill: 'speaking' },
    { t: 'write', prompt: 'سه جمله کوتاه درباره‌ی خودت بنویس: اسمت، سنت، و یک چیزی که دوست داری.', minWords: 10, keywords: ['my', 'name', 'is', 'i', 'am', 'like'], model: 'My name is Ali. I am nine years old. I like football.', modelFa: 'اسم من علی است. من نه سال دارم. من فوتبال را دوست دارم.', skill: 'writing' },
    { t: 'inter', title: '🎓 مرحله‌ی الفبا تمام شد!', text: 'حالا همه‌ی حروف رو می‌شناسی، اسم‌ها رو املا می‌دی و با ده انگشت تایپ می‌کنی. مرحله‌ی بعد: یاد می‌گیری کلمه‌ها رو «صوتی» بخونی — فونیکس!', emoji: '🎓' }
  ] }
  ]);
})();

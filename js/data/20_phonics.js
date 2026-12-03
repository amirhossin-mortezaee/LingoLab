/* LingoLab — Stage: Phonics & Pronunciation (lessons ph-01 … ph-21) */
(function () {
  'use strict';
  const D = window.LL.Data;
  D.addLessons([

  /* ── ph-01 Short vowels ── */
  { id: 'ph-01', unit: 'ph-u1', steps: [
    { t: 'info', html: '<p>حالا یاد می‌گیری کلمه‌ها رو «صوتی» بخونی! 🗣️</p><p>پنج صدادار، وقتی توی کلمه‌های کوتاه می‌آیند، صدای <b>کوتاه</b> می‌دن:</p><table><tr><th>حرف</th><th>صدا</th><th>مثال</th></tr><tr><td>a</td><td>/æ/</td><td><span class="say" data-say="cat">c<b>a</b>t</span></td></tr><tr><td>e</td><td>/e/</td><td><span class="say" data-say="bed">b<b>e</b>d</span></td></tr><tr><td>i</td><td>/ɪ/</td><td><span class="say" data-say="ship">sh<b>i</b>p</span></td></tr><tr><td>o</td><td>/ɒ/</td><td><span class="say" data-say="hot">h<b>o</b>t</span></td></tr><tr><td>u</td><td>/ʌ/</td><td><span class="say" data-say="cup">c<b>u</b>p</span></td></tr></table><div class="tip">این صداها کوتاه و تند هستند — دهنت رو باز نکن!</div>' },
    { t: 'phon', phonemes: ['ae', 'eh', 'ih', 'aa', 'ah'], skill: 'listening' },
    { t: 'vocab', title: 'کلمه‌های این درس', items: [
      { w: 'cat', fa: 'گربه', pr: 'kat', prFa: 'کَت', ipa: 'kæt', emoji: '🐱' },
      { w: 'bed', fa: 'تخت', pr: 'bed', prFa: 'بِد', ipa: 'bed', emoji: '🛏️' },
      { w: 'ship', fa: 'کشتی', pr: 'ship', prFa: 'شیپ', ipa: 'ʃɪp', emoji: '🚢' },
      { w: 'hot', fa: 'داغ', pr: 'hot', prFa: 'هات', ipa: 'hɒt', emoji: '🔥' },
      { w: 'cup', fa: 'فنجان', pr: 'kəp', prFa: 'کَپ', ipa: 'kʌp', emoji: '☕' },
      { w: 'bus', fa: 'اتوبوس', pr: 'bəs', prFa: 'بَس', ipa: 'bʌs', emoji: '🚌' },
      { w: 'egg', fa: 'تخم‌مرغ', pr: 'eg', prFa: 'اِگ', ipa: 'eg', emoji: '🥚' },
      { w: 'box', fa: 'جعبه', pr: 'boks', prFa: 'باکس', ipa: 'bɒks', emoji: '📦' }
    ] },
    { t: 'listen', ph: 'ae', q: 'این صدای کدومه؟', opts: ['cat', 'bed', 'cup', 'ship'], a: 0, skill: 'listening' },
    { t: 'listen', ph: 'ah', q: 'این صدای کدومه؟', opts: ['cup', 'cat', 'hot', 'bed'], a: 0, skill: 'listening' },
    { t: 'listenpair', pair: ['ship', 'sheep'], a: 0, say: 'ship', q: 'کدوم رو شنیدی؟', skill: 'listening' },
    { t: 'sort', q: 'هر کلمه رو به صدای وسطش ببر', cats: ['/æ/ (a)', '/e/ (e)', '/ɪ/ (i)'], items: [{ x: 'cat', c: 0 }, { x: 'bag', c: 0 }, { x: 'bed', c: 1 }, { x: 'red', c: 1 }, { x: 'pig', c: 2 }, { x: 'big', c: 2 }], skill: 'reading' },
    { t: 'fill', q: 'صدادار گم‌شده رو پیدا کن', text: 'b_d', a: [['ed', 'ed']], opts: ['ed', 'ad', 'id', 'od'], say: 'bed', skill: 'writing' },
    { t: 'type', q: 'کلمه‌ای که با صدای /ɒ/ خونده می‌شه رو بنویس (یعنی «جعبه»)', show: 'box', a: ['box'], skill: 'writing' },
    { t: 'speak', say: 'cat bed ship hot cup', show: 'cat · bed · ship · hot · cup', q: 'کلمه‌ها رو بعد از معلم تکرار کن', keys: ['a', 'e', 'i', 'o', 'u'], tip: 'صداهای کوتاه رو تند بگو.', skill: 'speaking' },
    { t: 'choice', show: 'bus', q: 'صدای u در این کلمه کدومه؟', opts: ['/ʌ/ کوتاه', '/uː/ بلند', '/juː/'], a: 0, why: 'در کلمه‌های کوتاه مثل bus، صدای u کوتاه است: بَس.', skill: 'reading' }
  ] },

  /* ── ph-02 Blending ── */
  { id: 'ph-02', unit: 'ph-u1', steps: [
    { t: 'info', html: '<p><b>ترکیب (Blending)</b>: حرف‌ها رو به هم بچسبون تا کلمه ساخته بشه:</p><div class="big">c - a - t → cat</div><p>کلمه رو نگاه کن، صدای هر حرف رو بگو و بعد همه رو یک‌بار نرم بکش: «ک‌…اَ…ت → کَت».</p><div class="tip">اول آروم و جدا (c…a…t)، بعد سریع و یک‌تکه (cat). همین‌طور خواندن شروع می‌شه!</div>' },
    { t: 'vocab', title: 'کلمه‌های این درس', items: [
      { w: 'map', fa: 'نقشه', pr: 'map', prFa: 'مَپ', ipa: 'mæp', emoji: '🗺️' },
      { w: 'red', fa: 'قرمز', pr: 'red', prFa: 'رِد', ipa: 'red', emoji: '🔴' },
      { w: 'pig', fa: 'خوک', pr: 'pig', prFa: 'پیگ', ipa: 'pɪg', emoji: '🐷' },
      { w: 'sun', fa: 'خورشید', pr: 'sən', prFa: 'سَن', ipa: 'sʌn', emoji: '☀️' },
      { w: 'top', fa: 'بالا', pr: 'top', prFa: 'تاپ', ipa: 'tɒp', emoji: '🔝' },
      { w: 'net', fa: 'تور', pr: 'net', prFa: 'نِت', ipa: 'net', emoji: '🥅' },
      { w: 'hat', fa: 'کلاه', pr: 'hat', prFa: 'هَت', ipa: 'hæt', emoji: '🎩' },
      { w: 'big', fa: 'بزرگ', pr: 'big', prFa: 'بیگ', ipa: 'bɪg', emoji: '🐘' }
    ] },
    { t: 'listen', spell: 'cat', q: 'حرف‌های این کلمه رو یکی‌یکی گوش کن — کدوم کلمه است؟', opts: ['cat', 'cap', 'cot', 'cut'], a: 0, skill: 'listening' },
    { t: 'listen', spell: 'net', q: 'این یکی کدومه؟', opts: ['net', 'nut', 'not', 'nest'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'pig', q: 'چی شنیدی؟', opts: ['pig', 'big', 'bag', 'dig'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'm-a-p', q: 'این حرف‌ها چه کلمه‌ای می‌سازن؟', opts: ['map', 'mop', 'cap', 'cup'], a: 0, skill: 'reading' },
    { t: 'choice', show: 's-u-n', q: 'و این یکی؟', opts: ['sun', 'son', 'run', 'fun'], a: 0, skill: 'reading' },
    { t: 'sort', q: 'کلمه‌ها رو به صدای وسطشون ببر', cats: ['æ', 'e', 'ɪ', 'ɒ', 'ʌ'], items: [{ x: 'cat', c: 0 }, { x: 'map', c: 0 }, { x: 'red', c: 1 }, { x: 'net', c: 1 }, { x: 'pig', c: 2 }, { x: 'big', c: 2 }, { x: 'top', c: 3 }, { x: 'box', c: 3 }, { x: 'sun', c: 4 }, { x: 'cup', c: 4 }], skill: 'reading' },
    { t: 'fill', q: 'کلمه رو با صدادار کامل کن', text: 'h_t', a: [['at']], opts: ['at', 'ot', 'ut'], say: 'hat', skill: 'writing' },
    { t: 'speak', say: 'map, red, pig, sun', show: 'map · red · pig · sun', q: 'کلمه‌ها رو بلند بخون', skill: 'speaking' },
    { t: 'keytyping', text: 'cat map sun hat', label: 'کلمه‌ها رو تایپ کن', skill: 'writing' },
    { t: 'dict', say: 'A CAT AND A DOG', q: 'جمله رو گوش کن و بنویس', a: ['a cat and a dog'], skill: 'writing' }
  ] },

  /* ── ph-03 Word families ── */
  { id: 'ph-03', unit: 'ph-u1', steps: [
    { t: 'info', html: '<p>خیلی از کلمه‌ها «خانواده» دارن: انتهاشون یکسانه و فقط حرف اول عوض می‌شه:</p><table><tr><th>-at</th><th>-an</th><th>-op</th></tr><tr><td><span class="say" data-say="cat">cat</span></td><td><span class="say" data-say="man">man</span></td><td><span class="say" data-say="top">top</span></td></tr><tr><td><span class="say" data-say="hat">hat</span></td><td><span class="say" data-say="fan">fan</span></td><td><span class="say" data-say="hop">hop</span></td></tr><tr><td><span class="say" data-say="bat">bat</span></td><td><span class="say" data-say="can">can</span></td><td><span class="say" data-say="mop">mop</span></td></tr></table><div class="tip">وقتی یک خانواده رو یاد بگیری، ده‌ها کلمه رو یک‌جا یاد گرفتی!</div>' },
    { t: 'vocab', title: 'خانواده‌های کلمه', items: [
      { w: 'bat', fa: 'چوب بیسبال / خفاش', pr: 'bat', prFa: 'بَت', ipa: 'bæt', emoji: '🏏' },
      { w: 'fan', fa: 'پنکه / هوادار', pr: 'fan', prFa: 'فَن', ipa: 'fæn', emoji: '🪭' },
      { w: 'can', fa: 'قوطی / می‌توانم', pr: 'kan', prFa: 'کَن', ipa: 'kæn', emoji: '🥫' },
      { w: 'pan', fa: 'ماهیتابه', pr: 'pan', prFa: 'پَن', ipa: 'pæn', emoji: '🍳' },
      { w: 'hop', fa: 'جست‌وخیز', pr: 'hop', prFa: 'هاپ', ipa: 'hɒp', emoji: '🐇' },
      { w: 'mop', fa: 'گردگیر', pr: 'mop', prFa: 'ماپ', ipa: 'mɒp', emoji: '🧹' }
    ] },
    { t: 'choice', show: 'cat', q: 'کدوم کلمه با cat «قافیه» داره (آخرش یکسانه)؟', opts: ['hat', 'dog', 'bed', 'sun'], a: 0, skill: 'reading' },
    { t: 'choice', show: 'fan', q: 'کدوم با fan قافیه داره؟', opts: ['pan', 'pen', 'pin', 'pun'], a: 0, skill: 'reading' },
    { t: 'listen', say: 'top', q: 'چی شنیدی؟', opts: ['top', 'tap', 'tip', 'tape'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'can', q: 'چی شنیدی؟', opts: ['can', 'cat', 'cap', 'cab'], a: 0, skill: 'listening' },
    { t: 'sort', q: 'کلمه‌ها رو به خانواده‌شون ببر', cats: ['-at', '-an', '-op'], items: [{ x: 'cat', c: 0 }, { x: 'hat', c: 0 }, { x: 'bat', c: 0 }, { x: 'man', c: 1 }, { x: 'fan', c: 1 }, { x: 'pan', c: 1 }, { x: 'top', c: 2 }, { x: 'hop', c: 2 }, { x: 'mop', c: 2 }], skill: 'reading' },
    { t: 'fill', q: 'با خانواده‌ی -an کامل کن', text: 'A f___ cools the air.', a: ['an'], say: 'A fan cools the air.', skill: 'writing' },
    { t: 'type', q: 'بنویس: «چوب بیسبال» با خانواده‌ی -at', show: 'bat', a: ['bat'], skill: 'writing' },
    { t: 'speak', say: 'cat, hat, bat, man, can, pan', show: 'cat · hat · bat · man · can · pan', q: 'خانواده‌ها رو بلند بخون — فقط حرف اول عوض می‌شه!', skill: 'speaking' },
    { t: 'unscramble', words: ['the', 'cat', 'has', 'a', 'hat'], a: 'the cat has a hat', fa: 'گربه یک کلاه دارد', skill: 'reading' },
    { t: 'dict', say: 'THE CAT IS ON THE MAT', q: 'گوش کن و بنویس (kلمه‌ی mat یعنی زیرانداز)', a: ['the cat is on the mat'], skill: 'writing' }
  ] },

  /* ── ph-04 Schwa ── */
  { id: 'ph-04', unit: 'ph-u1', steps: [
    { t: 'info', html: '<p>رایج‌ترین صدای انگلیسی، صدای <b>خنثی</b> است: <b>/ə/</b> (schwa) — مثل «اِ» خیلی کوتاه و بی‌حال!</p><div class="ex"><span class="say" data-say="banana">b<b>a</b>n<b>a</b>n<b>a</b></span> → ب‌ن‌ن‌ا: فقط یک صدای اصلی داره، بقیه /ə/ هستن.</div><div class="ex"><span class="say" data-say="sofa">sof<b>a</b></span> · <span class="say" data-say="about"><b>a</b>bout</span> · <span class="say" data-say="the">th<b>e</b></span></div><div class="tip">هیچ حرفی مخصوص /ə/ نیست — هر صداداری می‌تونه صدای خنثی بده!</div>' },
    { t: 'phon', phonemes: ['ax'], skill: 'listening' },
    { t: 'vocab', title: 'کلمه‌های این درس', items: [
      { w: 'banana', fa: 'موز', pr: 'bə-NA-nə', prFa: 'ب‌نِن‌ا', ipa: 'bəˈnɑːnə', emoji: '🍌' },
      { w: 'sofa', fa: 'مبل', pr: 'SO-fə', prFa: 'سوفا', ipa: 'ˈsoʊfə', emoji: '🛋️' },
      { w: 'about', fa: 'درباره', pr: 'ə-BOWT', prFa: 'اَباوت', ipa: 'əˈbaʊt', emoji: '💭' },
      { w: 'pizza', fa: 'پیتزا', pr: 'PEET-sə', prFa: 'پیت‌سا', ipa: 'ˈpiːtsə', emoji: '🍕' },
      { w: 'the', fa: 'حرف تعریف the', pr: 'thə', prFa: 'دِ', ipa: 'ðə', emoji: '❓' }
    ] },
    { t: 'listen', ph: 'ax', q: 'این صدای خنثی رو شنیدی؟ یادت بمونه — همه‌جا هست!', opts: ['the', 'cat', 'cup', 'key'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'sofa', q: 'صدای آخرِ کلمه چیه؟', opts: ['ə (خنثی)', 'a (اَ)', 'ei (اِی)'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'about', q: 'صدای اولِ «about» کدومه؟', opts: ['/ə/ خنثی', '/æ/ مثل cat', '/eɪ/ مثل day'], a: 0, skill: 'reading' },
    { t: 'choice', show: 'banana', q: 'چند تا صدای خنثی /ə/ در banana هست؟', opts: ['۳ تا', '۱ تا', '۰'], a: 0, why: 'هر سه صدادارش /ə/ می‌شنون: ب‌نِن‌ا!', skill: 'reading' },
    { t: 'sort', q: 'کدوم کلمه صدای خنثی داره؟', cats: ['صدای /ə/ دارد', 'ندارد'], items: [{ x: 'sofa', c: 0 }, { x: 'about', c: 0 }, { x: 'banana', c: 0 }, { x: 'pizza', c: 0 }, { x: 'cat', c: 1 }, { x: 'sun', c: 1 }], skill: 'reading' },
    { t: 'speak', say: 'banana, sofa, about, pizza', show: 'banana · sofa · about · pizza', q: 'کلمه‌ها رو تکرار کن — صداهای خنثی رو کوتاه و بی‌حال بگو', skill: 'speaking' },
    { t: 'fill', q: 'کلمه رو کامل کن', text: 'pizz__', a: [['a']], opts: ['a', 'o', 'e'], say: 'pizza', skill: 'writing' },
    { t: 'dict', say: 'I WANT A BANANA', q: 'گوش کن و بنویس', a: ['i want a banana'], skill: 'writing' }
  ] },

  /* ── ph-05 Consonants 1 ── */
  { id: 'ph-05', unit: 'ph-u2', steps: [
    { t: 'info', html: '<p>شش صدای «انفجاری»: <b>p b t d k g</b></p><ul><li><b>p / b:</b> لب‌ها رو ببند و باز کن. p بدون صدا، b با صدا.</li><li><b>t / d:</b> نوک زبان پشت دندون‌های بالا. t بی‌صدا، d با صدا.</li><li><b>k / g:</b> ته دهن. k بی‌صدا، g با صدا.</li></ul><div class="tip">جفت‌های p/b و t/d و k/g فقط در «صدادار بودن» فرق دارند.</div>' },
    { t: 'phon', phonemes: ['p', 'b', 't', 'd', 'k', 'g'], skill: 'listening' },
    { t: 'vocab', title: 'کلمه‌های این درس', items: [
      { w: 'pen', fa: 'خودکار', pr: 'pen', prFa: 'پِن', ipa: 'pen', emoji: '🖊️' },
      { w: 'gap', fa: 'شکاف', pr: 'gap', prFa: 'گَپ', ipa: 'gæp', emoji: '🕳️' },
      { w: 'bag', fa: 'کیف', pr: 'bag', prFa: 'بَگ', ipa: 'bæg', emoji: '🎒' },
      { w: 'dog', fa: 'سگ', pr: 'dog', prFa: 'دُگ', ipa: 'dɒg', emoji: '🐶' },
      { w: 'key', fa: 'کلید', pr: 'kee', prFa: 'کی', ipa: 'kiː', emoji: '🔑' },
      { w: 'game', fa: 'بازی', pr: 'gaym', prFa: 'گِیم', ipa: 'geɪm', emoji: '🎮' }
    ] },
    { t: 'listenpair', pair: ['pen', 'ben'], a: 0, say: 'pen', q: 'کدوم رو شنیدی؟', skill: 'listening' },
    { t: 'listenpair', pair: ['tie', 'die'], a: 1, say: 'die', q: 'و این یکی؟', skill: 'listening' },
    { t: 'listenpair', pair: ['cap', 'gap'], a: 0, say: 'cap', q: 'حالا با k و g', skill: 'listening' },
    { t: 'listen', ph: 'b', q: 'این صدای کدومه؟', opts: ['b', 'p', 'd', 'g'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'dog', q: 'صدای اولش کدومه؟', opts: ['/d/ صدادار', '/t/ بی‌صدا', '/g/'], a: 0, skill: 'reading' },
    { t: 'sort', q: 'کلمه‌ها رو به صدای اولشون ببر', cats: ['/p/', '/b/', '/t/', '/d/'], items: [{ x: 'pen', c: 0 }, { x: 'pig', c: 0 }, { x: 'bag', c: 1 }, { x: 'bed', c: 1 }, { x: 'top', c: 2 }, { x: 'ten', c: 2 }, { x: 'dog', c: 3 }, { x: 'day', c: 3 }], skill: 'reading' },
    { t: 'fill', q: 'کلمه رو کامل کن', text: 'b_g', a: [['ag', 'ig', 'ug', 'ed']], opts: ['ag', 'ed', 'id'], say: 'bag', skill: 'writing' },
    { t: 'speak', say: 'pen, bed, top, dog, cat, gap', show: 'pen · bed · top · dog · cat · gap', q: 'کلمه‌ها رو تکرار کن — صداهای اول رو قوی بگو', skill: 'speaking' },
    { t: 'dict', say: 'A DOG AND A CAT', q: 'گوش کن و بنویس', a: ['a dog and a cat'], skill: 'writing' }
  ] },

  /* ── ph-06 Consonants 2 ── */
  { id: 'ph-06', unit: 'ph-u2', steps: [
    { t: 'info', html: '<p>هشت صدای مهم دیگه:</p><ul><li><b>f / v:</b> لب بالا روی دندون پایین. f بی‌صدا، v با صدا.</li><li><b>s / z:</b> مثل مار! s بی‌صدا، z با صدا.</li><li><b>m:</b> لب‌ها بسته، صدا از بینی. <b>n:</b> نوک زبان، صدا از بینی.</li><li><b>l:</b> نوک زبان بالا. <b>r:</b> زبان جمع می‌شه و نمی‌چرخه!</li></ul><div class="tip">R انگلیسی مثل r فارسی نیست — زبان رو به سقف دهن نزدیک کن ولی نچسبون.</div>' },
    { t: 'phon', phonemes: ['f', 'v', 's', 'z', 'm', 'n', 'l', 'r'], skill: 'listening' },
    { t: 'vocab', title: 'کلمه‌های این درس', items: [
      { w: 'fan', fa: 'پنکه', pr: 'fan', prFa: 'فَن', ipa: 'fæn', emoji: '🪭' },
      { w: 'van', fa: 'ون', pr: 'van', prFa: 'وَن', ipa: 'væn', emoji: '🚐' },
      { w: 'zoo', fa: 'باغ‌وحش', pr: 'zoo', prFa: 'زو', ipa: 'zuː', emoji: '🦁' },
      { w: 'moon', fa: 'ماه', pr: 'moon', prFa: 'مون', ipa: 'muːn', emoji: '🌙' },
      { w: 'nose', fa: 'بینی', pr: 'nohz', prFa: 'نوز', ipa: 'noʊz', emoji: '👃' },
      { w: 'lion', fa: 'شیر', pr: 'LY-ən', prFa: 'لای‌اُن', ipa: 'ˈlaɪən', emoji: '🦁' },
      { w: 'rain', fa: 'باران', pr: 'rayn', prFa: 'رِین', ipa: 'reɪn', emoji: '🌧️' },
      { w: 'leaf', fa: 'برگ', pr: 'leaf', prFa: 'لیف', ipa: 'liːf', emoji: '🍃' }
    ] },
    { t: 'listenpair', pair: ['fan', 'van'], a: 1, say: 'van', q: 'کدوم رو شنیدی؟', skill: 'listening' },
    { t: 'listenpair', pair: ['sip', 'zip'], a: 0, say: 'sip', q: 'با s و z', skill: 'listening' },
    { t: 'listenpair', pair: ['light', 'right'], a: 1, say: 'right', q: 'با l و r', skill: 'listening' },
    { t: 'listen', ph: 'z', q: 'صدای کدومه؟', opts: ['z', 's', 'f', 'v'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'lion', q: 'صدای اولش؟', opts: ['/l/', '/r/', '/n/'], a: 0, skill: 'reading' },
    { t: 'sort', q: 'به صدای اول ببر', cats: ['/f/', '/v/', '/s/', '/z/'], items: [{ x: 'fan', c: 0 }, { x: 'fish', c: 0 }, { x: 'van', c: 1 }, { x: 'vest', c: 1 }, { x: 'sun', c: 2 }, { x: 'six', c: 2 }, { x: 'zoo', c: 3 }, { x: 'zebra', c: 3 }], skill: 'reading' },
    { t: 'fill', q: 'کلمه رو کامل کن', text: 'm__n', a: [['oo']], opts: ['oo', 'ee', 'ai'], say: 'moon', skill: 'writing' },
    { t: 'speak', say: 'fan, van, sun, zoo, moon, rain', show: 'fan · van · sun · zoo · moon · rain', q: 'تکرار کن — مخصوصاً f/v و l/r رو دقت کن', tip: 'v رو با صدا و لرزش بگو؛ r رو بدون چرخش زبان.', skill: 'speaking' },
    { t: 'dict', say: 'THE MOON IS UP', q: 'گوش کن و بنویس', a: ['the moon is up'], skill: 'writing' }
  ] },

  /* ── ph-07 Digraphs 1 ── */
  { id: 'ph-07', unit: 'ph-u2', steps: [
    { t: 'info', html: '<p><b>Digraph</b> یعنی دو حرف، یک صدا:</p><table><tr><th>ch</th><th>sh</th><th>th</th><th>ng</th></tr><tr><td><span class="say" data-say="chair">chair</span> /tʃ/</td><td><span class="say" data-say="ship">ship</span> /ʃ/</td><td><span class="say" data-say="think">think</span> /θ/</td><td><span class="say" data-say="ring">ring</span> /ŋ/</td></tr></table><p>دو تا th داریم: بی‌صدا (<span class="say" data-say="three">three</span>) و صدادار (<span class="say" data-say="this">this</span>). هر دو با زبان بین دندون‌ها!</p><div class="tip">ng هیچ‌وقت اول کلمه نمیاد.</div>' },
    { t: 'phon', phonemes: ['ch', 'sh', 'th', 'dh', 'ng'], skill: 'listening' },
    { t: 'vocab', title: 'کلمه‌های این درس', items: [
      { w: 'chair', fa: 'صندلی', pr: 'chayr', prFa: 'چِیر', ipa: 'tʃeər', emoji: '💺' },
      { w: 'ship', fa: 'کشتی', pr: 'ship', prFa: 'شیپ', ipa: 'ʃɪp', emoji: '🚢' },
      { w: 'think', fa: 'فکر کردن', pr: 'think', prFa: 'ثینک', ipa: 'θɪŋk', emoji: '🤔' },
      { w: 'this', fa: 'این', pr: 'this', prFa: 'ذیس', ipa: 'ðɪs', emoji: '👆' },
      { w: 'ring', fa: 'انگشتر', pr: 'ring', prFa: 'رینگ', ipa: 'rɪŋ', emoji: '💍' },
      { w: 'three', fa: 'سه', pr: 'three', prFa: 'ثری', ipa: 'θriː', emoji: '3️⃣' }
    ] },
    { t: 'listenpair', pair: ['ship', 'chip'], a: 1, say: 'chip', q: 'کدوم رو شنیدی؟', skill: 'listening' },
    { t: 'listenpair', pair: ['thin', 'this'], a: 0, say: 'thin', q: 'دو تا th: بی‌صدا یا صدادار؟', skill: 'listening' },
    { t: 'listen', ph: 'ng', q: 'این صدای پایان کلمه کدومه؟', opts: ['ring', 'red', 'rain', 'run'], a: 0, skill: 'listening' },
    { t: 'sort', q: 'به صدای درست ببر', cats: ['ch', 'sh', 'th', 'ng'], items: [{ x: 'chair', c: 0 }, { x: 'watch', c: 0 }, { x: 'ship', c: 1 }, { x: 'wish', c: 1 }, { x: 'think', c: 2 }, { x: 'three', c: 2 }, { x: 'ring', c: 3 }, { x: 'sing', c: 3 }], skill: 'reading' },
    { t: 'choice', show: 'mother', q: 'صدای th در این کلمه چطوره؟', opts: ['صدادار /ð/', 'بی‌صدا /θ/', '/t/ معمولی'], a: 0, why: 'در mother و this و the صدادار است؛ در think و three بی‌صدا.', skill: 'reading' },
    { t: 'fill', q: 'کلمه رو کامل کن', text: 'sh__', a: [['ip', 'op']], opts: ['ip', 'op', 'ap'], say: 'ship', skill: 'writing' },
    { t: 'speak', say: 'chair, ship, think, this, ring', show: 'chair · ship · think · this · ring', q: 'تکرار کن — زبان بین دندون‌ها برای th!', skill: 'speaking' },
    { t: 'unscramble', words: ['I', 'think', 'this', 'is', 'good'], a: 'I think this is good', fa: 'فکر می‌کنم این خوب است', skill: 'reading' },
    { t: 'dict', say: 'THIS IS MY CHAIR', q: 'گوش کن و بنویس', a: ['this is my chair'], skill: 'writing' }
  ] },

  /* ── ph-08 Digraphs 2 ── */
  { id: 'ph-08', unit: 'ph-u2', steps: [
    { t: 'info', html: '<p>چهار digraph دیگه:</p><ul><li><b>ph</b> = صدای f: <span class="say" data-say="phone">phone</span> 📞</li><li><b>wh</b> = صدای w: <span class="say" data-say="white">white</span> ⚪</li><li><b>ck</b> = صدای k: <span class="say" data-say="duck">duck</span> 🦆</li><li><b>qu</b> = صدای kw: <span class="say" data-say="queen">queen</span> 👑</li></ul>' },
    { t: 'vocab', title: 'کلمه‌های این درس', items: [
      { w: 'phone', fa: 'تلفن', pr: 'fohn', prFa: 'فون', ipa: 'foʊn', emoji: '📱' },
      { w: 'white', fa: 'سفید', pr: 'wyt', prFa: 'وایت', ipa: 'waɪt', emoji: '⚪' },
      { w: 'duck', fa: 'اردک', pr: 'dək', prFa: 'دَک', ipa: 'dʌk', emoji: '🦆' },
      { w: 'queen', fa: 'ملکه', pr: 'kween', prFa: 'کوین', ipa: 'kwiːn', emoji: '👑' },
      { w: 'photo', fa: 'عکس', pr: 'FOH-toh', prFa: 'فوتو', ipa: 'ˈfoʊtoʊ', emoji: '📷' },
      { w: 'quick', fa: 'سریع', pr: 'kwik', prFa: 'کوییک', ipa: 'kwɪk', emoji: '⚡' }
    ] },
    { t: 'choice', show: 'phone', q: 'ph چه صدایی می‌ده؟', opts: ['/f/', '/p/', '/h/'], a: 0, skill: 'reading' },
    { t: 'choice', show: 'duck', q: 'ck چه صدایی می‌ده؟', opts: ['/k/', '/ch/', '/c/ و /k/ جدا'], a: 0, skill: 'reading' },
    { t: 'listen', say: 'queen', q: 'چی شنیدی؟', opts: ['queen', 'green', 'clean', 'screen'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'white', q: 'چی شنیدی؟', opts: ['white', 'wide', 'wait', 'what'], a: 0, skill: 'listening' },
    { t: 'sort', q: 'به digraph درست ببر', cats: ['ph', 'wh', 'ck', 'qu'], items: [{ x: 'phone', c: 0 }, { x: 'photo', c: 0 }, { x: 'white', c: 1 }, { x: 'whale', c: 1 }, { x: 'duck', c: 2 }, { x: 'sock', c: 2 }, { x: 'queen', c: 3 }, { x: 'quick', c: 3 }], skill: 'reading' },
    { t: 'fill', q: 'کلمه رو کامل کن', text: 'ph__ne', a: [['o']], opts: ['o', 'a', 'e'], say: 'phone', skill: 'writing' },
    { t: 'speak', say: 'phone, white, duck, queen', show: 'phone · white · duck · queen', q: 'تکرار کن', skill: 'speaking' },
    { t: 'type', q: 'بنویس: «ملکه»', show: 'queen', a: ['queen'], skill: 'writing' },
    { t: 'dict', say: 'THE DUCK IS QUICK', q: 'گوش کن و بنویس', a: ['the duck is quick'], skill: 'writing' }
  ] },

  /* ── ph-09 Blends ── */
  { id: 'ph-09', unit: 'ph-u2', steps: [
    { t: 'info', html: '<p><b>Blend (بلند)</b> یعنی دو سه صدای بی‌صدادار که به هم می‌چسبن ولی هرکدوم صداش رو نگه می‌دارن:</p><div class="ex">s + t = <span class="say" data-say="stop">st</span>op · b + l = <span class="say" data-say="blue">bl</span>ue · f + r = <span class="say" data-say="friend">fr</span>iend · t + r = <span class="say" data-say="tree">tr</span>ee</div><div class="tip">برخلاف digraph، اینجا دو تا صدای جدا می‌شنوی: «س‌…ت».</div>' },
    { t: 'vocab', title: 'کلمه‌های این درس', items: [
      { w: 'stop', fa: 'توقف', pr: 'stop', prFa: 'استاپ', ipa: 'stɒp', emoji: '🛑' },
      { w: 'star', fa: 'ستاره', pr: 'star', prFa: 'استار', ipa: 'stɑːr', emoji: '⭐' },
      { w: 'blue', fa: 'آبی', pr: 'bloo', prFa: 'بلو', ipa: 'bluː', emoji: '🔵' },
      { w: 'fly', fa: 'پرواز', pr: 'fly', prFa: 'فلای', ipa: 'flaɪ', emoji: '✈️' },
      { w: 'tree', fa: 'درخت', pr: 'tree', prFa: 'تری', ipa: 'triː', emoji: '🌳' },
      { w: 'friend', fa: 'دوست', pr: 'frend', prFa: 'فرند', ipa: 'frend', emoji: '🤝' }
    ] },
    { t: 'listen', say: 'stop', q: 'چی شنیدی؟', opts: ['stop', 'top', 'shop', 'stove'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'tree', q: 'چی شنیدی؟', opts: ['tree', 'three', 'free', 'try'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'blue', q: 'صدای اول کدومه؟', opts: ['bl', 'b فقط', 'pl'], a: 0, skill: 'reading' },
    { t: 'sort', q: 'به بلند درست ببر', cats: ['a1-', 'bl-', 'tr-', 'fr-'], items: [{ x: 'stop', c: 0 }, { x: 'star', c: 0 }, { x: 'blue', c: 1 }, { x: 'black', c: 1 }, { x: 'tree', c: 2 }, { x: 'train', c: 2 }, { x: 'friend', c: 3 }, { x: 'frog', c: 3 }], skill: 'reading' },
    { t: 'fill', q: 'بلند رو کامل کن', text: 's__p', a: [['to']], opts: ['to', 'ho', 'mo'], say: 'stop', skill: 'writing' },
    { t: 'speak', say: 'stop, star, blue, fly, tree, friend', show: 'stop · star · blue · fly · tree · friend', q: 'تکرار کن — دو صدا رو نچسبون، جدا بگو: س‌ت', skill: 'speaking' },
    { t: 'unscramble', words: ['the', 'tree', 'is', 'big'], a: 'the tree is big', fa: 'درخت بزرگ است', skill: 'reading' },
    { t: 'keytyping', text: 'stop blue tree star', label: 'کلمه‌های بلنددار رو تایپ کن', skill: 'writing' }
  ] },

  /* ── ph-10 Magic E ── */
  { id: 'ph-10', unit: 'ph-u3', steps: [
    { t: 'info', html: '<p>جادوی <b>e</b> آخر کلمه! ✨ وقتی e بی‌صدا به آخر کلمه اضافه می‌شه، صدادارِ وسط کلمه «بلند» می‌شه و خودش رو به اسمش می‌خونه:</p><table><tr><th>بدون e</th><th>با e جادویی</th></tr><tr><td><span class="say" data-say="cap">cap</span> /æ/</td><td><span class="say" data-say="cape">cape</span> /eɪ/</td></tr><tr><td><span class="say" data-say="kit">kit</span> /ɪ/</td><td><span class="say" data-say="kite">kite</span> /aɪ/</td></tr><tr><td><span class="say" data-say="hop">hop</span> /ɒ/</td><td><span class="say" data-say="hope">hope</span> /oʊ/</td></tr><tr><td><span class="say" data-say="tub">tub</span> /ʌ/</td><td><span class="say" data-say="tube">tube</span> /uː/</td></tr></table><div class="tip">e جادویی هیچ صدایی نداره — فقط صدای قبل رو بلند می‌کنه!</div>' },
    { t: 'phon', phonemes: ['ey', 'ay', 'ow', 'uw'], skill: 'listening' },
    { t: 'vocab', title: 'کلمه‌های این درس', items: [
      { w: 'cape', fa: 'شنل', pr: 'kayp', prFa: 'کِیپ', ipa: 'keɪp', emoji: '🦸' },
      { w: 'kite', fa: 'بادبادک', pr: 'kyt', prFa: 'کایت', ipa: 'kaɪt', emoji: '🪁' },
      { w: 'hope', fa: 'امید', pr: 'hohp', prFa: 'هاپ', ipa: 'hoʊp', emoji: '🌟' },
      { w: 'tube', fa: 'لوله', pr: 'toob', prFa: 'تیوب', ipa: 'tuːb', emoji: '🧪' },
      { w: 'note', fa: 'یادداشت', pr: 'noht', prFa: 'نوت', ipa: 'noʊt', emoji: '📝' },
      { w: 'name', fa: 'اسم', pr: 'naym', prFa: 'نِیم', ipa: 'neɪm', emoji: '📛' }
    ] },
    { t: 'listenpair', pair: ['cap', 'cape'], a: 1, say: 'cape', q: 'کدوم رو شنیدی؟', skill: 'listening' },
    { t: 'listenpair', pair: ['kit', 'kite'], a: 1, say: 'kite', q: 'و این یکی؟', skill: 'listening' },
    { t: 'listenpair', pair: ['hop', 'hope'], a: 0, say: 'hop', q: 'حالا کوتاه‌ش!', skill: 'listening' },
    { t: 'choice', show: 'hope', q: 'صدای o در hope کدومه؟', opts: ['/oʊ/ بلند', '/ɒ/ کوتاه مثل hot', '/uː/ مثل food'], a: 0, skill: 'reading' },
    { t: 'sort', q: 'به دو گروه ببر', cats: ['کوتاه (بدون e)', 'بلند (با e جادویی)'], items: [{ x: 'cap', c: 0 }, { x: 'kit', c: 0 }, { x: 'hop', c: 0 }, { x: 'tub', c: 0 }, { x: 'cape', c: 1 }, { x: 'kite', c: 1 }, { x: 'hope', c: 1 }, { x: 'tube', c: 1 }], skill: 'reading' },
    { t: 'fill', q: 'e جادویی رو اضافه کن', text: 'kit_', a: [['e']], opts: ['e', 'a', 'i'], say: 'kite', skill: 'writing' },
    { t: 'speak', say: 'cap, cape, kit, kite, hop, hope', show: 'cap/cape · kit/kite · hop/hope', q: 'جفت‌ها رو بگو — فقط e آخر فرق می‌سازه!', skill: 'speaking' },
    { t: 'type', q: 'بنویس: «بادبادک»', show: 'kite', a: ['kite'], skill: 'writing' },
    { t: 'dict', say: 'MY NAME IS KATE', q: 'گوش کن و بنویس', a: ['my name is kate'], skill: 'writing' }
  ] },

  /* ── ph-11 Vowel teams 1 ── */
  { id: 'ph-11', unit: 'ph-u3', steps: [
    { t: 'info', html: '<p>وقتی دو تا صدادار کنار هم می‌آیند، معمولاً «جفت» می‌سازن و یک صدا می‌دن:</p><table><tr><th>ee / ea</th><th>ai / ay</th></tr><tr><td><span class="say" data-say="see">s<b>ee</b></span>، <span class="say" data-say="meat">m<b>ea</b>t</span> → /iː/</td><td><span class="say" data-say="rain">r<b>ai</b>n</span>، <span class="say" data-say="day">d<b>ay</b></span> → /eɪ/</td></tr></table><div class="tip">قاعده‌ی مشهور: «وقتی دو تا راه میرن، اولی حرف می‌زنه» (ea در meat صدای e می‌ده).</div>' },
    { t: 'phon', phonemes: ['iy', 'ey'], skill: 'listening' },
    { t: 'vocab', title: 'کلمه‌های این درس', items: [
      { w: 'see', fa: 'دیدن', pr: 'see', prFa: 'سی', ipa: 'siː', emoji: '👁️' },
      { w: 'meat', fa: 'گوشت', pr: 'meet', prFa: 'میت', ipa: 'miːt', emoji: '🥩' },
      { w: 'tree', fa: 'درخت', pr: 'tree', prFa: 'تری', ipa: 'triː', emoji: '🌳' },
      { w: 'rain', fa: 'باران', pr: 'rayn', prFa: 'رِین', ipa: 'reɪn', emoji: '🌧️' },
      { w: 'day', fa: 'روز', pr: 'day', prFa: 'دِی', ipa: 'deɪ', emoji: '🌤️' },
      { w: 'play', fa: 'بازی کردن', pr: 'play', prFa: 'پلِی', ipa: 'pleɪ', emoji: '⚽' }
    ] },
    { t: 'listenpair', pair: ['seat', 'sit'], a: 0, say: 'seat', q: 'کدوم رو شنیدی؟ (بلند یا کوتاه؟)', skill: 'listening' },
    { t: 'listen', ph: 'iy', q: 'این صدای کدومه؟', opts: ['see', 'say', 'so', 'saw'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'rain', q: 'صدای ai کدومه؟', opts: ['/eɪ/ مثل day', '/æ/ مثل cat', '/aɪ/ مثل time'], a: 0, skill: 'reading' },
    { t: 'sort', q: 'به صداشون ببر', cats: ['/iː/ (ee, ea)', '/eɪ/ (ai, ay)'], items: [{ x: 'see', c: 0 }, { x: 'meat', c: 0 }, { x: 'tree', c: 0 }, { x: 'rain', c: 1 }, { x: 'day', c: 1 }, { x: 'play', c: 1 }], skill: 'reading' },
    { t: 'fill', q: 'کلمه رو کامل کن', text: 'tr__', a: [['ee']], opts: ['ee', 'ea', 'ai'], say: 'tree', skill: 'writing' },
    { t: 'speak', say: 'see, meat, tree, rain, day, play', show: 'see · meat · tree · rain · day · play', q: 'تکرار کن', skill: 'speaking' },
    { t: 'unscramble', words: ['I', 'see', 'a', 'tree'], a: 'I see a tree', fa: 'من یک درخت می‌بینم', skill: 'reading' },
    { t: 'dict', say: 'IT IS A RAINY DAY', q: 'گوش کن و بنویس', a: ['it is a rainy day'], skill: 'writing' }
  ] },

  /* ── ph-12 Vowel teams 2 ── */
  { id: 'ph-12', unit: 'ph-u3', steps: [
    { t: 'info', html: '<p>جفت‌صدادارهای بعدی:</p><ul><li><b>oa / o_e / ow</b> → /oʊ/: <span class="say" data-say="boat">b<b>oa</b>t</span>، <span class="say" data-say="snow">sn<b>ow</b></span></li><li><b>oo</b> دو تا صدا می‌ده!</li><ul><li>بلند /uː/: <span class="say" data-say="moon">moon</span>، <span class="say" data-say="food">food</span></li><li>کوتاه /ʊ/: <span class="say" data-say="book">book</span>، <span class="say" data-say="good">good</span></li></ul></ul><div class="tip">مثل book و moon — گوشت رو تمرین بده!</div>' },
    { t: 'phon', phonemes: ['ow', 'uw', 'uh'], skill: 'listening' },
    { t: 'vocab', title: 'کلمه‌های این درس', items: [
      { w: 'boat', fa: 'قایق', pr: 'boht', prFa: 'بوت', ipa: 'boʊt', emoji: '⛵' },
      { w: 'snow', fa: 'برف', pr: 'snoh', prFa: 'اسنو', ipa: 'snoʊ', emoji: '❄️' },
      { w: 'moon', fa: 'ماه', pr: 'moon', prFa: 'مون', ipa: 'muːn', emoji: '🌙' },
      { w: 'food', fa: 'غذا', pr: 'food', prFa: 'فود', ipa: 'fuːd', emoji: '🍽️' },
      { w: 'book', fa: 'کتاب', pr: 'book', prFa: 'بوک', ipa: 'bʊk', emoji: '📖' },
      { w: 'good', fa: 'خوب', pr: 'good', prFa: 'گود', ipa: 'gʊd', emoji: '👍' }
    ] },
    { t: 'listenpair', pair: ['food', 'book'], a: 0, say: 'food', q: 'oo بلند یا کوتاه؟', skill: 'listening' },
    { t: 'listenpair', pair: ['boot', 'book'], a: 1, say: 'book', q: 'و این یکی؟', skill: 'listening' },
    { t: 'listen', ph: 'ow', q: 'این صدای کدومه؟', opts: ['boat', 'book', 'bus', 'bird'], a: 0, skill: 'listening' },
    { t: 'sort', q: 'oo رو جدا کن', cats: ['oo بلند /uː/', 'oo کوتاه /ʊ/'], items: [{ x: 'moon', c: 0 }, { x: 'food', c: 0 }, { x: 'boot', c: 0 }, { x: 'book', c: 1 }, { x: 'good', c: 1 }, { x: 'look', c: 1 }], skill: 'reading' },
    { t: 'choice', show: 'snow', q: 'صدای ow کدومه؟', opts: ['/oʊ/ مثل boat', '/aʊ/ مثل house', '/ɔɪ/ مثل boy'], a: 0, why: 'ow می‌تواند /oʊ/ (snow, boat) یا /aʊ/ (house, cow) باشد!', skill: 'reading' },
    { t: 'fill', q: 'کلمه رو کامل کن', text: 'b__t', a: [['oa', 'oo']], opts: ['oa', 'oo', 'ee'], say: 'boat', skill: 'writing' },
    { t: 'speak', say: 'boat, snow, moon, food, book, good', show: 'boat · snow · moon · food · book · good', q: 'تکرار کن', skill: 'speaking' },
    { t: 'dict', say: 'THE FOOD IS GOOD', q: 'گوش کن و بنویس (دو تا oo داره!)', a: ['the food is good'], skill: 'writing' },
    { t: 'type', q: 'بنویس: «قایق»', show: 'boat', a: ['boat'], skill: 'writing' }
  ] },

  /* ── ph-13 R-controlled ── */
  { id: 'ph-13', unit: 'ph-u3', steps: [
    { t: 'info', html: '<p>وقتی r بعد صدادار میاد، صداش رو «می‌دزده»! به این‌ها می‌گن R-controlled:</p><table><tr><th>ar</th><th>er/ir/ur</th><th>or</th></tr><tr><td><span class="say" data-say="car">c<b>ar</b></span></td><td><span class="say" data-say="bird">b<b>ir</b>d</span>، <span class="say" data-say="nurse">n<b>ur</b>se</span></td><td><span class="say" data-say="horse">h<b>or</b>se</span></td></tr></table><div class="tip">er و ir و ur همه یک صدا می‌دن: /ɜːr/!</div>' },
    { t: 'phon', phonemes: ['ar', 'er', 'ir', 'or', 'ur'], skill: 'listening' },
    { t: 'vocab', title: 'کلمه‌های این درس', items: [
      { w: 'car', fa: 'ماشین', pr: 'kar', prFa: 'کار', ipa: 'kɑːr', emoji: '🚗' },
      { w: 'park', fa: 'پارک', pr: 'park', prFa: 'پارک', ipa: 'pɑːrk', emoji: '🏞️' },
      { w: 'bird', fa: 'پرنده', pr: 'bord', prFa: 'بِرد', ipa: 'bɜːrd', emoji: '🐦' },
      { w: 'girl', fa: 'دختر', pr: 'gurl', prFa: 'گِرل', ipa: 'gɜːrl', emoji: '👧' },
      { w: 'nurse', fa: 'پرستار', pr: 'nurs', prFa: 'نِرس', ipa: 'nɜːrs', emoji: '👩‍⚕️' },
      { w: 'horse', fa: 'اسب', pr: 'hors', prFa: 'هورس', ipa: 'hɔːrs', emoji: '🐴' }
    ] },
    { t: 'listenpair', pair: ['cart', 'cat'], a: 0, say: 'cart', q: 'کدوم رو شنیدی؟', skill: 'listening' },
    { t: 'listen', ph: 'ir', q: 'این صدای کدومه؟', opts: ['bird', 'bed', 'bad', 'board'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'girl', q: 'صدای ir کدومه؟', opts: ['/ɜːr/ مثل bird', '/ɪ/ مثل big', '/ɑːr/ مثل car'], a: 0, skill: 'reading' },
    { t: 'sort', q: 'به صدا ببر', cats: ['ar', 'or', 'er/ir/ur'], items: [{ x: 'car', c: 0 }, { x: 'park', c: 0 }, { x: 'horse', c: 1 }, { x: 'sport', c: 1 }, { x: 'bird', c: 2 }, { x: 'girl', c: 2 }, { x: 'nurse', c: 2 }], skill: 'reading' },
    { t: 'fill', q: 'کلمه رو کامل کن', text: 'c__', a: [['ar']], opts: ['ar', 'or', 'ir'], say: 'car', skill: 'writing' },
    { t: 'speak', say: 'car, park, bird, girl, nurse, horse', show: 'car · park · bird · girl · nurse · horse', q: 'تکرار کن — r رو فراموش نکن!', skill: 'speaking' },
    { t: 'unscramble', words: ['the', 'girl', 'has', 'a', 'bird'], a: 'the girl has a bird', fa: 'دختر یک پرنده دارد', skill: 'reading' },
    { t: 'dict', say: 'THE CAR IS IN THE PARK', q: 'گوش کن و بنویس', a: ['the car is in the park'], skill: 'writing' }
  ] },

  /* ── ph-14 Diphthongs ── */
  { id: 'ph-14', unit: 'ph-u3', steps: [
    { t: 'info', html: '<p><b>Diphthong</b> یعنی صدایی که حین گفتن «سفر» می‌کنه — از یک صدا به صدای دیگه می‌ره:</p><ul><li><b>oi / oy</b> → /ɔɪ/: <span class="say" data-say="coin">c<b>oi</b>n</span>، <span class="say" data-say="boy">b<b>oy</b></span></li><li><b>ou / ow</b> → /aʊ/: <span class="say" data-say="house">h<b>ou</b>se</span>، <span class="say" data-say="cow">c<b>ow</b></span></li></ul><div class="tip">در house صدا مثل «آ-اُو» می‌ره بالا؛ در coin مثل «اُ-آی».</div>' },
    { t: 'phon', phonemes: ['oy', 'aw', 'ow'], skill: 'listening' },
    { t: 'vocab', title: 'کلمه‌های این درس', items: [
      { w: 'coin', fa: 'سکه', pr: 'koyn', prFa: 'کوین', ipa: 'kɔɪn', emoji: '🪙' },
      { w: 'boy', fa: 'پسر', pr: 'boy', prFa: 'بوی', ipa: 'bɔɪ', emoji: '👦' },
      { w: 'house', fa: 'خانه', pr: 'hows', prFa: 'هاوس', ipa: 'haʊs', emoji: '🏠' },
      { w: 'cow', fa: 'گاو', pr: 'cow', prFa: 'کاو', ipa: 'kaʊ', emoji: '🐄' },
      { w: 'toy', fa: 'اسباب‌بازی', pr: 'toy', prFa: 'توی', ipa: 'tɔɪ', emoji: '🧸' },
      { w: 'down', fa: 'پایین', pr: 'down', prFa: 'داون', ipa: 'daʊn', emoji: '⬇️' }
    ] },
    { t: 'listenpair', pair: ['cow', 'cozy'], a: 0, say: 'cow', q: 'کدوم رو شنیدی؟', skill: 'listening' },
    { t: 'listen', ph: 'oy', q: 'این صدای کدومه؟', opts: ['boy', 'buy', 'bow', 'bee'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'house', q: 'صدای ou کدومه؟', opts: ['/aʊ/ مثل cow', '/oʊ/ مثل boat', '/eɪ/ مثل day'], a: 0, skill: 'reading' },
    { t: 'sort', q: 'به صداشون ببر', cats: ['/ɔɪ/ (oi, oy)', '/aʊ/ (ou, ow)'], items: [{ x: 'coin', c: 0 }, { x: 'boy', c: 0 }, { x: 'toy', c: 0 }, { x: 'house', c: 1 }, { x: 'cow', c: 1 }, { x: 'down', c: 1 }], skill: 'reading' },
    { t: 'fill', q: 'کلمه رو کامل کن', text: 'h__se', a: [['ou']], opts: ['ou', 'oi', 'ow'], say: 'house', skill: 'writing' },
    { t: 'speak', say: 'coin, boy, house, cow, toy, down', show: 'coin · boy · house · cow · toy · down', q: 'تکرار کن — صدا رو کش بده: آ‌اُو', skill: 'speaking' },
    { t: 'dict', say: 'THE BOY HAS A TOY', q: 'گوش کن و بنویس', a: ['the boy has a toy'], skill: 'writing' },
    { t: 'unscramble', words: ['the', 'boy', 'is', 'in', 'the', 'house'], a: 'the boy is in the house', fa: 'پسر در خانه است', skill: 'reading' }
  ] },

  /* ── ph-15 Silent letters ── */
  { id: 'ph-15', unit: 'ph-u4', steps: [
    { t: 'info', html: '<p>بعضی حرف‌ها توی کلمه هستن ولی <b>خونده نمی‌شن</b>! 🤐</p><table><tr><th>الگو</th><th>مثال</th></tr><tr><td><b>k</b>n- → n</td><td><span class="say" data-say="knife">knife</span>، <span class="say" data-say="know">know</span></td></tr><tr><td><b>w</b>r- → r</td><td><span class="say" data-say="write">write</span>، <span class="say" data-say="wrong">wrong</span></td></tr><tr><td>-<b>mb</b> → m</td><td><span class="say" data-say="lamb">lamb</span>، <span class="say" data-say="climb">climb</span></td></tr><tr><td>-igh → آی</td><td><span class="say" data-say="night">night</span>، <span class="say" data-say="high">high</span></td></tr></table>' },
    { t: 'vocab', title: 'کلمه‌های این درس', items: [
      { w: 'knife', fa: 'چاقو', pr: 'nyf', prFa: 'نایف', ipa: 'naɪf', emoji: '🔪' },
      { w: 'know', fa: 'دانستن', pr: 'noh', prFa: 'نو', ipa: 'noʊ', emoji: '🧠' },
      { w: 'write', fa: 'نوشتن', pr: 'ryt', prFa: 'رایت', ipa: 'raɪt', emoji: '✍️' },
      { w: 'wrong', fa: 'غلط', pr: 'rong', prFa: 'رانگ', ipa: 'rɒŋ', emoji: '❌' },
      { w: 'lamb', fa: 'بره', pr: 'lam', prFa: 'لَم', ipa: 'læm', emoji: '🐑' },
      { w: 'night', fa: 'شب', pr: 'nyt', prFa: 'نایت', ipa: 'naɪt', emoji: '🌙' },
      { w: 'high', fa: 'بلند', pr: 'hy', prFa: 'های', ipa: 'haɪ', emoji: '⬆️' }
    ] },
    { t: 'choice', show: 'knife', q: 'کدوم حرف خونده نمی‌شه؟', opts: ['k', 'n', 'i', 'f'], a: 0, skill: 'reading' },
    { t: 'choice', show: 'night', q: 'اینجا کدوم ترکیب خونده نمی‌شه؟', opts: ['gh', 'ni', 'ht'], a: 0, why: 'ight با هم صدای آی می‌ده: نایت.', skill: 'reading' },
    { t: 'listen', say: 'write', q: 'چی شنیدی؟', opts: ['write', 'right', 'ride', 'white'], a: 0, why: 'write و right دقیقاً یک‌طور خونده می‌شن! از روی جمله معلوم می‌شه.', skill: 'listening' },
    { t: 'listen', say: 'know', q: 'چی شنیدی؟', opts: ['know', 'now', 'new', 'no'], a: 0, skill: 'listening' },
    { t: 'sort', q: 'حرف بی‌صدا رو پیدا کن', cats: ['k بی‌صدا', 'w بی‌صدا', 'b بی‌صدا'], items: [{ x: 'knife', c: 0 }, { x: 'know', c: 0 }, { x: 'write', c: 1 }, { x: 'wrong', c: 1 }, { x: 'lamb', c: 2 }, { x: 'climb', c: 2 }], skill: 'reading' },
    { t: 'fill', q: 'کلمه رو کامل کن', text: 'kni__', a: [['fe']], opts: ['fe', 'ff', 'fe, f'], say: 'knife', skill: 'writing' },
    { t: 'speak', say: 'knife, know, write, wrong, lamb, night', show: 'knife · know · write · wrong · lamb · night', q: 'تکرار کن — حرف‌های بی‌صدا رو حذف کن!', skill: 'speaking' },
    { t: 'type', q: 'بنویس: «شب»', show: 'night', a: ['night'], skill: 'writing' },
    { t: 'dict', say: 'GOOD NIGHT', q: 'گوش کن و بنویس', a: ['good night'], skill: 'writing' }
  ] },

  /* ── ph-16 Syllables ── */
  { id: 'ph-16', unit: 'ph-u4', steps: [
    { t: 'info', html: '<p><b>هجا (Syllable)</b> = هر ضربه‌ی صدا. کلمه‌ها یک یا چند هجا دارن:</p><ul><li>cat → ۱ هجا</li><li>tiger → ty-gər → ۲ هجا</li><li>banana → bə-NA-nə → ۳ هجا</li></ul><p>راه تمرین: دستت رو زیر چونه بذار و کلمه رو بگو — هر بار که چونه پایین بیاد، یک هجاست!</p>' },
    { t: 'vocab', title: 'کلمه‌های چند هجایی', items: [
      { w: 'tiger', fa: 'ببر', pr: 'TY-gər', prFa: 'تای‌گِر', ipa: 'ˈtaɪgər', emoji: '🐯' },
      { w: 'monkey', fa: 'میمون', pr: 'MƏNK-ee', prFa: 'مَنکی', ipa: 'ˈmʌŋki', emoji: '🐵' },
      { w: 'animal', fa: 'حیوان', pr: 'A-nə-məl', prFa: 'اَنِ‌مِل', ipa: 'ˈænɪməl', emoji: '🐾' },
      { w: 'computer', fa: 'رایانه', pr: 'kəm-PYOO-tər', prFa: 'کُم‌پیوتِر', ipa: 'kəmˈpjuːtər', emoji: '💻' },
      { w: 'family', fa: 'خانواده', pr: 'FAM-ə-lee', prFa: 'فَمِلی', ipa: 'ˈfæməli', emoji: '👨‍👩‍👧' }
    ] },
    { t: 'choice', show: 'tiger', q: 'چند هجا؟', opts: ['۲', '۱', '۳'], a: 0, skill: 'reading' },
    { t: 'choice', show: 'banana', q: 'چند هجا؟', opts: ['۳', '۲', '۴'], a: 0, skill: 'reading' },
    { t: 'listen', say: 'computer', q: 'کلمه رو گوش کن — چند هجا؟', opts: ['۳', '۲', '۴'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'cat', q: 'و این یکی؟', opts: ['۱', '۲', '۳'], a: 0, skill: 'listening' },
    { t: 'sort', q: 'به تعداد هجا ببر', cats: ['۱ هجا', '۲ هجا'], items: [{ x: 'cat', c: 0 }, { x: 'dog', c: 0 }, { x: 'book', c: 0 }, { x: 'tree', c: 0 }, { x: 'tiger', c: 1 }, { x: 'monkey', c: 1 }, { x: 'water', c: 1 }, { x: 'apple', c: 1 }], skill: 'reading' },
    { t: 'speak', say: 'cat, tiger, banana, computer', show: 'cat · ty-ger · ba-na-na · com-pu-ter', q: 'کلمه‌ها رو هجابه‌هجابه بگو: تا-ی-گر!', skill: 'speaking' },
    { t: 'type', q: 'بنویس: «حیوان»', show: 'animal', a: ['animal'], skill: 'writing' },
    { t: 'fill', q: 'کلمه رو با هجاها کامل کن', text: 'com___ter', a: [['pu']], opts: ['pu', 'pi', 'pe'], say: 'computer', skill: 'writing' }
  ] },

  /* ── ph-17 Word stress ── */
  { id: 'ph-17', unit: 'ph-u4', steps: [
    { t: 'info', html: '<p>توی کلمه‌های چند هجایی، یک هجا <b>قوی‌تر</b> گفته می‌شه — این رو «فشار» می‌گن:</p><ul><li><b>TA-ble</b> — فشار اول</li><li><b>ba-NA-na</b> — فشار دوم</li></ul><p>توی دیکشنری فشار با علامت ˈ نشون داده می‌شه: baˈnɑːnə.</p><div class="tip">اگه فشار رو جا بندازی، کلمه ناشنیده می‌شه — خیلی مهمه!</div>' },
    { t: 'vocab', title: 'کلمه‌های این درس', items: [
      { w: 'table', fa: 'میز', pr: 'TAY-bəl', prFa: 'تِیبل', ipa: 'ˈteɪbəl', emoji: '🪑' },
      { w: 'happy', fa: 'خوشحال', pr: 'HAP-ee', prFa: 'هَپی', ipa: 'ˈhæpi', emoji: '😊' },
      { w: 'window', fa: 'پنجره', pr: 'WIN-doh', prFa: 'ویندو', ipa: 'ˈwɪndoh', emoji: '🪟' },
      { w: 'tomorrow', fa: 'فردا', pr: 'tə-MOR-oh', prFa: 'تُمارو', ipa: 'təˈmɒroʊ', emoji: '📅' },
      { w: 'today', fa: 'امروز', pr: 'tə-DAY', prFa: 'تودِی', ipa: 'təˈdeɪ', emoji: '📌' }
    ] },
    { t: 'choice', show: 'table', q: 'فشار روی کدوم هجاست؟', opts: ['TA-ble (اول)', 'ta-BLE (دوم)', 'ta-ble (بی‌فشار)'], a: 0, skill: 'reading' },
    { t: 'choice', show: 'banana', q: 'و این یکی؟', opts: ['ba-NA-na (دوم)', 'BA-na-na (اول)', 'ba-na-NA (سوم)'], a: 0, skill: 'reading' },
    { t: 'listen', say: 'tomorrow', q: 'کلمه رو گوش کن — فشار کجاست؟', opts: ['هجای دوم (tomor-ROW)', 'هجای اول', 'هجای سوم'], a: 0, skill: 'listening' },
    { t: 'sort', q: 'به جای فشار ببر', cats: ['فشار اول', 'فشار دوم'], items: [{ x: 'table', c: 0 }, { x: 'happy', c: 0 }, { x: 'window', c: 0 }, { x: 'banana', c: 1 }, { x: 'tomorrow', c: 1 }, { x: 'today', c: 1 }], skill: 'reading' },
    { t: 'speak', say: 'table, happy, banana, tomorrow, today', show: 'TA-ble · HAP-py · ba-NA-na · to-MOR-row · to-DAY', q: 'تکرار کن — هجای پرفشار رو قوی‌تر بگو', skill: 'speaking' },
    { t: 'dict', say: 'TOMORROW IS A HAPPY DAY', q: 'گوش کن و بنویس', a: ['tomorrow is a happy day'], skill: 'writing' },
    { t: 'fill', q: 'کلمه رو کامل کن', text: 'to____ow', a: [['morr']], opts: ['morr', 'maro', 'mor'], say: 'tomorrow', skill: 'writing' }
  ] },

  /* ── ph-18 -s / -ed ── */
  { id: 'ph-18', unit: 'ph-u4', steps: [
    { t: 'info', html: '<p>دو تا پسوند مهم که سه تا صدا می‌دن:</p><h3>پسوند s</h3><ul><li>بعد از صدای بی‌صدا → /s/: <span class="say" data-say="cats">cat<b>s</b></span></li><li>بعد از صدای صدادار → /z/: <span class="say" data-say="dogs">dog<b>s</b></span></li><li>بعد از s/sh/ch → /ɪz/: <span class="say" data-say="watches">watch<b>es</b></span></li></ul><h3>پسوند ed</h3><ul><li>بعد از صدای بی‌صدا → /t/: <span class="say" data-say="stopped">stopp<b>ed</b></span></li><li>بعد از صدای صدادار → /d/: <span class="say" data-say="played">play<b>ed</b></span></li><li>بعد از t/d → /ɪd/: <span class="say" data-say="wanted">want<b>ed</b></span></li></ul>' },
    { t: 'vocab', title: 'کلمه‌های این درس', items: [
      { w: 'cats', fa: 'گربه‌ها', pr: 'kats', prFa: 'کَت‌س', ipa: 'kæts', emoji: '🐱' },
      { w: 'dogs', fa: 'سگ‌ها', pr: 'dogz', prFa: 'دُگ‌ز', ipa: 'dɒgz', emoji: '🐶' },
      { w: 'watches', fa: 'تماشا می‌کند', pr: 'WOCH-əz', prFa: 'واچ‌ِز', ipa: 'ˈwɒtʃɪz', emoji: '👀' },
      { w: 'played', fa: 'بازی کرد', pr: 'playd', prFa: 'پلِید', ipa: 'pleɪd', emoji: '⚽' },
      { w: 'stopped', fa: 'متوقف شد', pr: 'stopt', prFa: 'استاپت', ipa: 'stɒpt', emoji: '🛑' },
      { w: 'wanted', fa: 'خواست', pr: 'WON-tid', prFa: 'وان‌تِد', ipa: 'ˈwɒntɪd', emoji: '🌟' }
    ] },
    { t: 'choice', show: 'dogs', q: 'صدای s آخر کدومه؟', opts: ['/z/', '/s/', '/ɪz/'], a: 0, why: 'بعد از صدای صدادار (g)، s صدادار می‌شه: دُگ‌ز.', skill: 'reading' },
    { t: 'choice', show: 'wanted', q: 'صدای ed کدومه؟', opts: ['/ɪd/', '/d/', '/t/'], a: 0, skill: 'reading' },
    { t: 'listen', say: 'cats', q: 'چی شنیدی؟', opts: ['cats', 'cards', 'cuts', 'caps'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'played', q: 'چی شنیدی؟', opts: ['played', 'play', 'plate', 'plane'], a: 0, skill: 'listening' },
    { t: 'sort', q: 'صدای ed رو جدا کن', cats: ['/t/', '/d/', '/ɪd/'], items: [{ x: 'stopped', c: 0 }, { x: 'looked', c: 0 }, { x: 'played', c: 1 }, { x: 'opened', c: 1 }, { x: 'wanted', c: 2 }, { x: 'needed', c: 2 }], skill: 'reading' },
    { t: 'fill', q: 'جای خالی رو پر کن', text: 'She play___ tennis yesterday.', a: ['ed'], say: 'She played tennis yesterday.', skill: 'writing' },
    { t: 'speak', say: 'cats, dogs, watches, played, stopped, wanted', show: 'cats · dogs · watches · played · stopped · wanted', q: 'تکرار کن — به صدای آخرها دقت کن', skill: 'speaking' },
    { t: 'dict', say: 'THE CATS PLAYED ALL DAY', q: 'گوش کن و بنویس', a: ['the cats played all day'], skill: 'writing' }
  ] },

  /* ── ph-19 Connected speech ── */
  { id: 'ph-19', unit: 'ph-u4', steps: [
    { t: 'info', html: '<p>توی حرف زدن واقعی، کلمه‌ها به هم می‌چسبن و کوتاه می‌شن:</p><table><tr><th>متن</th><th>محاوره</th></tr><tr><td>want to</td><td><span class="say" data-say="I wanna go home.">wanna</span></td></tr><tr><td>going to</td><td><span class="say" data-say="I am gonna win.">gonna</span></td></tr><tr><td>got to</td><td><span class="say" data-say="I gotta go now.">gotta</span></td></tr><tr><td>let me</td><td><span class="say" data-say="Lemme see.">lemme</span></td></tr><tr><td>What is up?</td><td><span class="say" data-say="Whassup?">whassup</span></td></tr></table><div class="warn">این شکل‌ها فقط برای حرف زدن هستند — توی نوشتن رسمی ننویس!</div>' },
    { t: 'vocab', title: 'کوتاه‌شده‌های محاوره', items: [
      { w: 'wanna', fa: 'می‌خواهم به … (want to)', pr: 'WO-nə', prFa: 'وا‌نِ', emoji: '💬' },
      { w: 'gonna', fa: 'خواهم … (going to)', pr: 'GO-nə', prFa: 'گانِ', emoji: '💬' },
      { w: 'gotta', fa: 'باید … (got to)', pr: 'GO-tə', prFa: 'گاتِ', emoji: '💬' },
      { w: 'lemme', fa: 'بگذار … (let me)', pr: 'LE-mee', prFa: 'لِمی', emoji: '💬' }
    ] },
    { t: 'match', q: 'شکل محاوره رو به شکل کاملش وصل کن', pairs: [['wanna', 'want to'], ['gonna', 'going to'], ['gotta', 'got to'], ['lemme', 'let me']], skill: 'reading' },
    { t: 'choice', show: 'I wanna go home.', q: 'شکل کاملش چیه؟', opts: ['I want to go home.', 'I go to home.', 'I wanted go home.'], a: 0, skill: 'reading' },
    { t: 'listen', say: 'I am gonna win.', q: 'چی شنیدی؟', opts: ['I am gonna win.', 'I am going win.', 'I want a win.'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'I gotta go now.', q: 'چی شنیدی؟', opts: ['I gotta go now.', 'I got to go now.', 'I gotta go? no.'], a: 0, skill: 'listening' },
    { t: 'dialogue', title: 'محاوره‌ی واقعی', lines: [
      { who: 'Alex', en: 'Hey! Whassup?', fa: 'سلام! چه خبر؟' },
      { who: 'Sam', en: 'Nothing much. I gotta go now.', fa: 'خبر خاصی نیست. الان باید برم.' },
      { who: 'Alex', en: 'Wait! Do you wanna play?', fa: 'صبر کن! می‌خوای بازی کنیم؟' },
      { who: 'Sam', en: 'Sure, lemme finish this first.', fa: 'حتماً، بذار اول این تمومش کنم.' }
    ], skill: 'listening' },
    { t: 'speak', say: 'I wanna go home.', show: 'I wanna go home.', q: 'تکرار کن — به چسبیدن کلمه‌ها دقت کن', skill: 'speaking' },
    { t: 'speak', say: 'I am gonna win.', show: 'I am gonna win.', q: 'و این یکی!', skill: 'speaking' },
    { t: 'fill', q: 'شکل محاوره رو بنویس', text: 'Do you ___ play?  (want to)', a: ['wanna'], skill: 'writing' },
    { t: 'type', q: 'شکل کامل «gonna» رو بنویس (دو کلمه)', a: ['going to'], skill: 'writing' }
  ] },

  /* ── ph-20 Minimal pairs ── */
  { id: 'ph-20', unit: 'ph-u4', steps: [
    { t: 'info', html: '<p>دو کلمه که فقط <b>یک صدا</b>شون فرق داره، معنی کاملاً عوض می‌کنه:</p><table><tr><th>جفت</th><th>فرق</th></tr><tr><td><span class="say" data-say="ship">ship</span> / <span class="say" data-say="sheep">sheep</span></td><td>ɪ کوتاه / iː بلند</td></tr><tr><td><span class="say" data-say="full">full</span> / <span class="say" data-say="fool">fool</span></td><td>ʊ / uː</td></tr><tr><td><span class="say" data-say="hat">hat</span> / <span class="say" data-say="hut">hut</span></td><td>æ / ʌ</td></tr></table><div class="tip">گوش دادن به این جفت‌ها، بهترین تمرین شنیداره!</div>' },
    { t: 'listenpair', pair: ['ship', 'sheep'], a: 1, say: 'sheep', q: 'کدوم رو شنیدی؟', skill: 'listening' },
    { t: 'listenpair', pair: ['full', 'fool'], a: 0, say: 'full', q: 'کدوم رو شنیدی؟', skill: 'listening' },
    { t: 'listenpair', pair: ['hat', 'hut'], a: 1, say: 'hut', q: 'کدوم رو شنیدی؟', skill: 'listening' },
    { t: 'listenpair', pair: ['sit', 'seat'], a: 0, say: 'sit', q: 'کدوم رو شنیدی؟', skill: 'listening' },
    { t: 'listen', say: 'sheep', q: 'چی شنیدی؟', opts: ['sheep', 'ship', 'shop', 'shape'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'The sheep is big.', q: 'کدوم جمله درسته؟', opts: ['گوسفند بزرگ است', 'کشتی بزرگ است', 'گوسفند کوچک است'], a: 0, why: 'sheep یعنی گوسفند و ship یعنی کشتی!', skill: 'reading' },
    { t: 'speak', say: 'ship, sheep, full, fool, hat, hut', show: 'ship/sheep · full/fool · hat/hut', q: 'جفت‌ها رو پشت‌سرهم بگو تا گوش و دهنت تمرین کنن', skill: 'speaking' },
    { t: 'fill', q: 'کلمه درست رو انتخاب کن', text: 'The ___ is sleeping on the farm.', a: ['sheep'], opts: ['sheep', 'ship'], say: 'The sheep is sleeping on the farm.', skill: 'writing' },
    { t: 'dict', say: 'I SEE A SHEEP ON THE SHIP', q: 'گوش کن و بنویس — هر دو کلمه هست!', a: ['i see a sheep on the ship'], skill: 'writing' }
  ] },

  /* ── ph-21 IPA & dictionaries ── */
  { id: 'ph-21', unit: 'ph-u4', steps: [
    { t: 'info', html: '<p>توی دیکشنری، تلفظ با <b>نمادهای IPA</b> نوشته می‌شه:</p><div class="ex"><span class="say" data-say="cat">cat</span> /kæt/ — <span class="say" data-say="dog">dog</span> /dɒg/ — <span class="say" data-say="day">day</span> /deɪ/</div><p>نمادهای اصلی که یاد گرفتی:</p><ul><li>/æ/ cat · /e/ bed · /ɪ/ ship · /ɒ/ hot · /ʌ/ cup · /ə/ banana</li><li>/iː/ see · /uː/ moon · /ʊ/ book · /eɪ/ day · /aɪ/ time · /oʊ/ boat</li><li>/θ/ think · /ð/ this · /ʃ/ ship · /tʃ/ chair · /ŋ/ ring</li></ul><div class="tip">حالا می‌تونی تلفظ هر کلمه‌ی تازه رو از دیکشنری بخونی! 🎉</div>' },
    { t: 'choice', show: '/kæt/', q: 'این کدوم کلمه است؟', opts: ['cat', 'cut', 'kit', 'cot'], a: 0, skill: 'reading' },
    { t: 'choice', show: '/deɪ/', q: 'این کدومه؟', opts: ['day', 'die', 'dye', 'dough'], a: 0, skill: 'reading' },
    { t: 'choice', show: '/θɪŋk/', q: 'این کدومه؟', opts: ['think', 'sink', 'thing', 'thin'], a: 0, skill: 'reading' },
    { t: 'type', q: 'کلمه‌ی /dɒg/ رو بنویس', a: ['dog'], skill: 'writing' },
    { t: 'type', q: 'کلمه‌ی /tuː/ رو بنویس (عدد ۲)', a: ['two', 'to', 'too'], skill: 'writing' },
    { t: 'listen', say: 'time', q: 'کدوم IPA برای این کلمه درسته؟', opts: ['/taɪm/', '/tæm/', '/tiːm/', '/tʊm/'], a: 0, skill: 'listening' },
    { t: 'vocab', title: 'مرور نمادها', items: [
      { w: 'sun', fa: 'خورشید', pr: 'sən', prFa: 'سَن', ipa: 'sʌn', emoji: '☀️' },
      { w: 'time', fa: 'زمان', pr: 'tym', prFa: 'تایم', ipa: 'taɪm', emoji: '⏰' },
      { w: 'day', fa: 'روز', pr: 'day', prFa: 'دِی', ipa: 'deɪ', emoji: '🌤️' }
    ] },
    { t: 'speak', say: 'sun, time, day, cat, dog, think', show: 'sun · time · day · cat · dog · think', q: 'آخرین تمرین تلفظ — همه رو بلند و واضح بگو!', skill: 'speaking' },
    { t: 'inter', title: '🔊 مرحله‌ی فونیکس تمام شد!', text: 'حالا ۴۴ صدای انگلیسی رو می‌شناسی و می‌تونی تلفظ هر کلمه رو از دیکشنری بخونی. مرحله‌ی بعد: اولین جمله‌های واقعی! 🌱', emoji: '🔊' }
  ] }
  ]);
})();

/* LingoLab — Stage: Starter / Everyday English (lessons st-01 … st-17) */
(function () {
  'use strict';
  const D = window.LL.Data;
  D.addLessons([

  /* ─────────────────────────── st-01 ─────────────────────────── */
  { id: 'a1-01', unit: 'a1-u1', steps: [
    { t: 'info', html: '<p>سلام و خداحافظی، اولین جمله‌ی هر مکالمه‌ست 👋</p><p>صبح می‌گیم <span class="say" data-say="Good morning">Good morning</span>، بعدازظهر <span class="say" data-say="Good afternoon">Good afternoon</span> و شب <span class="say" data-say="Good evening">Good evening</span>.</p><div class="tip">«Good night» یعنی شب‌بخیر برای <b>خداحافظی</b>؛ اگه شب کسی رو می‌بینی بگو «Good evening».</div>' },
    { t: 'vocab', title: 'کلمه‌های سلام و خداحافظی', items: [
      { w: 'hello', fa: 'سلام', pr: 'heh-LOH', prFa: 'هِلو', ipa: 'həˈloʊ', emoji: '👋', ex: 'Hello, I am Sara.', exFa: 'سلام، من سارا هستم.' },
      { w: 'hi', fa: 'سلام (خودمانی)', pr: 'hai', prFa: 'های', ipa: 'haɪ', emoji: '🙋' },
      { w: 'good morning', fa: 'صبح بخیر', pr: 'good MOR-ning', prFa: 'گود مورنینگ', ipa: 'gʊd ˈmɔːrnɪŋ', emoji: '🌅' },
      { w: 'good afternoon', fa: 'بعدازظهر بخیر', pr: 'good af-ter-NOON', prFa: 'گود افترنون', ipa: 'gʊd ˌæftərˈnuːn', emoji: '🌤️' },
      { w: 'goodbye', fa: 'خداحافظ', pr: 'good-BAI', prFa: 'گودبای', ipa: 'gʊdˈbaɪ', emoji: '🚪' },
      { w: 'please', fa: 'لطفاً', pr: 'pleez', prFa: 'پلیز', ipa: 'pliːz', emoji: '🙏' },
      { w: 'thank you', fa: 'ممنون', pr: 'THANK yoo', prFa: 'تَنک یو', ipa: 'ˈθæŋk juː', emoji: '🙌' },
      { w: 'sorry', fa: 'ببخشید', pr: 'SOR-ee', prFa: 'سوری', ipa: 'ˈsɒri', emoji: '😔' }
    ] },
    { t: 'listen', say: 'hello', q: 'کدوم کلمه رو شنیدی؟', opts: ['hello', 'sorry', 'please', 'goodbye'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'thank you', q: 'کدوم عبارت رو شنیدی؟', opts: ['good night', 'thank you', 'good morning', 'goodbye'], a: 1, skill: 'listening' },
    { t: 'listenpair', pair: ['hi', 'high'], a: 0, say: 'hi', q: 'کدوم رو شنیدی؟', skill: 'listening' },
    { t: 'choice', show: 'Good morning!', q: 'این یعنی…؟', opts: ['صبح بخیر', 'شب بخیر', 'خداحافظ', 'ببخشید'], a: 0, skill: 'reading' },
    { t: 'choice', q: 'موقع رفتن از خونه به مامانت چی می‌گی؟', opts: ['Goodbye!', 'Good morning!', 'Hello!', 'Thank you!'], a: 0, why: 'برای خداحافظی می‌گیم Goodbye یا Bye؛ Hello برای شروعِ سلامه.', skill: 'reading' },
    { t: 'match', q: 'هر عبارت رو به معنی‌ش وصل کن', pairs: [['hello', 'سلام'], ['goodbye', 'خداحافظ'], ['please', 'لطفاً'], ['sorry', 'ببخشید'], ['thank you', 'ممنون']], skill: 'reading' },
    { t: 'dialogue', title: 'اولین آشنایی', lines: [
      { who: 'Sara', en: 'Hi! I am Sara.', fa: 'سلام! من سارا هستم.' },
      { who: 'Ali', en: 'Hello, Sara. I am Ali.', fa: 'سلام سارا. من علی هستم.' },
      { who: 'Sara', en: 'Nice to meet you, Ali.', fa: 'از آشنایی با تو خوشحالم علی.' },
      { who: 'Ali', en: 'Nice to meet you too. Goodbye!', fa: 'من هم همین‌طور. خداحافظ!' },
      { who: 'Sara', en: 'See you tomorrow!', fa: 'فردا می‌بینمت!' }
    ], role: 2, skill: 'speaking' },
    { t: 'speak', say: 'Good morning! Nice to meet you.', show: 'Good morning! Nice to meet you.', q: 'این دو جمله رو بلند بگو', tip: 'TH در thank را با نوک زبون بین دندون‌ها بگو.', skill: 'speaking' },
    { t: 'unscramble', words: ['Nice', 'to', 'meet', 'you'], a: 'Nice to meet you', fa: 'از آشنایی با تو خوشحالم', skill: 'writing' },
    { t: 'fill', q: 'جمله‌ی خداحافظی رو کامل کن', text: 'Good ___! See you tomorrow.', a: 'night', opts: ['night', 'morning', 'name', 'day'], say: 'Good night! See you tomorrow.', why: 'Good night یعنی شب‌بخیر و برای خداحافظیِ شب استفاده می‌شه.', skill: 'writing' },
    { t: 'choice', show: 'How are you?', q: 'بهترین جواب کدومه؟', opts: ['I am fine, thanks.', 'Goodbye!', 'My name is Ali.', 'Good night.'], a: 0, why: 'How are you? یعنی «چطوری؟» و جوابش I am fine, thanks است.', skill: 'reading' }
  ] },

  /* ─────────────────────────── st-02 ─────────────────────────── */
  { id: 'a1-02', unit: 'a1-u1', steps: [
    { t: 'info', html: '<p>حالا خودت را معرفی کن! سه راه ساده داریم:</p><ul><li><span class="say" data-say="I am Sara.">I am Sara.</span> (خودمانی و کوتاه)</li><li><span class="say" data-say="My name is Sara.">My name is Sara.</span> (کمی رسمی‌تر)</li><li><span class="say" data-say="This is my friend, Ali.">This is my friend, Ali.</span> (معرفیِ کسِ دیگر)</li></ul><div class="tip">اسم کوچک می‌شه <b>first name</b> و اسم خانوادگی می‌شه <b>last name</b>.</div>' },
    { t: 'vocab', title: 'کلمه‌های معرفی', items: [
      { w: 'name', fa: 'اسم', pr: 'naym', prFa: 'نِیم', ipa: 'neɪm', emoji: '🪪' },
      { w: 'first name', fa: 'نام کوچک', pr: 'FERST naym', prFa: 'فِرست نِیم', ipa: 'fɜːrst neɪm', emoji: '1️⃣' },
      { w: 'last name', fa: 'نام خانوادگی', pr: 'LAST naym', prFa: 'لَست نِیم', ipa: 'læst neɪm', emoji: '📛' },
      { w: 'friend', fa: 'دوست', pr: 'frend', prFa: 'فرِند', ipa: 'frend', emoji: '🤝' },
      { w: 'teacher', fa: 'معلم', pr: 'TEE-cher', prFa: 'تیچِر', ipa: 'ˈtiːtʃər', emoji: '🧑‍🏫' },
      { w: 'student', fa: 'دانش‌آموز، دانشجو', pr: 'STOO-dent', prFa: 'استیودِنت', ipa: 'ˈstuːdənt', emoji: '🎒' },
      { w: 'meet', fa: 'آشنا شدن، ملاقات کردن', pr: 'meet', prFa: 'میت', ipa: 'miːt', emoji: '🤝' },
      { w: 'nice', fa: 'خوب، قشنگ', pr: 'nais', prFa: 'نایس', ipa: 'naɪs', emoji: '😊' }
    ] },
    { t: 'choice', show: 'My name is Sara.', q: 'این جمله یعنی…؟', opts: ['اسم من ساراست.', 'من سارا رو دوست دارم.', 'سارا کجاست؟', 'اسم تو چیه؟'], a: 0, skill: 'reading' },
    { t: 'listen', say: 'What is your name?', q: 'چی پرسید؟', opts: ['What is your name?', 'How old are you?', 'Where are you from?', 'How are you?'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'I am a student.', q: 'چی گفت؟', opts: ['I am a student.', 'I am a teacher.', 'I am a friend.', 'I am fine.'], a: 0, skill: 'listening' },
    { t: 'type', q: '«دوستم» رو به انگلیسی بنویس', a: ['my friend', 'friend'], hint: 'دو کلمه‌ست: my + friend', skill: 'writing' },
    { t: 'fill', q: 'جای خالی رو پر کن', text: 'Nice to ___ you, Sara.', a: 'meet', opts: ['meet', 'name', 'friend', 'student'], say: 'Nice to meet you, Sara.', skill: 'writing' },
    { t: 'fill', q: 'این هم با «my»', text: 'This is ___ friend, Ali.', a: 'my', opts: ['my', 'I', 'me', 'name'], say: 'This is my friend, Ali.', why: 'my یعنی «ـَم»: my friend یعنی دوستم.', skill: 'writing' },
    { t: 'unscramble', words: ['is', 'My', 'Ali', 'name'], a: 'My name is Ali', fa: 'اسم من علی است', skill: 'writing' },
    { t: 'dialogue', title: 'روز اول کلاس', lines: [
      { who: 'Ali', en: 'Good morning! My name is Ali. What is your name?', fa: 'صبح بخیر! اسم من علی است. اسم تو چیه؟' },
      { who: 'Sara', en: 'Hi Ali! I am Sara.', fa: 'سلام علی! من سارا هستم.' },
      { who: 'Ali', en: 'Nice to meet you, Sara.', fa: 'از آشنایی با تو خوشحالم سارا.' },
      { who: 'Sara', en: 'Nice to meet you too. Are you a student?', fa: 'من هم همین‌طور. تو دانش‌آموزی؟' },
      { who: 'Ali', en: 'Yes, I am. I am a student.', fa: 'بله. من دانش‌آموزم.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'What is your name?', qFa: 'اسمت چیه؟', model: 'My name is Amir. I am a student.', modelFa: 'اسم من امیر است. من دانش‌آموزم.', tip: 'اول اسمت رو بگو، بعد یه جمله درباره‌ی خودت اضافه کن.', skill: 'speaking' },
    { t: 'speak', say: 'This is my friend. Her name is Sara.', show: 'This is my friend. Her name is Sara.', q: 'دو جمله رو بلند بگو', skill: 'speaking' },
    { t: 'keytyping', text: 'my name is ali', label: 'این جمله رو تایپ کن', skill: 'writing' }
  ] },

  /* ─────────────────────────── st-03 ─────────────────────────── */
  { id: 'a1-03', unit: 'a1-u1', steps: [
    { t: 'info', html: '<p>اهل کجایی؟ 🙋</p><p>سؤال: <span class="say" data-say="Where are you from?">Where are you from?</span></p><p>جواب: <span class="say" data-say="I am from Iran. I am Iranian.">I am from Iran.</span> / <span class="say" data-say="I am Iranian.">I am Iranian.</span></p><table><tr><th>کشور</th><th>ملیت</th></tr><tr><td>Iran</td><td>Iranian</td></tr><tr><td>England</td><td>English</td></tr><tr><td>America</td><td>American</td></tr><tr><td>Turkey</td><td>Turkish</td></tr></table><div class="tip">اسم کشور و ملیت با <b>حرف بزرگ</b> نوشته می‌شه: Iran، Iranian.</div>' },
    { t: 'vocab', title: 'کشورها و ملیت‌ها', items: [
      { w: 'Iran', fa: 'ایران', pr: 'ee-RAHN', prFa: 'ایران', ipa: 'ɪˈrɑːn', emoji: '🇮🇷' },
      { w: 'Iranian', fa: 'ایرانی', pr: 'ee-RAH-nee-ən', prFa: 'ایرانی‌اَن', ipa: 'ɪˈrɑːniən', emoji: '🇮🇷' },
      { w: 'England', fa: 'انگلستان', pr: 'ING-glənd', prFa: 'اینگلِند', ipa: 'ˈɪŋglənd', emoji: '🇬🇧' },
      { w: 'English', fa: 'انگلیسی', pr: 'ING-glish', prFa: 'اینگلیش', ipa: 'ˈɪŋglɪʃ', emoji: '🔤' },
      { w: 'America', fa: 'آمریکا', pr: 'ə-MER-ə-kə', prFa: 'اَمِریکا', ipa: 'əˈmerɪkə', emoji: '🇺🇸' },
      { w: 'American', fa: 'آمریکایی', pr: 'ə-MER-ə-kən', prFa: 'اَمِریکَن', ipa: 'əˈmerɪkən', emoji: '🇺🇸' },
      { w: 'Turkey', fa: 'ترکیه', pr: 'TER-kee', prFa: 'تِرکی', ipa: 'ˈtɜːrki', emoji: '🇹🇷' },
      { w: 'Turkish', fa: 'ترکی', pr: 'TER-kish', prFa: 'تِرکیش', ipa: 'ˈtɜːrkɪʃ', emoji: '🇹🇷' }
    ] },
    { t: 'listen', say: 'Where are you from?', q: 'چی پرسید؟', opts: ['Where are you from?', 'What is your name?', 'How old are you?', 'How are you?'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'I am Iranian.', q: 'چه ملیتی داره؟', opts: ['ایرانی', 'آمریکایی', 'انگلیسی', 'ترکی'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'I am from Turkey.', q: 'اهل کجاست؟', opts: ['ترکیه', 'ایران', 'آمریکا', 'انگلستان'], a: 0, skill: 'reading' },
    { t: 'choice', q: 'ملیت کسی که از انگلیس است چیه؟', opts: ['English', 'England', 'Englandian', 'Britany'], a: 0, why: 'کشور می‌شه England و ملیت می‌شه English.', skill: 'reading' },
    { t: 'match', q: 'هر کشور رو به ملیتش وصل کن', pairs: [['Iran', 'Iranian'], ['England', 'English'], ['America', 'American'], ['Turkey', 'Turkish'], ['English', 'انگلیسی']], skill: 'reading' },
    { t: 'fill', q: 'حرف اضافه‌ی درست رو بذار', text: 'I am ___ Iran.', a: 'from', opts: ['from', 'in', 'at', 'of'], say: 'I am from Iran.', why: 'برای گفتن اهلِ جایی بودن از from استفاده می‌کنیم.', skill: 'writing' },
    { t: 'fill', q: 'ملیت رو بنویس', text: 'My country is Iran. I am ___.', a: 'Iranian', opts: ['Iranian', 'Iran', 'Iranians', 'Irani'], say: 'My country is Iran. I am Iranian.', skill: 'writing' },
    { t: 'unscramble', words: ['from', 'I', 'Iran', 'am'], a: 'I am from Iran', fa: 'من اهل ایران هستم', skill: 'writing' },
    { t: 'read', title: 'Two friends', text: 'Ali is from Iran. He is Iranian. Tom is from England. He is English. They are friends. They are students in the same class.', fa: 'علی اهل ایران است. او ایرانی است. تام اهل انگلستان است. او انگلیسی است. آن‌ها دوست هستند. آن‌ها دانش‌آموزِ یک کلاس هستند.', questions: [
      { q: 'Where is Ali from?', opts: ['Iran', 'England', 'Turkey'], a: 0 },
      { q: 'Is Tom English?', opts: ['Yes, he is.', 'No, he is not.'], a: 0 },
      { q: 'Are they friends?', opts: ['Yes, they are.', 'No, they are not.'], a: 0 }
    ], skill: 'reading' },
    { t: 'speak', say: 'I am from Iran. I am Iranian. Where are you from?', show: 'I am from Iran. I am Iranian. Where are you from?', q: 'این سه جمله رو بلند بگو', skill: 'speaking' },
    { t: 'speakq', q: 'Where are you from?', qFa: 'اهل کجایی؟', model: 'I am from Iran. I am Iranian.', modelFa: 'من اهل ایران هستم. ایرانی‌ام.', skill: 'speaking' }
  ] },

  /* ─────────────────────────── st-04 ─────────────────────────── */
  { id: 'a1-04', unit: 'a1-u1', steps: [
    { t: 'info', html: '<p>عددها رو بشمر! 🔢</p><div class="big">1 · 2 · 3 · 4 · 5 · 6 · 7 · 8 · 9 · 10</div><p>و برای سن می‌پرسیم: <span class="say" data-say="How old are you?">How old are you?</span> — جواب: <span class="say" data-say="I am twelve years old.">I am twelve years old.</span></p><p><b>11 eleven · 12 twelve · 13 thirteen · 15 fifteen · 20 twenty</b></p><div class="tip">در انگلیسی بعد از عدد، اسم جمع می‌آد: <b>twelve year<u>s</u></b> old.</div>' },
    { t: 'vocab', title: 'عددها ۱ تا ۱۰', items: [
      { w: 'three', fa: 'سه (۳)', pr: 'three', prFa: 'ثری', ipa: 'θriː', emoji: '3️⃣' },
      { w: 'four', fa: 'چهار (۴)', pr: 'for', prFa: 'فور', ipa: 'fɔːr', emoji: '4️⃣' },
      { w: 'five', fa: 'پنج (۵)', pr: 'faiv', prFa: 'فایو', ipa: 'faɪv', emoji: '5️⃣' },
      { w: 'six', fa: 'شش (۶)', pr: 'siks', prFa: 'سیکس', ipa: 'sɪks', emoji: '6️⃣' },
      { w: 'seven', fa: 'هفت (۷)', pr: 'SEV-ən', prFa: 'سِوِن', ipa: 'ˈsevən', emoji: '7️⃣' },
      { w: 'eight', fa: 'هشت (۸)', pr: 'ayt', prFa: 'اِیت', ipa: 'eɪt', emoji: '8️⃣' },
      { w: 'nine', fa: 'نه (۹)', pr: 'nain', prFa: 'ناین', ipa: 'naɪn', emoji: '9️⃣' },
      { w: 'ten', fa: 'ده (۱۰)', pr: 'ten', prFa: 'تِن', ipa: 'ten', emoji: '🔟' }
    ] },
    { t: 'listen', say: 'seven', q: 'کدوم عدد رو شنیدی؟', opts: ['seven', 'eleven', 'three', 'nine'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'twelve', q: 'کدوم عدد رو شنیدی؟', opts: ['twelve', 'twenty', 'two', 'ten'], a: 0, skill: 'listening' },
    { t: 'choice', show: '9', q: 'این عدد به انگلیسی چیه؟', opts: ['nine', 'five', 'nineteen', 'seven'], a: 0, skill: 'reading' },
    { t: 'choice', show: 'fifteen', q: 'این عدد چنده؟', opts: ['۱۵', '۵۰', '۵', '۵۱'], a: 0, skill: 'reading' },
    { t: 'sort', q: 'هر عدد رو ببر توی گروه درستش', cats: ['۱ تا ۵', '۶ تا ۱۰'], items: [{ x: 'one', c: 0 }, { x: 'three', c: 0 }, { x: 'five', c: 0 }, { x: 'six', c: 1 }, { x: 'eight', c: 1 }, { x: 'ten', c: 1 }], skill: 'reading' },
    { t: 'type', q: '«هشت» رو به انگلیسی بنویس', a: ['eight'], skill: 'writing' },
    { t: 'fill', q: 'جمله‌ی سن رو کامل کن', text: 'I am ___ years old.', a: 'ten', opts: ['ten', 'teen', 'tenth', 'year'], say: 'I am ten years old.', skill: 'writing' },
    { t: 'unscramble', words: ['old', 'are', 'How', 'you'], a: 'How old are you', fa: 'چند سالته؟', skill: 'writing' },
    { t: 'tf', items: [{ s: '«seven» یعنی ۷.', v: true }, { s: '«ten» یعنی ۱۲.', v: false, why: 'ten یعنی ۱۰؛ twelve یعنی ۱۲.' }, { s: 'برای پرسیدن سن می‌گیم: How old are you?', v: true }], skill: 'reading' },
    { t: 'speak', say: 'I am twelve years old.', show: 'I am twelve years old.', q: 'جملت رو با سن خودت بگو', tip: 'years را «ییرز» تلفظ کن، با s آخر.', skill: 'speaking' },
    { t: 'speakq', q: 'How old are you?', qFa: 'چند سالته؟', model: 'I am fifteen years old.', modelFa: 'من پانزده ساله هستم.', skill: 'speaking' }
  ] },

  /* ─────────────────────────── st-05 ─────────────────────────── */
  { id: 'a1-05', unit: 'a1-u2', steps: [
    { t: 'info', html: '<p>با دست اشاره کن! 👉</p><p><b>this</b> = این (نزدیک) · <b>that</b> = آن (دور)</p><p><b>these</b> = این‌ها · <b>those</b> = آن‌ها (برای چند چیز)</p><p>سؤال: <span class="say" data-say="What is this?">What is this?</span> — جواب: <span class="say" data-say="This is a book.">This is a book.</span></p><div class="tip">برای یک چیز می‌گیم this/that و برای چند چیز these/those؛ فعل هم عوض می‌شه: <span dir="ltr">this <b>is</b> / these <b>are</b>.</span></div>' },
    { t: 'vocab', title: 'چیزهای اطراف ما', items: [
      { w: 'this', fa: 'این (نزدیک)', pr: 'this', prFa: 'دیس', ipa: 'ðɪs', emoji: '👉' },
      { w: 'that', fa: 'آن (دور)', pr: 'that', prFa: 'دَت', ipa: 'ðæt', emoji: '👈' },
      { w: 'these', fa: 'این‌ها', pr: 'theez', prFa: 'دییز', ipa: 'ðiːz', emoji: '👉👉' },
      { w: 'those', fa: 'آن‌ها', pr: 'thohz', prFa: 'دوز', ipa: 'ðoʊz', emoji: '👈👈' },
      { w: 'book', fa: 'کتاب', pr: 'book', prFa: 'بوک', ipa: 'bʊk', emoji: '📕' },
      { w: 'pen', fa: 'خودکار', pr: 'pen', prFa: 'پِن', ipa: 'pen', emoji: '🖊️' },
      { w: 'phone', fa: 'تلفن همراه', pr: 'fohn', prFa: 'فون', ipa: 'foʊn', emoji: '📱' },
      { w: 'door', fa: 'در', pr: 'dor', prFa: 'دور', ipa: 'dɔːr', emoji: '🚪' }
    ] },
    { t: 'listen', say: 'What is this?', q: 'چی پرسید؟', opts: ['What is this?', 'What is that?', 'Who is this?', 'How are you?'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'These are my books.', q: 'چی گفت؟', opts: ['این‌ها کتاب‌های من هستند.', 'این کتاب من است.', 'آن‌ها کتاب‌های من هستند.', 'کتاب من کجاست؟'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'This is a book.', q: 'این جمله یعنی…؟', opts: ['این یک کتاب است.', 'آن یک کتاب است.', 'این‌ها کتاب هستند.', 'کتاب من است.'], a: 0, skill: 'reading' },
    { t: 'choice', q: 'برای چیزی که دور است چی می‌گیم؟', opts: ['that', 'this', 'these', 'it'], a: 0, why: 'this برای نزدیک و that برای دور است.', skill: 'reading' },
    { t: 'fill', q: 'جای خالی رو پر کن', text: '___ is my phone.', a: 'This', opts: ['This', 'These', 'Those', 'They'], say: 'This is my phone.', skill: 'writing' },
    { t: 'fill', q: 'اینجا چند تا کتاب است', text: '___ are my books.', a: 'These', opts: ['These', 'This', 'That', 'It'], say: 'These are my books.', why: 'books جمع است، پس These are درست است.', skill: 'writing' },
    { t: 'unscramble', words: ['a', 'This', 'book', 'is'], a: 'This is a book', fa: 'این یک کتاب است', skill: 'writing' },
    { t: 'speak', say: 'This is a book. That is a door.', show: 'This is a book. That is a door.', q: 'با دست اشاره کن و بگو', tip: 'this را «دیس» و that را «دَت» بگو.', skill: 'speaking' },
    { t: 'speakq', q: 'What is this?', qFa: 'این چیه؟ (به یک وسیله اشاره کن)', model: 'This is a pen.', modelFa: 'این یک خودکار است.', skill: 'speaking' },
    { t: 'keytyping', text: 'this is a book', label: 'این جمله رو تایپ کن', skill: 'writing' }
  ] },

  /* ─────────────────────────── st-06 ─────────────────────────── */
  { id: 'a1-06', unit: 'a1-u2', steps: [
    { t: 'info', html: '<p>قبل از اسم، یکی از این دو تا می‌آد:</p><ul><li><b>a</b> قبل از صدای بی‌صدادار: a book، a pen، a car</li><li><b>an</b> قبل از صدای صدادار: an apple، an egg، an orange</li></ul><p>برای جمع، معمولاً <b>-s</b> اضافه می‌شه: book → books. بعضی‌ها <b>-es</b> می‌گیرن: box → boxes. چند تا هم بی‌قاعده‌اند: child → children، man → men، woman → women.</p><div class="tip">صدای اول مهمه، نه حرف اول: an hour (چون h خوانده نمی‌شه) و a university (چون «یو» صدای بی‌صداداره).</div>' },
    { t: 'vocab', title: 'اسم‌ها و جمع‌شان', items: [
      { w: 'book', fa: 'کتاب', pr: 'book', prFa: 'بوک', ipa: 'bʊk', emoji: '📕', ex: 'two books', exFa: 'دو کتاب' },
      { w: 'apple', fa: 'سیب', pr: 'A-pəl', prFa: 'اَپل', ipa: 'ˈæpl', emoji: '🍎', ex: 'an apple', exFa: 'یک سیب' },
      { w: 'box', fa: 'جعبه', pr: 'boks', prFa: 'باکس', ipa: 'bɒks', emoji: '📦', ex: 'three boxes', exFa: 'سه جعبه' },
      { w: 'bus', fa: 'اتوبوس', pr: 'bəs', prFa: 'بَس', ipa: 'bʌs', emoji: '🚌', ex: 'two buses', exFa: 'دو اتوبوس' },
      { w: 'child', fa: 'کودک', pr: 'chaild', prFa: 'چایلد', ipa: 'tʃaɪld', emoji: '🧒', ex: 'two children', exFa: 'دو کودک' },
      { w: 'man', fa: 'مرد', pr: 'man', prFa: 'مَن', ipa: 'mæn', emoji: '👨', ex: 'three men', exFa: 'سه مرد' },
      { w: 'woman', fa: 'زن', pr: 'WOO-mən', prFa: 'وومَن', ipa: 'ˈwʊmən', emoji: '👩', ex: 'two women', exFa: 'دو زن' },
      { w: 'city', fa: 'شهر', pr: 'SI-tee', prFa: 'سیتی', ipa: 'ˈsɪti', emoji: '🏙️', ex: 'big cities', exFa: 'شهرهای بزرگ' }
    ] },
    { t: 'listen', say: 'children', q: 'کدوم شکل جمع رو شنیدی؟', opts: ['children', 'childs', 'childes', 'child'], a: 0, skill: 'listening' },
    { t: 'sort', q: 'هر کلمه با a یا an می‌آد؟', cats: ['a', 'an'], items: [{ x: 'book', c: 0 }, { x: 'apple', c: 1 }, { x: 'pen', c: 0 }, { x: 'orange', c: 1 }, { x: 'bus', c: 0 }, { x: 'egg', c: 1 }], skill: 'reading' },
    { t: 'choice', q: 'کدوم درسته؟', opts: ['an apple', 'a apple', 'an apples', 'a apples'], a: 0, why: 'apple با صدای صدادار شروع می‌شه و مفرده، پس an apple.', skill: 'reading' },
    { t: 'match', q: 'مفرد و جمع رو وصل کن', pairs: [['book', 'books'], ['box', 'boxes'], ['child', 'children'], ['man', 'men'], ['city', 'cities']], skill: 'reading' },
    { t: 'fill', q: 'حرف تعریف درست رو بذار', text: 'I have ___ apple.', a: 'an', opts: ['an', 'a', 'some', 'the'], say: 'I have an apple.', skill: 'writing' },
    { t: 'fill', q: 'جمعِ child رو بنویس', text: 'There are two ___ here.', a: 'children', opts: ['children', 'childs', 'childes', 'child'], say: 'There are two children here.', skill: 'writing' },
    { t: 'type', q: 'جمعِ «box» چی می‌شه؟', a: ['boxes'], skill: 'writing' },
    { t: 'choice', show: 'two children', q: 'این یعنی…؟', opts: ['دو کودک', 'دو کودک‌ها', 'یک کودک', 'دو کلاس'], a: 0, skill: 'reading' },
    { t: 'speak', say: 'This is an apple. These are apples.', show: 'This is an apple. These are apples.', q: 'مفرد و جمع رو بلند بگو', skill: 'speaking' },
    { t: 'tf', items: [{ s: 'قبل از «apple» می‌گیم a.', v: false, why: 'apple با صدای صدادار شروع می‌شه: an apple.' }, { s: 'جمعِ «box» می‌شه boxes.', v: true }, { s: 'جمعِ «child» می‌شه childs.', v: false, why: 'جمعِ child می‌شه children.' }], skill: 'reading' }
  ] },

  /* ─────────────────────────── st-07 ─────────────────────────── */
  { id: 'a1-07', unit: 'a1-u2', steps: [
    { t: 'info', html: '<p>رنگ‌ها و صفت‌ها 🌈</p><p>در انگلیسی صفت <b>قبل از اسم</b> می‌آد: <span class="say" data-say="a red car">a red car</span>، <span class="say" data-say="a big house">a big house</span>.</p><p>اگه چند صفت باشه، رنگ نزدیک‌تر به اسم می‌آد: <b>a big red car</b>.</p><table><tr><th>رنگ</th><th>معنی</th></tr><tr><td>red</td><td>قرمز</td></tr><tr><td>blue</td><td>آبی</td></tr><tr><td>green</td><td>سبز</td></tr><tr><td>yellow</td><td>زرد</td></tr><tr><td>black</td><td>سیاه</td></tr><tr><td>white</td><td>سفید</td></tr></table><div class="tip">صفت هیچ‌وقت s جمع نمی‌گیره: two <b>big</b> cars (نه bigs).</div>' },
    { t: 'vocab', title: 'رنگ‌ها و صفت‌های پرکاربرد', items: [
      { w: 'red', fa: 'قرمز', pr: 'red', prFa: 'رِد', ipa: 'red', emoji: '🔴' },
      { w: 'blue', fa: 'آبی', pr: 'bloo', prFa: 'بلو', ipa: 'bluː', emoji: '🔵' },
      { w: 'green', fa: 'سبز', pr: 'green', prFa: 'گرین', ipa: 'ɡriːn', emoji: '🟢' },
      { w: 'yellow', fa: 'زرد', pr: 'YEL-oh', prFa: 'یِلو', ipa: 'ˈjeloʊ', emoji: '🟡' },
      { w: 'black', fa: 'سیاه', pr: 'blak', prFa: 'بلَک', ipa: 'blæk', emoji: '⚫' },
      { w: 'white', fa: 'سفید', pr: 'wait', prFa: 'وایت', ipa: 'waɪt', emoji: '⚪' },
      { w: 'big', fa: 'بزرگ', pr: 'big', prFa: 'بیگ', ipa: 'bɪɡ', emoji: '🐘' },
      { w: 'small', fa: 'کوچک', pr: 'smol', prFa: 'اسمول', ipa: 'smɔːl', emoji: '🐜' }
    ] },
    { t: 'listen', say: 'green', q: 'کدوم رنگ رو شنیدی؟', opts: ['green', 'grey', 'red', 'blue'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'The car is red.', q: 'ماشین چه رنگیه؟', opts: ['قرمز', 'آبی', 'سبز', 'زرد'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'a blue car', q: 'یعنی…؟', opts: ['یک ماشین آبی', 'یک ماشین قرمز', 'دو ماشین آبی', 'ماشین کجاست؟'], a: 0, skill: 'reading' },
    { t: 'choice', q: 'متضادِ «big» چیه؟', opts: ['small', 'white', 'good', 'big'], a: 0, why: 'big یعنی بزرگ و small یعنی کوچک.', skill: 'reading' },
    { t: 'match', q: 'رنگ و معنی‌ش رو وصل کن', pairs: [['red', 'قرمز'], ['blue', 'آبی'], ['green', 'سبز'], ['yellow', 'زرد'], ['black', 'سیاه']], skill: 'reading' },
    { t: 'fill', q: 'رنگ خورشید رو بگو', text: 'The sun is ___.', a: 'yellow', opts: ['yellow', 'blue', 'black', 'white'], say: 'The sun is yellow.', skill: 'writing' },
    { t: 'fill', q: 'یک صفت مناسب بذار', text: 'An elephant is ___.', a: 'big', opts: ['big', 'small', 'red', 'green'], say: 'An elephant is big.', skill: 'writing' },
    { t: 'read', title: 'My room', text: 'This is my room. The door is white. My bed is blue and my desk is brown. I have a big red book. My cat is small and black.', fa: 'این اتاق من است. در، سفید است. تخت من آبی است و میز تحریرم قهوه‌ای. من یک کتاب بزرگِ قرمز دارم. گربه‌ی من کوچک و سیاه است.', questions: [
      { q: 'What colour is the door?', opts: ['white', 'blue', 'red'], a: 0 },
      { q: 'Is the cat big?', opts: ['No, it is small.', 'Yes, it is big.', 'No, it is blue.'], a: 0 },
      { q: 'What colour is the book?', opts: ['red', 'black', 'blue'], a: 0 }
    ], skill: 'reading' },
    { t: 'speak', say: 'The car is red. The sky is blue.', show: 'The car is red. The sky is blue.', q: 'دو جمله رو بلند بگو', skill: 'speaking' }
  ] },

  /* ─────────────────────────── st-08 ─────────────────────────── */
  { id: 'a1-08', unit: 'a1-u2', steps: [
    { t: 'info', html: '<p>خانواده و مالکیت 👨‍👩‍👧</p><p>ضمیرهای ملکی: <b>my</b> (مال من) · <b>your</b> (مال تو) · <b>his</b> (مال او، مرد) · <b>her</b> (مال او، زن)</p><p>یا با apostrophe s: <span class="say" data-say="Sara\'s brother">Sara\'s brother</span> = برادرِ سارا.</p><div class="tip">\'s فقط برای انسان و حیوان به‌کار می‌ره؛ برای اشیا می‌گیم <b>the door of the car</b> (نه car\'s door).</div>' },
    { t: 'vocab', title: 'خانواده', items: [
      { w: 'mother', fa: 'مادر', pr: 'MUTH-er', prFa: 'مَدِر', ipa: 'ˈmʌðər', emoji: '👩' },
      { w: 'father', fa: 'پدر', pr: 'FAH-ther', prFa: 'فادِر', ipa: 'ˈfɑːðər', emoji: '👨' },
      { w: 'sister', fa: 'خواهر', pr: 'SIS-ter', prFa: 'سیستِر', ipa: 'ˈsɪstər', emoji: '👧' },
      { w: 'brother', fa: 'برادر', pr: 'BRUTH-er', prFa: 'برَدِر', ipa: 'ˈbrʌðər', emoji: '👦' },
      { w: 'family', fa: 'خانواده', pr: 'FAM-ə-lee', prFa: 'فَمِلی', ipa: 'ˈfæməli', emoji: '👨‍👩‍👧' },
      { w: 'son', fa: 'پسر (فرزند)', pr: 'sən', prFa: 'سَن', ipa: 'sʌn', emoji: '🧒' },
      { w: 'daughter', fa: 'دختر (فرزند)', pr: 'DOR-ter', prFa: 'دُرتِر', ipa: 'ˈdɔːtər', emoji: '👧' },
      { w: 'parents', fa: 'والدین', pr: 'PAIR-ənts', prFa: 'پِرِنتس', ipa: 'ˈpeərənts', emoji: '👫' }
    ] },
    { t: 'listen', say: 'This is my sister.', q: 'این کیه؟', opts: ['خواهرم', 'مادرم', 'دخترم', 'دوستم'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'Her name is Sara.', q: 'اسم کی ساراست؟', opts: ['او (زن)', 'او (مرد)', 'من', 'تو'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'Sara is Ali’s sister.', q: 'سارا نسبت به علی چیه؟', opts: ['خواهر علی', 'مادر علی', 'دختر علی', 'معلم علی'], a: 0, skill: 'reading' },
    { t: 'choice', q: 'برای «مادرِ علی» کدوم درسته؟', opts: ['Ali’s mother', 'mother Ali’s', 'Ali mother', 'the mother Ali'], a: 0, why: 'مالکیت با ’s بعد از اسمِ صاحبش می‌آد: Ali’s mother.', skill: 'reading' },
    { t: 'match', q: 'کلمه و معنی رو وصل کن', pairs: [['mother', 'مادر'], ['father', 'پدر'], ['sister', 'خواهر'], ['brother', 'برادر'], ['parents', 'والدین']], skill: 'reading' },
    { t: 'fill', q: 'مالکیت رو با ’s بساز', text: '___ mother is a teacher. (علی)', a: 'Ali’s', opts: ['Ali’s', 'Alis', 'Ali', 'His'], say: 'Ali’s mother is a teacher.', skill: 'writing' },
    { t: 'fill', q: 'جای خالی رو پر کن', text: 'This is my ___. She is ten.', a: 'sister', opts: ['sister', 'brother', 'father', 'son'], say: 'This is my sister. She is ten.', why: 'She نشان می‌دهد که درباره‌ی یک دختر/زن حرف می‌زنیم.', skill: 'writing' },
    { t: 'read', title: 'My family', text: 'This is my family. My father is Reza and my mother is Mina. I have one brother. His name is Omid. He is a student. My sister Sara is a teacher. We are five people in our family.', fa: 'این خانواده‌ی من است. پدرم رضاست و مادرم مینا. یک برادر دارم. اسمش امید است. او دانش‌آموز است. خواهرم سارا معلم است. ما پنج نفر در خانواده‌مان هستیم.', questions: [
      { q: 'What is the mother’s name?', opts: ['Mina', 'Sara', 'Reza'], a: 0 },
      { q: 'Who is a teacher?', opts: ['Sara', 'Omid', 'Reza'], a: 0 },
      { q: 'How many people are in the family?', opts: ['five', 'four', 'three'], a: 0 }
    ], skill: 'reading' },
    { t: 'speak', say: 'This is my family. This is my mother.', show: 'This is my family. This is my mother.', q: 'خانواده‌ات رو معرفی کن', skill: 'speaking' },
    { t: 'speakq', q: 'Tell me about your family.', qFa: 'درباره‌ی خانواده‌ات بگو.', model: 'This is my family. This is my father and this is my mother. I have one sister.', modelFa: 'این خانواده‌ی من است. این پدرم است و این مادرم. یک خواهر دارم.', skill: 'speaking' }
  ] },

  /* ─────────────────────────── st-09 ─────────────────────────── */
  { id: 'a1-09', unit: 'a1-u2', steps: [
    { t: 'info', html: '<p>داشتن = <b>have</b> / <b>has</b> 🎁</p><p>I / you / we / they → <b>have</b> · he / she / it → <b>has</b></p><p><span class="say" data-say="I have a bike.">I have a bike.</span> · <span class="say" data-say="She has a bike.">She has a bike.</span></p><p>سؤال: <span class="say" data-say="Do you have a pet?">Do you have a pet?</span> — جواب: Yes, I do. / No, I don’t.</p><div class="tip">بعد از has دیگر s جمع نمی‌آید؛ «has a car» درست است.</div>' },
    { t: 'vocab', title: 'چیزهایی که داریم', items: [
      { w: 'have', fa: 'داشتن', pr: 'hav', prFa: 'هَو', ipa: 'hæv', emoji: '🎁' },
      { w: 'has', fa: 'دارد (برای he/she/it)', pr: 'haz', prFa: 'هَز', ipa: 'hæz', emoji: '✅' },
      { w: 'car', fa: 'ماشین', pr: 'kar', prFa: 'کار', ipa: 'kɑːr', emoji: '🚗' },
      { w: 'house', fa: 'خانه', pr: 'hows', prFa: 'هاوس', ipa: 'haʊs', emoji: '🏠' },
      { w: 'cat', fa: 'گربه', pr: 'kat', prFa: 'کَت', ipa: 'kæt', emoji: '🐱' },
      { w: 'dog', fa: 'سگ', pr: 'dog', prFa: 'داگ', ipa: 'dɒɡ', emoji: '🐶' },
      { w: 'bike', fa: 'دوچرخه', pr: 'baik', prFa: 'بایک', ipa: 'baɪk', emoji: '🚲' },
      { w: 'computer', fa: 'کامپیوتر', pr: 'kəm-PYOO-ter', prFa: 'کامپیوتِر', ipa: 'kəmˈpjuːtər', emoji: '💻' }
    ] },
    { t: 'listen', say: 'I have a dog.', q: 'چی گفت؟', opts: ['من یک سگ دارم.', 'من یک گربه دارم.', 'او یک سگ دارد.', 'سگ من کجاست؟'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'She has a bike.', q: 'او چی داره؟', opts: ['دوچرخه', 'ماشین', 'خانه', 'کامپیوتر'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'He has a car.', q: 'چرا has؟', opts: ['چون فاعل he است', 'چون car مفرده', 'چون جمله سؤاله', 'چون گذشته است'], a: 0, skill: 'reading' },
    { t: 'fill', q: 'have یا has؟', text: 'She ___ a cat.', a: 'has', opts: ['has', 'have', 'haves', 'is'], say: 'She has a cat.', skill: 'writing' },
    { t: 'fill', q: 'این بار با I', text: 'I ___ two brothers.', a: 'have', opts: ['have', 'has', 'am', 'do'], say: 'I have two brothers.', skill: 'writing' },
    { t: 'unscramble', words: ['a', 'I', 'new', 'have', 'bike'], a: 'I have a new bike', fa: 'من یک دوچرخه‌ی نو دارم', skill: 'writing' },
    { t: 'type', q: '«او یک گربه دارد» (she) رو بنویس', a: ['she has a cat', 'She has a cat.'], hint: 'she + has + a cat', skill: 'writing' },
    { t: 'tf', items: [{ s: 'با «he» می‌گیم he have a car.', v: false, why: 'با he/she/it فعل has می‌شود: he has a car.' }, { s: 'Do you have a pet? یعنی «حیوان خانگی داری؟»', v: true }, { s: 'بعد از has، اسم جمع هم می‌تواند بیاید: She has two cats.', v: true }], skill: 'reading' },
    { t: 'speak', say: 'I have a bike. She has a cat.', show: 'I have a bike. She has a cat.', q: 'دو جمله رو بلند بگو', skill: 'speaking' },
    { t: 'speakq', q: 'Do you have a pet?', qFa: 'حیوان خانگی داری؟', model: 'Yes, I do. I have a small cat. Her name is Lily.', modelFa: 'بله دارم. یک گربه‌ی کوچک دارم. اسمش لیلی است.', skill: 'speaking' }
  ] },

  /* ─────────────────────────── st-10 ─────────────────────────── */
  { id: 'a1-10', unit: 'a1-u2', steps: [
    { t: 'info', html: '<p>مکان‌ها و حروف اضافه‌ی مکان 📍</p><table><tr><th>حرف اضافه</th><th>معنی</th></tr><tr><td>in</td><td>داخلِ</td></tr><tr><td>on</td><td>روی</td></tr><tr><td>under</td><td>زیرِ</td></tr><tr><td>next to</td><td>کنارِ</td></tr></table><p><span class="say" data-say="The cat is under the table.">The cat is under the table.</span></p><div class="tip">برای جاهایی مثل مدرسه و خانه، «at» هم زیاد می‌آید: at school، at home.</div>' },
    { t: 'vocab', title: 'مکان‌ها و حروف اضافه', items: [
      { w: 'school', fa: 'مدرسه', pr: 'skool', prFa: 'اسکول', ipa: 'skuːl', emoji: '🏫' },
      { w: 'home', fa: 'خانه', pr: 'hohm', prFa: 'هوم', ipa: 'hoʊm', emoji: '🏡' },
      { w: 'shop', fa: 'فروشگاه', pr: 'shop', prFa: 'شاپ', ipa: 'ʃɒp', emoji: '🏪' },
      { w: 'park', fa: 'پارک', pr: 'park', prFa: 'پارک', ipa: 'pɑːrk', emoji: '🌳' },
      { w: 'street', fa: 'خیابان', pr: 'street', prFa: 'استریت', ipa: 'striːt', emoji: '🛣️' },
      { w: 'in', fa: 'داخلِ', pr: 'in', prFa: 'این', ipa: 'ɪn', emoji: '📥' },
      { w: 'on', fa: 'روی', pr: 'on', prFa: 'آن', ipa: 'ɒn', emoji: '⬆️' },
      { w: 'under', fa: 'زیرِ', pr: 'UN-der', prFa: 'اَندِر', ipa: 'ˈʌndər', emoji: '⬇️' }
    ] },
    { t: 'listen', say: 'The cat is under the table.', q: 'گربه کجاست؟', opts: ['زیر میز', 'روی میز', 'داخل میز', 'کنار میز'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'I am at home.', q: 'کجاست؟', opts: ['خانه', 'مدرسه', 'پارک', 'فروشگاه'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'in the box', q: 'یعنی…؟', opts: ['داخل جعبه', 'روی جعبه', 'زیر جعبه', 'کنار جعبه'], a: 0, skill: 'reading' },
    { t: 'sort', q: 'مکان یا حرف اضافه؟', cats: ['مکان', 'حرف اضافه'], items: [{ x: 'school', c: 0 }, { x: 'park', c: 0 }, { x: 'in', c: 1 }, { x: 'under', c: 1 }, { x: 'shop', c: 0 }, { x: 'on', c: 1 }], skill: 'reading' },
    { t: 'fill', q: 'حرف اضافه‌ی درست رو بذار', text: 'The book is ___ the table.', a: 'on', opts: ['on', 'in', 'under', 'at'], say: 'The book is on the table.', skill: 'writing' },
    { t: 'fill', q: 'این یکی داخلِ جعبه است', text: 'The cat is ___ the box.', a: 'in', opts: ['in', 'on', 'next', 'at'], say: 'The cat is in the box.', skill: 'writing' },
    { t: 'unscramble', words: ['is', 'The', 'under', 'cat', 'table', 'the'], a: 'The cat is under the table', fa: 'گربه زیر میز است', skill: 'writing' },
    { t: 'read', title: 'My street', text: 'I live in a small street. My school is next to the park. The shop is on this street. My home is near the shop. I go to school every day.', fa: 'من در یک خیابان کوچک زندگی می‌کنم. مدرسه‌ی من کنار پارک است. فروشگاه در این خیابان است. خانه‌ی من نزدیک فروشگاه است. هر روز به مدرسه می‌روم.', questions: [
      { q: 'Where is the school?', opts: ['next to the park', 'next to the shop', 'under the park'], a: 0 },
      { q: 'Where is the shop?', opts: ['on the street', 'in the school', 'under the park'], a: 0 }
    ], skill: 'reading' },
    { t: 'speak', say: 'My school is next to the park.', show: 'My school is next to the park.', q: 'محله‌ات رو توصیف کن', skill: 'speaking' },
    { t: 'speakq', q: 'Where is your school?', qFa: 'مدرسه‌ات کجاست؟', model: 'My school is on a small street. It is next to a park.', modelFa: 'مدرسه‌ی من در یک خیابان کوچک است. کنار یک پارک است.', skill: 'speaking' }
  ] },

  /* ─────────────────────────── st-11 ─────────────────────────── */
  { id: 'a1-11', unit: 'a1-u2', steps: [
    { t: 'info', html: '<p>وقتی می‌خوایم بگیم چیزی «هست»، از there is / there are استفاده می‌کنیم 🧺</p><p>یک چیز → <b>There is</b> a table in the room.</p><p>چند چیز → <b>There are</b> two chairs in the room.</p><p>سؤال: Is there a window? — Yes, there is. · Are there two windows? — No, there aren’t.</p><div class="tip">تلفظ: there با th گفته می‌شه، مثل «دِر» نرم؛ there is را «دِرِز» تلفظ نکن، جدا بگو: there is.</div>' },
    { t: 'vocab', title: 'داخل اتاق', items: [
      { w: 'room', fa: 'اتاق', pr: 'room', prFa: 'روم', ipa: 'ruːm', emoji: '🚪' },
      { w: 'table', fa: 'میز', pr: 'TAY-bəl', prFa: 'تِیبِل', ipa: 'ˈteɪbl', emoji: '🪑' },
      { w: 'chair', fa: 'صندلی', pr: 'chair', prFa: 'چِر', ipa: 'tʃeər', emoji: '🪑' },
      { w: 'window', fa: 'پنجره', pr: 'WIN-doh', prFa: 'ویندو', ipa: 'ˈwɪndoʊ', emoji: '🪟' },
      { w: 'picture', fa: 'تصویر، عکس', pr: 'PIK-cher', prFa: 'پیکچِر', ipa: 'ˈpɪktʃər', emoji: '🖼️' },
      { w: 'plant', fa: 'گیاه', pr: 'plant', prFa: 'پلَنت', ipa: 'plænt', emoji: '🪴' },
      { w: 'wall', fa: 'دیوار', pr: 'wol', prFa: 'وُل', ipa: 'wɔːl', emoji: '🧱' },
      { w: 'there', fa: 'آنجا / هست', pr: 'ther', prFa: 'دِر', ipa: 'ðeər', emoji: '📍' }
    ] },
    { t: 'listen', say: 'There is a table in the room.', q: 'چی گفت؟', opts: ['یک میز در اتاق هست.', 'دو میز در اتاق هست.', 'میز کجاست؟', 'اتاق من بزرگ است.'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'There are two windows.', q: 'چند تا پنجره؟', opts: ['دو', 'یک', 'سه', 'پنج'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'There are three chairs.', q: 'چرا are؟', opts: ['چون chairs جمع است', 'چون chairs مفرد است', 'چون جمله سؤالی است', 'چون گذشته است'], a: 0, skill: 'reading' },
    { t: 'fill', q: 'is یا are؟', text: 'There ___ a book on the table.', a: 'is', opts: ['is', 'are', 'be', 'am'], say: 'There is a book on the table.', skill: 'writing' },
    { t: 'fill', q: 'این بار چند تا صندلی است', text: 'There ___ three chairs in the room.', a: 'are', opts: ['are', 'is', 'be', 'was'], say: 'There are three chairs in the room.', skill: 'writing' },
    { t: 'unscramble', words: ['is', 'There', 'cat', 'a', 'the', 'in', 'room'], a: 'There is a cat in the room', fa: 'یک گربه در اتاق است', skill: 'writing' },
    { t: 'tf', items: [{ s: 'برای چند چیز می‌گیم There is.', v: false, why: 'برای چند چیز می‌گیم There are.' }, { s: '«There are two pictures on the wall.» درست است.', v: true }, { s: 'Is there a window? جواب کوتاهش Yes, there is است.', v: true }], skill: 'reading' },
    { t: 'read', title: 'My room', text: 'There is a big window in my room. There are two chairs and a table under the window. There is a small plant on the table. There are three pictures on the wall. My room is small but nice.', fa: 'یک پنجره‌ی بزرگ در اتاق من هست. دو صندلی و یک میز زیر پنجره هستند. یک گیاه کوچک روی میز است. سه عکس روی دیوار هستند. اتاق من کوچک است اما قشنگ.', questions: [
      { q: 'How many chairs are there?', opts: ['two', 'three', 'one'], a: 0 },
      { q: 'Where is the plant?', opts: ['on the table', 'on the wall', 'under the chair'], a: 0 },
      { q: 'Are there three pictures?', opts: ['Yes, there are.', 'No, there aren’t.', 'Yes, there is.'], a: 0 }
    ], skill: 'reading' },
    { t: 'speak', say: 'There is a table in my room. There are two chairs.', show: 'There is a table in my room. There are two chairs.', q: 'اتاقت رو توصیف کن', skill: 'speaking' },
    { t: 'speakq', q: 'What is in your room?', qFa: 'در اتاقت چه چیزهایی هست؟', model: 'There is a bed and a desk in my room. There are two pictures on the wall.', modelFa: 'یک تخت و یک میز تحریر در اتاقم هست. دو عکس روی دیوار هستند.', skill: 'speaking' }
  ] },

  /* ─────────────────────────── st-12 ─────────────────────────── */
  { id: 'a1-12', unit: 'a1-u3', steps: [
    { t: 'info', html: '<p>روزها، ماه‌ها و فصل‌ها 📅</p><p><b>روزهای هفته:</b> Saturday، Sunday، Monday، Tuesday، Wednesday، Thursday، Friday</p><p><b>ماه‌ها:</b> January، February، March، April، May، June، July، August، September، October، November، December</p><p><b>فصل‌ها:</b> spring (بهار)، summer (تابستان)، autumn/fall (پاییز)، winter (زمستان)</p><div class="tip">با روزها «on» می‌آید و با ماه‌ها «in»: <b>on</b> Monday، <b>in</b> May. روزهای هفته و ماه‌ها با حرف بزرگ نوشته می‌شوند.</div>' },
    { t: 'vocab', title: 'روزها، ماه‌ها و فصل‌ها', items: [
      { w: 'Monday', fa: 'دوشنبه', pr: 'MUN-day', prFa: 'مَندِی', ipa: 'ˈmʌndeɪ', emoji: '📅' },
      { w: 'Friday', fa: 'جمعه', pr: 'FRY-day', prFa: 'فرایدِی', ipa: 'ˈfraɪdeɪ', emoji: '🌙' },
      { w: 'Sunday', fa: 'یکشنبه', pr: 'SUN-day', prFa: 'سَندِی', ipa: 'ˈsʌndeɪ', emoji: '☀️' },
      { w: 'month', fa: 'ماه (تقویمی)', pr: 'munth', prFa: 'مَنث', ipa: 'mʌnθ', emoji: '🗓️' },
      { w: 'year', fa: 'سال', pr: 'yeer', prFa: 'ییر', ipa: 'jɪər', emoji: '🎆' },
      { w: 'spring', fa: 'بهار', pr: 'spring', prFa: 'اسپرینگ', ipa: 'sprɪŋ', emoji: '🌸' },
      { w: 'summer', fa: 'تابستان', pr: 'SUM-er', prFa: 'سَمِر', ipa: 'ˈsʌmər', emoji: '🏖️' },
      { w: 'winter', fa: 'زمستان', pr: 'WIN-ter', prFa: 'وینتِر', ipa: 'ˈwɪntər', emoji: '❄️' }
    ] },
    { t: 'listen', say: 'Friday', q: 'کدوم روز رو شنیدی؟', opts: ['Friday', 'Sunday', 'Monday', 'Tuesday'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'My birthday is in May.', q: 'تولدش چه ماهیه؟', opts: ['مه (May)', 'مارس', 'ژوئیه', 'ژانویه'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'on Monday', q: 'یعنی…؟', opts: ['روز دوشنبه', 'در ماه دوشنبه', 'هفته‌ی دوشنبه', 'دوشنبه‌ها تعطیل'], a: 0, skill: 'reading' },
    { t: 'choice', q: 'کدوم جمله درسته؟', opts: ['I was born in May.', 'I was born on May.', 'I was born at May.', 'I was born to May.'], a: 0, why: 'برای ماه از in استفاده می‌کنیم: in May.', skill: 'reading' },
    { t: 'sort', q: 'روز یا فصل؟', cats: ['روز هفته', 'فصل'], items: [{ x: 'Monday', c: 0 }, { x: 'Friday', c: 0 }, { x: 'spring', c: 1 }, { x: 'winter', c: 1 }, { x: 'Sunday', c: 0 }, { x: 'summer', c: 1 }], skill: 'reading' },
    { t: 'fill', q: 'حرف اضافه‌ی زمان رو بذار', text: 'We have a party ___ Friday.', a: 'on', opts: ['on', 'in', 'at', 'to'], say: 'We have a party on Friday.', skill: 'writing' },
    { t: 'fill', q: 'این یکی با ماه است', text: 'My birthday is ___ May.', a: 'in', opts: ['in', 'on', 'at', 'of'], say: 'My birthday is in May.', skill: 'writing' },
    { t: 'unscramble', words: ['birthday', 'My', 'in', 'is', 'May'], a: 'My birthday is in May', fa: 'تولد من در ماه مه است', skill: 'writing' },
    { t: 'speak', say: 'My birthday is in May. My favourite season is spring.', show: 'My birthday is in May. My favourite season is spring.', q: 'درباره‌ی تولد و فصل محبوبت بگو', skill: 'speaking' },
    { t: 'speakq', q: 'When is your birthday?', qFa: 'تولدت کِیه؟', model: 'My birthday is in March. It is in spring.', modelFa: 'تولد من در ماه مارس است. در بهار است.', skill: 'speaking' },
    { t: 'keytyping', text: 'friday', label: 'اسم این روز رو تایپ کن', skill: 'writing' }
  ] },

  /* ─────────────────────────── st-13 ─────────────────────────── */
  { id: 'a1-13', unit: 'a1-u3', steps: [
    { t: 'info', html: '<p>ساعت ⏰</p><p>سؤال: <span class="say" data-say="What time is it?">What time is it?</span></p><p>۷:۰۰ → <b>It’s seven o’clock.</b> · ۷:۳۰ → <b>It’s half past seven.</b> · ۷:۱۵ → <b>It’s seven fifteen.</b></p><p>برای گفتن «ساعتِ چند» از <b>at</b> استفاده می‌کنیم: I get up <b>at</b> seven.</p><div class="tip">در انگلیسیِ محاوره‌ای معمولاً ساعت را ساده می‌گویند: seven thirty، نه half past seven. هر دو درست‌اند.</div>' },
    { t: 'vocab', title: 'کلمه‌های ساعت', items: [
      { w: 'time', fa: 'زمان، ساعت', pr: 'taim', prFa: 'تایم', ipa: 'taɪm', emoji: '⏰' },
      { w: 'o’clock', fa: 'سرِ ساعت (دقیق)', pr: 'ə-KLOK', prFa: 'اُکلاک', ipa: 'əˈklɒk', emoji: '🕖' },
      { w: 'half', fa: 'نیم', pr: 'haf', prFa: 'هَف', ipa: 'hɑːf', emoji: '🌗' },
      { w: 'hour', fa: 'ساعت (مدت)', pr: 'our', prFa: 'آوِر', ipa: 'ˈaʊər', emoji: '⏳' },
      { w: 'minute', fa: 'دقیقه', pr: 'MIN-it', prFa: 'مینیت', ipa: 'ˈmɪnɪt', emoji: '⏱️' },
      { w: 'clock', fa: 'ساعت دیواری', pr: 'klok', prFa: 'کلاک', ipa: 'klɒk', emoji: '🕰️' },
      { w: 'early', fa: 'زود', pr: 'ER-lee', prFa: 'اِرلی', ipa: 'ˈɜːrli', emoji: '🌅' },
      { w: 'late', fa: 'دیر', pr: 'layt', prFa: 'لِیت', ipa: 'leɪt', emoji: '🌙' }
    ] },
    { t: 'listen', say: 'It is half past six.', q: 'ساعت چنده؟', opts: ['شش و نیم', 'هفت و نیم', 'شش و ربع', 'پنج و نیم'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'I get up at seven.', q: 'ساعت چند بیدار می‌شه؟', opts: ['هفت', 'شش', 'هشت', 'نه'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'It’s 7:30.', q: 'این یعنی…؟', opts: ['هفت و نیم', 'هفت و ربع', 'هشت و نیم', 'هفت و ده'], a: 0, skill: 'reading' },
    { t: 'choice', q: 'برای ۹:۰۰ چی می‌گیم؟', opts: ['It’s nine o’clock.', 'It’s nine half.', 'It’s half nine.', 'It’s nine hour.'], a: 0, skill: 'reading' },
    { t: 'fill', q: 'جمله‌ی ساعت رو کامل کن', text: 'It’s seven ___.', a: 'o’clock', opts: ['o’clock', 'hour', 'minute', 'clock'], say: 'It’s seven o’clock.', skill: 'writing' },
    { t: 'fill', q: 'حرف اضافه‌ی ساعت رو بذار', text: 'I get up ___ seven.', a: 'at', opts: ['at', 'on', 'in', 'to'], say: 'I get up at seven.', skill: 'writing' },
    { t: 'unscramble', words: ['past', 'It', 'half', 'is', 'six'], a: 'It is half past six', fa: 'شش و نیم است', skill: 'writing' },
    { t: 'tf', items: [{ s: '«eight o’clock» یعنی ساعت هشت.', v: true }, { s: 'برای ساعت از in استفاده می‌کنیم: in seven.', v: false, why: 'برای ساعت از at استفاده می‌کنیم: at seven.' }, { s: 'half past six یعنی شش و نیم.', v: true }], skill: 'reading' },
    { t: 'speak', say: 'I get up at seven. I go to bed at ten o’clock.', show: 'I get up at seven. I go to bed at ten o’clock.', q: 'برنامه‌ی روزت رو با ساعت بگو', skill: 'speaking' },
    { t: 'speakq', q: 'What time do you get up?', qFa: 'ساعت چند بیدار می‌شی؟', model: 'I get up at half past six. I go to school at seven.', modelFa: 'ساعت شش و نیم بیدار می‌شوم. ساعت هفت به مدرسه می‌روم.', skill: 'speaking' }
  ] },

  /* ─────────────────────────── st-14 ─────────────────────────── */
  { id: 'a1-14', unit: 'a1-u3', steps: [
    { t: 'info', html: '<p>غذا و نوشیدنی 🍽️</p><p>برای گفتن علاقه: <span class="say" data-say="I like tea.">I like tea.</span> · <span class="say" data-say="I do not like coffee.">I don’t like coffee.</span></p><p>سؤال: Do you like milk? — Yes, I do. / No, I don’t.</p><p>در رستوران: <b>Can I have some water, please?</b></p><div class="tip">اسم‌های غیرقابل‌شمار (water، milk، bread، rice) را با a/an نمی‌آوریم؛ می‌گوییم some water.</div>' },
    { t: 'vocab', title: 'غذا و نوشیدنی', items: [
      { w: 'bread', fa: 'نان', pr: 'bred', prFa: 'برِد', ipa: 'bred', emoji: '🍞' },
      { w: 'rice', fa: 'برنج', pr: 'rais', prFa: 'رایس', ipa: 'raɪs', emoji: '🍚' },
      { w: 'egg', fa: 'تخم‌مرغ', pr: 'eg', prFa: 'اِگ', ipa: 'eɡ', emoji: '🥚' },
      { w: 'milk', fa: 'شیر', pr: 'milk', prFa: 'میلک', ipa: 'mɪlk', emoji: '🥛' },
      { w: 'water', fa: 'آب', pr: 'WAW-ter', prFa: 'واتِر', ipa: 'ˈwɔːtər', emoji: '💧' },
      { w: 'tea', fa: 'چای', pr: 'tee', prFa: 'تی', ipa: 'tiː', emoji: '🍵' },
      { w: 'cheese', fa: 'پنیر', pr: 'cheez', prFa: 'چیز', ipa: 'tʃiːz', emoji: '🧀' },
      { w: 'coffee', fa: 'قهوه', pr: 'KOF-ee', prFa: 'کافی', ipa: 'ˈkɒfi', emoji: '☕' }
    ] },
    { t: 'listen', say: 'I like tea.', q: 'چی دوست داره؟', opts: ['چای', 'قهوه', 'شیر', 'آب'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'Can I have some water, please?', q: 'چی خواست؟', opts: ['آب', 'چای', 'نان', 'پنیر'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'I don’t like milk.', q: 'یعنی…؟', opts: ['شیر دوست ندارم.', 'شیر دوست دارم.', 'شیر نمی‌خورم.', 'شیر کجاست؟'], a: 0, skill: 'reading' },
    { t: 'match', q: 'غذا و معنی رو وصل کن', pairs: [['bread', 'نان'], ['rice', 'برنج'], ['milk', 'شیر'], ['cheese', 'پنیر'], ['egg', 'تخم‌مرغ']], skill: 'reading' },
    { t: 'fill', q: 'فعل مناسب رو بذار', text: 'I ___ bread for breakfast.', a: 'eat', opts: ['eat', 'drink', 'like', 'have'], say: 'I eat bread for breakfast.', why: 'bread خوردنی است، پس eat؛ برای نوشیدنی drink می‌گوییم.', skill: 'writing' },
    { t: 'fill', q: 'درخواست مؤدبانه بساز', text: 'Can I have some ___, please?', a: 'water', opts: ['water', 'apple', 'egg', 'chair'], say: 'Can I have some water, please?', why: 'water غیرقابل‌شمار است و با some می‌آید.', skill: 'writing' },
    { t: 'dialogue', title: 'در کافه', lines: [
      { who: 'Waiter', en: 'Good evening. What would you like?', fa: 'شب بخیر. چه چیزی میل دارید؟' },
      { who: 'Sara', en: 'I’d like a tea, please.', fa: 'یک چای، لطفاً.' },
      { who: 'Waiter', en: 'Anything to eat?', fa: 'چیزی برای خوردن؟' },
      { who: 'Sara', en: 'Yes, some bread and cheese, please.', fa: 'بله، کمی نان و پنیر، لطفاً.' },
      { who: 'Waiter', en: 'Here you are.', fa: 'بفرمایید.' },
      { who: 'Sara', en: 'Thank you very much.', fa: 'خیلی ممنون.' }
    ], role: 2, skill: 'speaking' },
    { t: 'speak', say: 'I like tea. I don’t like coffee.', show: 'I like tea. I don’t like coffee.', q: 'علاقه‌هات رو بگو', skill: 'speaking' },
    { t: 'speakq', q: 'What do you like for breakfast?', qFa: 'صبحانه چی دوست داری؟', model: 'I like eggs and bread. I drink milk in the morning.', modelFa: 'تخم‌مرغ و نان دوست دارم. صبح‌ها شیر می‌نوشم.', skill: 'speaking' },
    { t: 'write', prompt: 'صبحانه‌ی خودت را در ۲ تا ۳ جمله به انگلیسی بنویس.', minWords: 8, keywords: ['like', 'eat', 'drink', 'breakfast'], model: 'I eat bread and cheese for breakfast. I drink tea. I don’t like coffee in the morning.', modelFa: 'صبحانه نان و پنیر می‌خورم. چای می‌نوشم. صبح‌ها قهوه دوست ندارم.', skill: 'writing' }
  ] },

  /* ─────────────────────────── st-15 ─────────────────────────── */
  { id: 'a1-15', unit: 'a1-u3', steps: [
    { t: 'info', html: '<p>توانایی با <b>can</b> 💪</p><p><span class="say" data-say="I can swim.">I can swim.</span> · <span class="say" data-say="She can cook.">She can cook.</span></p><p>منفی: <b>cannot / can’t</b> — <span class="say" data-say="He cannot drive.">He cannot drive.</span></p><p>سؤال: Can you swim? — Yes, I can. / No, I can’t.</p><div class="tip">بعد از can فعلِ ساده می‌آید، بدون to و بدون s: she can <b>cook</b> (نه cooks).</div>' },
    { t: 'vocab', title: 'کارهایی که می‌تونیم انجام بدیم', items: [
      { w: 'swim', fa: 'شنا کردن', pr: 'swim', prFa: 'سویم', ipa: 'swɪm', emoji: '🏊' },
      { w: 'run', fa: 'دویدن', pr: 'rən', prFa: 'رَن', ipa: 'rʌn', emoji: '🏃' },
      { w: 'cook', fa: 'آشپزی کردن', pr: 'kook', prFa: 'کوک', ipa: 'kʊk', emoji: '🍳' },
      { w: 'drive', fa: 'رانندگی کردن', pr: 'draiv', prFa: 'درایو', ipa: 'draɪv', emoji: '🚗' },
      { w: 'sing', fa: 'آواز خواندن', pr: 'sing', prFa: 'سینگ', ipa: 'sɪŋ', emoji: '🎤' },
      { w: 'dance', fa: 'رقصیدن', pr: 'dans', prFa: 'دَنس', ipa: 'dɑːns', emoji: '💃' },
      { w: 'ride', fa: 'سوار شدن (دوچرخه…)', pr: 'raid', prFa: 'راید', ipa: 'raɪd', emoji: '🚲' },
      { w: 'play', fa: 'بازی کردن', pr: 'play', prFa: 'پلِی', ipa: 'pleɪ', emoji: '⚽' }
    ] },
    { t: 'listen', say: 'I can swim.', q: 'چی گفت؟', opts: ['می‌تونم شنا کنم.', 'می‌تونم بدوم.', 'شنا بلد نیستم.', 'شنا کجاست؟'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'She cannot drive.', q: 'او چه کاری رو بلد نیست؟', opts: ['رانندگی', 'آشپزی', 'شنا', 'آواز'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'Can you cook?', q: 'این سؤال یعنی…؟', opts: ['می‌تونی آشپزی کنی؟', 'آشپزی دوست داری؟', 'غذا کجاست؟', 'چه می‌پزی؟'], a: 0, skill: 'reading' },
    { t: 'fill', q: 'can یا can’t؟ جمله مثبته', text: 'I ___ swim very well.', a: 'can', opts: ['can', 'can’t', 'cannot', 'am'], say: 'I can swim very well.', skill: 'writing' },
    { t: 'fill', q: 'این جمله منفیه', text: 'He ___ drive.', a: 'cannot', opts: ['cannot', 'can', 'cans', 'not can'], say: 'He cannot drive.', why: 'منفیِ can می‌شود cannot یا can’t.', skill: 'writing' },
    { t: 'unscramble', words: ['ride', 'I', 'can', 'bike', 'a'], a: 'I can ride a bike', fa: 'من می‌تونم دوچرخه سوار بشم', skill: 'writing' },
    { t: 'tf', items: [{ s: 'بعد از can فعل s می‌گیرد: she can cooks.', v: false, why: 'بعد از can فعل ساده می‌آید: she can cook.' }, { s: 'Can you sing? جواب کوتاهش Yes, I can است.', v: true }, { s: '«نمی‌تونم» می‌شود can’t.', v: true }], skill: 'reading' },
    { t: 'speak', say: 'I can swim. I can’t dance.', show: 'I can swim. I can’t dance.', q: 'توانایی‌هات رو بگو', skill: 'speaking' },
    { t: 'speakq', q: 'What can you do?', qFa: 'چه کارهایی می‌تونی انجام بدی؟', model: 'I can cook and I can ride a bike. I can’t drive.', modelFa: 'می‌تونم آشپزی کنم و دوچرخه سوار بشم. رانندگی نمی‌تونم.', skill: 'speaking' }
  ] },

  /* ─────────────────────────── st-16 ─────────────────────────── */
  { id: 'a1-16', unit: 'a1-u3', steps: [
    { t: 'info', html: '<p>سؤال با فعل be ❓</p><p>جمله را برعکس کن تا سؤال شود:</p><ul><li>You are a student. → <b>Are you a student?</b></li><li>She is your sister. → <b>Is she your sister?</b></li></ul><p>جواب کوتاه: Yes, I am. / No, I’m not. · Yes, she is. / No, she isn’t.</p><div class="tip">در جواب کوتاه، فعل را تکرار می‌کنیم و «مخفف» می‌کنیم: No, he <b>isn’t</b>.</div>' },
    { t: 'vocab', title: 'کلمه‌های سؤال و جواب', items: [
      { w: 'am', fa: 'هستم', pr: 'am', prFa: 'اَم', ipa: 'æm', emoji: '🙋' },
      { w: 'is', fa: 'است', pr: 'iz', prFa: 'ایز', ipa: 'ɪz', emoji: '✅' },
      { w: 'are', fa: 'هستید / هستند', pr: 'ar', prFa: 'آر', ipa: 'ɑːr', emoji: '👥' },
      { w: 'yes', fa: 'بله', pr: 'yes', prFa: 'یِس', ipa: 'jes', emoji: '👍' },
      { w: 'no', fa: 'نه', pr: 'noh', prFa: 'نو', ipa: 'noʊ', emoji: '👎' },
      { w: 'ready', fa: 'آماده', pr: 'RED-ee', prFa: 'رِدی', ipa: 'ˈredi', emoji: '🏁' },
      { w: 'question', fa: 'سؤال', pr: 'KWES-chen', prFa: 'کوئِسچِن', ipa: 'ˈkwestʃən', emoji: '❓' },
      { w: 'answer', fa: 'جواب', pr: 'AN-ser', prFa: 'اَنسِر', ipa: 'ˈɑːnsər', emoji: '💬' }
    ] },
    { t: 'listen', say: 'Are you ready?', q: 'چی پرسید؟', opts: ['آماده‌ای؟', 'کجایی؟', 'چطوری؟', 'اسمت چیه؟'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'Is he your brother?', q: 'درباره‌ی کی پرسید؟', opts: ['برادرش', 'خواهرش', 'پدرش', 'دوستش'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'Is she your sister?', q: 'جواب کوتاه درست کدومه؟', opts: ['Yes, she is.', 'Yes, she does.', 'Yes, she are.', 'No, she not.'], a: 0, skill: 'reading' },
    { t: 'fill', q: 'فعل be درست رو بذار', text: '___ you from Iran?', a: 'Are', opts: ['Are', 'Is', 'Am', 'Do'], say: 'Are you from Iran?', skill: 'writing' },
    { t: 'fill', q: 'این یکی سوم‌شخص مفرد است', text: '___ he a teacher?', a: 'Is', opts: ['Is', 'Are', 'Am', 'Does'], say: 'Is he a teacher?', skill: 'writing' },
    { t: 'unscramble', words: ['a', 'Are', 'student', 'you'], a: 'Are you a student', fa: 'تو دانش‌آموزی؟', skill: 'writing' },
    { t: 'tf', items: [{ s: 'برای سؤال کردن، جای فاعل و فعل be عوض می‌شود.', v: true }, { s: 'جواب کوتاهِ «Are you ready?» می‌شود: Yes, I do.', v: false, why: 'چون فعل be است: Yes, I am.' }, { s: '«No, he isn’t.» درست است.', v: true }], skill: 'reading' },
    { t: 'speak', say: 'Are you ready? Yes, I am.', show: 'Are you ready? Yes, I am.', q: 'سؤال و جواب رو بلند بگو', skill: 'speaking' },
    { t: 'speakq', q: 'Are you a student?', qFa: 'تو دانش‌آموزی؟', model: 'Yes, I am. I am a student. Are you a teacher?', modelFa: 'بله. من دانش‌آموزم. تو معلمی؟', skill: 'speaking' }
  ] },

  /* ─────────────────────────── st-17 ─────────────────────────── */
  { id: 'a1-17', unit: 'a1-u3', steps: [
    { t: 'info', html: '<p>جمع‌بندیِ مرحله‌ی «شروع» 🎉</p><p>حالا می‌تونی: سلام کنی، خودت را معرفی کنی، سن و کشورت را بگویی، چیزهای اطرافت را توصیف کنی، ساعت و روز را بگویی و از غذا و توانایی‌هایت حرف بزنی.</p><div class="tip">در مکالمه‌ی کوتاه، کوتاه جواب بده و یک سؤال برگردان! این‌طوری گفتگو ادامه پیدا می‌کند: Nice to meet you! — Where are you from?</div>' },
    { t: 'vocab', title: 'عبارت‌های مکالمه‌ی روزمره', items: [
      { w: 'How are you?', fa: 'چطوری؟', pr: 'how ar yoo', prFa: 'هاو آر یو', ipa: 'haʊ ɑːr juː', emoji: '🙂' },
      { w: 'Fine, thanks.', fa: 'خوبم، ممنون.', pr: 'fain thanks', prFa: 'فاین تَنکس', ipa: 'faɪn θæŋks', emoji: '👌' },
      { w: 'Excuse me', fa: 'ببخشید (برای جلب توجه)', pr: 'ik-SKYOOZ mee', prFa: 'اکسکیوز می', ipa: 'ɪkˈskjuːz miː', emoji: '🙋' },
      { w: 'You are welcome', fa: 'خواهش می‌کنم', pr: 'yoo ar WEL-kəm', prFa: 'یو آر وِلکَم', ipa: 'juː ɑːr ˈwelkəm', emoji: '😊' },
      { w: 'See you later', fa: 'بعداً می‌بینمت', pr: 'see yoo LAY-ter', prFa: 'سی یو لِیتِر', ipa: 'siː juː ˈleɪtər', emoji: '👋' },
      { w: 'Have a nice day', fa: 'روز خوبی داشته باشی', pr: 'hav ə nais day', prFa: 'هَو اَ نایس دِی', ipa: 'hæv ə naɪs deɪ', emoji: '🌞' },
      { w: 'Nice to meet you', fa: 'از آشنایی خوشحالم', pr: 'nais tə meet yoo', prFa: 'نایس تو میت یو', ipa: 'naɪs tə miːt juː', emoji: '🤝' },
      { w: 'I am sorry', fa: 'متأسفم / ببخشید', pr: 'ai am SOR-ee', prFa: 'آی اَم سوری', ipa: 'aɪ æm ˈsɒri', emoji: '😔' }
    ] },
    { t: 'listen', say: 'Nice to meet you.', q: 'کدوم عبارت رو شنیدی؟', opts: ['Nice to meet you.', 'Nice to see you.', 'See you later.', 'I am sorry.'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'How are you?', q: 'بهترین جواب؟', opts: ['Fine, thanks. And you?', 'My name is Sara.', 'Yes, I am.', 'See you later.'], a: 0, why: 'جواب کوتاه + سؤال برگشتی، مکالمه را زنده نگه می‌دارد.', skill: 'reading' },
    { t: 'choice', show: 'Thank you very much!', q: 'چی جواب می‌دیم؟', opts: ['You are welcome.', 'Nice to meet you.', 'How old are you?', 'I am sorry.'], a: 0, skill: 'reading' },
    { t: 'fill', q: 'مکالمه رو کامل کن', text: 'A: Thank you! B: You are ___.', a: 'welcome', opts: ['welcome', 'sorry', 'fine', 'ready'], say: 'You are welcome.', skill: 'writing' },
    { t: 'unscramble', words: ['a', 'Have', 'day', 'nice'], a: 'Have a nice day', fa: 'روز خوبی داشته باشی', skill: 'writing' },
    { t: 'read', title: 'At the school gate', text: 'Ali: Good morning, Sara! How are you?\nSara: Fine, thanks. And you?\nAli: I am fine. This is my friend, Tom. He is from England.\nSara: Nice to meet you, Tom. Are you a student here?\nTom: Yes, I am. I am new here.\nSara: Welcome! Have a nice day!', fa: 'علی: صبح بخیر سارا! چطوری؟\nسارا: خوبم، ممنون. تو چطوری؟\nعلی: من خوبم. این دوست من تام است. او اهل انگلستان است.\nسارا: از آشنایی با تو خوشحالم تام. تو دانش‌آموز اینجایی؟\nتام: بله. من تازه‌وارد هستم.\nسارا: خوش آمدی! روز خوبی داشته باشی!', questions: [
      { q: 'Where is Tom from?', opts: ['England', 'Iran', 'Turkey'], a: 0 },
      { q: 'Is Tom a student?', opts: ['Yes, he is.', 'No, he isn’t.', 'Yes, he does.'], a: 0 },
      { q: 'What does Sara say at the end?', opts: ['Have a nice day!', 'Good night!', 'How old are you?'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'یک مکالمه‌ی کامل', lines: [
      { who: 'Ali', en: 'Hi Sara! How are you?', fa: 'سلام سارا! چطوری؟' },
      { who: 'Sara', en: 'I am fine, thanks. And you?', fa: 'خوبم، ممنون. تو چطوری؟' },
      { who: 'Ali', en: 'I am fine too. Is this your brother?', fa: 'من هم خوبم. این برادرته؟' },
      { who: 'Sara', en: 'Yes, he is. His name is Omid.', fa: 'بله. اسمش امید است.' },
      { who: 'Ali', en: 'Nice to meet you, Omid. Can you play football?', fa: 'از آشنایی خوشحالم امید. می‌تونی فوتبال بازی کنی؟' },
      { who: 'Sara', en: 'He can play very well! See you later, Ali.', fa: 'او خیلی خوب بازی می‌کنه! بعداً می‌بینمت علی.' }
    ], role: 2, skill: 'speaking' },
    { t: 'speak', say: 'Hello! My name is Sara. I am from Iran. Nice to meet you.', show: 'Hello! My name is Sara. I am from Iran. Nice to meet you.', q: 'این سه جمله رو بلند بگو', skill: 'speaking' },
    { t: 'speakq', q: 'Tell me about yourself.', qFa: 'درباره‌ی خودت بگو.', model: 'Hello! My name is Amir. I am fifteen years old. I am from Iran. I can swim and I like tea. Nice to meet you!', modelFa: 'سلام! اسم من امیر است. پانزده ساله‌ام. اهل ایران هستم. شنا می‌تونم و چای دوست دارم. از آشنایی خوشحالم!', tip: 'اسم، سن، کشور، یک توانایی و یک علاقه — همین پنج تا کافیه.', skill: 'speaking' },
    { t: 'write', prompt: 'خودت را در ۳ جمله معرفی کن: اسم، سن، کشور و یک علاقه.', minWords: 10, keywords: ['name', 'years', 'from', 'like'], model: 'My name is Sara. I am fourteen years old and I am from Iran. I like music and I can sing.', modelFa: 'اسم من ساراست. چهارده ساله‌ام و اهل ایران هستم. موسیقی دوست دارم و می‌توانم آواز بخوانم.', skill: 'writing' },
    { t: 'inter', emoji: '🌟', title: 'مرحله‌ی «شروع» تمام شد!', text: 'حالا پایه‌ی جمله‌سازی را داری. در مرحله‌ی بعد (A1) با حال ساده، شغل‌ها، خانه و خرید جلوتر می‌ریم.', btn: 'پایان این مرحله', skill: null }
  ] }
  ]);
})();

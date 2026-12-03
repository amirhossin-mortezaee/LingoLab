/* LingoLab — IELTS bridge (xl-01 … xl-06) */
(function () {
  'use strict';
  const D = window.LL.Data;
  D.addLessons([

  /* ─────────────────────────── xl-01 ─────────────────────────── */
  { id: 'xl-01', unit: 'xl-u1', steps: [
    { t: 'info', html: '<p>آیلتس چیست؟ 🎓</p><p>آزمون بین‌المللی سنجش زبان انگلیسی برای تحصیل، کار و مهاجرت. چهار مهارت جداگانه سنجیده می‌شود:</p><table><tr><th>بخش</th><th>زمان</th><th>نمره</th></tr><tr><td>Listening</td><td>~۳۰ دقیقه</td><td>۰–۹</td></tr><tr><td>Reading</td><td>۶۰ دقیقه</td><td>۰–۹</td></tr><tr><td>Writing</td><td>۶۰ دقیقه</td><td>۰–۹</td></tr><tr><td>Speaking</td><td>۱۱–۱۴ دقیقه</td><td>۰–۹</td></tr></table><p>نمره‌ی نهایی میانگین چهار مهارت است.</p><div class="tip">دو نوع آزمون: Academic (دانشگاه) و General Training (مهاجرت کاری). Reading و Writing فرق دارند.</div>' },
    { t: 'vocab', title: 'واژگان آزمون', items: [
      { w: 'band score', fa: 'نمره‌ی باند', pr: 'band skor', prFa: 'بند اسکور', ipa: 'bænd skɔːr', emoji: '🔢' },
      { w: 'section', fa: 'بخش', pr: 'SEK-shən', prFa: 'سکشن', ipa: 'ˈsekʃn', emoji: '📑' },
      { w: 'academic', fa: 'دانشگاهی', pr: 'ak-ə-DEM-ik', prFa: 'اکادمیک', ipa: 'ˌækəˈdemɪk', emoji: '🎓' },
      { w: 'general training', fa: 'عمومی-کاری', pr: 'JEN-rəl TRAY-ning', prFa: 'جنرال ترینینگ', ipa: 'ˈdʒenrəl ˈtreɪnɪŋ', emoji: '💼' },
      { w: 'candidate', fa: 'داوطلب', pr: 'KAN-di-dət', prFa: 'کندیدِت', ipa: 'ˈkændɪdət', emoji: '🙋' },
      { w: 'overall', fa: 'کلی', pr: 'OH-ver-awl', prFa: 'اوورال', ipa: 'ˌəʊvərˈɔːl', emoji: '📊' }
    ] },
    { t: 'listen', say: 'The speaking test takes between eleven and fourteen minutes.', q: 'مصاحبه‌یSpeaking چقدر طول می‌کشد؟', opts: ['۱۱ تا ۱۴ دقیقه', '۳۰ دقیقه', '۶۰ دقیقه'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'The overall band score is the ___ of the four skills.', q: 'کدوم درست است؟', opts: ['average', 'highest', 'lowest'], a: 0, why: 'نمره‌ی کلی میانگین چهار مهارت است.', skill: 'reading' },
    { t: 'fill', text: 'Academic IELTS is usually for university ___ .', a: 'study', why: 'آکادمیک برای تحصیل دانشگاهی است.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «آیلتس چهار مهارت را می‌سنجد.»', a: 'IELTS tests four skills.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['The', 'test', 'has', 'four', 'sections'], a: 'The test has four sections', fa: 'آزمون چهار بخش دارد.', skill: 'writing' },
    { t: 'match', pairs: [['Listening', 'شنیدن'], ['Reading', 'خواندن'], ['Writing', 'نوشتن'], ['Speaking', 'صحبت کردن'], ['band score', 'نمره']], q: 'بخش آزمون و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'How IELTS Is Marked', text: 'Each IELTS skill is marked from 0 to 9. The final score is the average of the four parts, rounded to the nearest half band. Many universities ask for 6.5 overall, but some courses need 7.0 or more. Candidates should check the requirement of their university before booking the test. Preparation usually takes three to six months.', fa: 'هر مهارت آیلتس از ۰ تا ۹ نمره می‌گیرد. نمره‌ی نهایی میانگین چهار بخش است که به نزدیک‌ترین نیم باند گرد می‌شود. بسیاری از دانشگاه‌ها نمره‌ی کلی ۶.۵ می‌خواهند، ولی بعضی رشته‌ها ۷ یا بیشتر. داوطلبان باید قبل از ثبت‌نام، شرط دانشگاه خود را بررسی کنند. آماده‌سازی معمولاً سه تا شش ماه طول می‌کشد.', questions: [
      { q: 'What score do many universities ask for?', opts: ['6.5 overall', '5.0 overall', '9.0 overall'], a: 0 },
      { q: 'How is the final score calculated?', opts: ['The average of four skills', 'Only the writing score', 'The highest score'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Choosing a test', lines: [
      { who: 'Nina', en: 'Are you taking Academic or General IELTS?', fa: 'آیلتس آکادمیک می‌دهی یا عمومی؟' },
      { who: 'Omid', en: 'Academic. I need it for a master’s degree.', fa: 'آکادمیک. برای ارشد لازمش دارم.' },
      { who: 'Nina', en: 'What score do you need?', fa: 'چه نمره‌ای لازم داری؟' },
      { who: 'Omid', en: 'At least 6.5 in each skill.', fa: 'حداقل ۶.۵ در هر مهارت.' }
    ], role: 0, skill: 'speaking' },
    { t: 'speakq', q: 'Why do people take IELTS?', qFa: 'چرا مردم آیلتس می‌دهند؟', model: 'People take IELTS to study abroad, to get a job in another country, or to move there. Universities and companies use the score to check English ability.', modelFa: 'مردم برای تحصیل در خارج، پیدا کردن کار در کشور دیگر یا مهاجرت آیلتس می‌دهند. دانشگاه‌ها و شرکت‌ها از نمره برای سنجش توانایی انگلیسی استفاده می‌کنند.', skill: 'speaking' },
    { t: 'write', prompt: 'در سه جمله بگو هدف تو از آیلتس چیست و چه نمره‌ای لازم داری.', minWords: 18, keywords: ['IELTS', 'score', 'need'], model: 'I am taking IELTS because I want to study abroad. I need an overall score of 6.5. I am preparing for three months and I practise every day.', modelFa: 'آیلتس می‌دهم چون می‌خواهم در خارج درس بخوانم. به نمره‌ی کلی ۶.۵ نیاز دارم. سه ماه آماده می‌شوم و هر روز تمرین می‌کنم.', skill: 'writing' }
  ] },

  /* ─────────────────────────── xl-02 ─────────────────────────── */
  { id: 'xl-02', unit: 'xl-u1', steps: [
    { t: 'info', html: '<p>Reading: skimming و scanning 👀</p><table><tr><th>تکنیک</th><th>هدف</th><th>سرعت</th></tr><tr><td>Skimming</td><td>فهم کلی متن</td><td>سریع</td></tr><tr><td>Scanning</td><td>پیدا کردن یک اطلاعات خاص (عدد، اسم)</td><td>خیلی سریع</td></tr><tr><td>Close reading</td><td>فهم جزئیات جمله</td><td>آهسته</td></tr></table><p>اول سؤال‌ها را بخوان، بعد متن را skim کن و برای جواب‌ها scan کن.</p><div class="tip">برای skimming عنوان‌ها، جمله‌ی اول هر پاراگراف و کلمه‌های تکراری را ببین؛ کلمه‌به‌کلمه نخوان.</div>' },
    { t: 'vocab', title: 'مهارت خواندن', items: [
      { w: 'skim', fa: 'سریع خواندن برای مفهوم', pr: 'skim', prFa: 'اسکیم', ipa: 'skɪm', emoji: '⚡' },
      { w: 'scan', fa: 'جست‌وجوی اطلاعات خاص', pr: 'skan', prFa: 'اسکن', ipa: 'skæn', emoji: '🔍' },
      { w: 'paragraph', fa: 'پاراگراف', pr: 'PAIR-ə-graf', prFa: 'پاراگراف', ipa: 'ˈpærəɡrɑːf', emoji: '📄' },
      { w: 'keyword', fa: 'کلمه‌ی کلیدی', pr: 'KEE-wurd', prFa: 'کی‌وُرد', ipa: 'ˈkiːwɜːd', emoji: '🔑' },
      { w: 'main idea', fa: 'ایده‌ی اصلی', pr: 'mayn ai-DEE-ə', prFa: 'مین آیدیا', ipa: 'meɪn aɪˈdɪə', emoji: '💡' },
      { w: 'detail', fa: 'جزئیات', pr: 'DEE-tayl', prFa: 'دیتِیل', ipa: 'ˈdiːteɪl', emoji: '🔬' }
    ] },
    { t: 'listen', say: 'Skim the text first, then scan for the keywords in the questions.', q: 'اول چه کاری باید کرد؟', opts: ['متن را سریع مرور کرد', 'کلمه‌به‌کلمه خواند', 'جواب‌ها را نوشت'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'To find a date in a long text, you should ___.', q: 'کدوم درست است؟', opts: ['scan for numbers', 'read every word slowly', 'memorise the text'], a: 0, why: 'برای پیدا کردن تاریخ، اعداد را scan می‌کنیم.', skill: 'reading' },
    { t: 'fill', text: 'The first sentence of a paragraph often gives the ___ idea.', a: 'main', why: 'جمله‌ی اول معمولاً ایده‌ی اصلی را می‌دهد.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «اول سؤال‌ها را بخوان.»', a: 'Read the questions first.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['Do', 'not', 'read', 'every', 'word', 'slowly'], a: 'Do not read every word slowly', fa: 'هر کلمه را آهسته نخوان.', skill: 'writing' },
    { t: 'match', pairs: [['skim', 'مرور سریع'], ['scan', 'جست‌وجوی خاص'], ['paragraph', 'پاراگراف'], ['keyword', 'کلمه‌ی کلیدی'], ['main idea', 'ایده‌ی اصلی']], q: 'تکنیک و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'The City of Bikes', text: 'Copenhagen is famous for its bicycles. Almost half of the people who work in the city travel by bike every day. The city has more than 350 kilometres of bike paths. In winter, the number falls, but many people still ride. The local government wants to increase cycling because it reduces traffic and pollution. Visitors can rent a bike for about ten euros a day.', fa: 'کپنهاگ به دوچرخه‌هایش مشهور است. تقریباً نیمی از کسانی که در شهر کار می‌کنند هر روز با دوچرخه رفت‌وآمد می‌کنند. شهر بیش از ۳۵۰ کیلومتر مسیر دوچرخه دارد. در زمستان تعداد کم می‌شود، ولی خیلی‌ها هنوز دوچرخه می‌روند. دولت محلی می‌خواهد دوچرخه‌سواری را افزایش دهد، چون ترافیک و آلودگی را کم می‌کند. بازدیدکنندگان می‌توانند روزی حدود ده یورو دوچرخه اجاره کنند.', questions: [
      { q: 'How long are the bike paths?', opts: ['More than 350 km', 'About 100 km', 'Less than 50 km'], a: 0 },
      { q: 'Why does the government want more cycling?', opts: ['It reduces traffic and pollution', 'It makes money', 'It is faster than cars'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Exam tips', lines: [
      { who: 'Teacher', en: 'How much time do you spend on one question?', fa: 'چقدر برای یک سؤال وقت می‌گذاری؟' },
      { who: 'Ali', en: 'Too much. I read every word.', fa: 'زیادی. هر کلمه را می‌خوانم.' },
      { who: 'Teacher', en: 'Don’t do that. Skim first, then scan.', fa: 'این کار را نکن. اول مرور کن، بعد جست‌وجو.' },
      { who: 'Ali', en: 'So I should find the keywords?', fa: 'پس باید کلمه‌های کلیدی را پیدا کنم؟' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'How do you usually read a long English text?', qFa: 'معمولاً یک متن انگلیسی طولانی را چطور می‌خوانی؟', model: 'First I look at the title and the questions. Then I skim the paragraphs quickly. When I find the keyword, I read that sentence carefully.', modelFa: 'اول عنوان و سؤال‌ها را نگاه می‌کنم. بعد پاراگراف‌ها را سریع مرور می‌کنم. وقتی کلمه‌ی کلیدی را پیدا کردم، آن جمله را با دقت می‌خوانم.', skill: 'speaking' },
    { t: 'write', prompt: 'در چهار جمله روش خودت برای خواندن متن آزمون را توضیح بده.', minWords: 20, keywords: ['skim', 'scan', 'keyword'], model: 'I read the questions first. Then I skim the text for the main idea. I scan for names and numbers. Finally I read the important sentences again.', modelFa: 'اول سؤال‌ها را می‌خوانم. بعد متن را برای ایده‌ی اصلی مرور می‌کنم. اسم‌ها و اعداد را جست‌وجو می‌کنم. در نهایت جمله‌های مهم را دوباره می‌خوانم.', skill: 'writing' }
  ] },

  /* ─────────────────────────── xl-03 ─────────────────────────── */
  { id: 'xl-03', unit: 'xl-u1', steps: [
    { t: 'info', html: '<p>True / False / Not Given ✅❌❓</p><table><tr><th>جواب</th><th>معنی</th></tr><tr><td>True</td><td>متن همان را می‌گوید</td></tr><tr><td>False</td><td>متن خلافش را می‌گوید</td></tr><tr><td>Not Given</td><td>متن درباره‌اش چیزی نمی‌گوید</td></tr></table><p>کلید کار: فقط بر اساس متن جواب بده، نه دانش خودت.</p><div class="tip">اگر اطلاعاتی در متن نیست، حتی اگر در واقعیت درست باشد، جواب Not Given است.</div>' },
    { t: 'vocab', title: 'واژگان قضاوت', items: [
      { w: 'true', fa: 'درست', pr: 'troo', prFa: 'ترو', ipa: 'truː', emoji: '✅' },
      { w: 'false', fa: 'غلط', pr: 'fols', prFa: 'فالس', ipa: 'fɔːls', emoji: '❌' },
      { w: 'not given', fa: 'بی‌پاسخ در متن', pr: 'not GIV-ən', prFa: 'نات گیوِن', ipa: 'nɒt ˈɡɪvn', emoji: '❓' },
      { w: 'statement', fa: 'گزاره', pr: 'STAYT-mənt', prFa: 'ستِیتمِنت', ipa: 'ˈsteɪtmənt', emoji: '📝' },
      { w: 'according to', fa: 'بر اساس', pr: 'ə-KOR-ding too', prFa: 'اکوردینگ تو', ipa: 'əˈkɔːdɪŋ tuː', emoji: '📖' },
      { w: 'mention', fa: 'اشاره کردن', pr: 'MEN-shən', prFa: 'منشن', ipa: 'ˈmenʃn', emoji: '👉' }
    ] },
    { t: 'listen', say: 'Answer only according to the text, not your own knowledge.', q: 'بر اساس چه چیزی جواب بدهیم؟', opts: ['فقط متن', 'دانش خودمان', 'حدس'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'The text says the museum is free. The statement says “The museum costs money.”', q: 'جواب چیست؟', opts: ['False', 'True', 'Not Given'], a: 0, why: 'متن خلاف گزاره را می‌گوید → False.', skill: 'reading' },
    { t: 'fill', text: 'If the text does not ___ the information, the answer is Not Given.', a: 'mention', why: 'اگر متن اشاره نکند، Not Given است.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «بر اساس متن، این جمله درست است.»', a: 'According to the text, this statement is true.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['Do', 'not', 'use', 'your', 'own', 'knowledge'], a: 'Do not use your own knowledge', fa: 'از دانش خودت استفاده نکن.', skill: 'writing' },
    { t: 'match', pairs: [['true', 'متن تأیید می‌کند'], ['false', 'متن رد می‌کند'], ['not given', 'متن چیزی نمی‌گوید'], ['statement', 'گزاره'], ['according to', 'بر اساس']], q: 'جواب و معنی را وصل کن', skill: 'reading' },
    { t: 'tf', title: 'Sleep and Learning', text: 'A study at a British university followed 200 students for one year. Students who slept at least seven hours a night got better results in their exams. The study did not ask students about their diet. It also found that students who used their phones in bed slept less. The researchers suggest keeping phones outside the bedroom.', items: [
      { s: 'Students who slept seven hours got better exam results.', v: true },
      { s: 'The study asked students about their diet.', v: false },
      { s: 'Students who used phones in bed slept less.', v: true },
      { s: 'The study took place in Australia.', v: false }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Checking answers', lines: [
      { who: 'Nina', en: 'I chose True, but the text doesn’t mention the price.', fa: 'من True زدم، ولی متن به قیمت اشاره نکرده.' },
      { who: 'Omid', en: 'Then it’s Not Given. You can’t guess.', fa: 'پس Not Given است. نمی‌شود حدس زد.' },
      { who: 'Nina', en: 'What if I know it’s true in real life?', fa: 'اگر بدانم در واقعیت درست است چه؟' },
      { who: 'Omid', en: 'It still doesn’t matter. Only the text counts.', fa: 'باز هم مهم نیست. فقط متن ملاک است.' }
    ], role: 0, skill: 'speaking' },
    { t: 'speakq', q: 'Why is Not Given the hardest answer for many students?', qFa: 'چرا Not Given برای بسیاری از دانشجوها سخت‌ترین جواب است؟', model: 'Because students often use their own knowledge. They want to answer True or False, but sometimes the text says nothing. You need to check every word carefully.', modelFa: 'چون دانشجوها اغلب از دانش خودشان استفاده می‌کنند. می‌خواهند True یا False بزنند، ولی گاهی متن هیچ چیزی نمی‌گوید. باید هر کلمه را با دقت بررسی کنی.', skill: 'speaking' },
    { t: 'write', prompt: 'سه نکته برای حل سؤال‌های True/False/Not Given بنویس.', minWords: 18, keywords: ['text', 'Not Given', 'statement'], model: 'Read the statement and find the keyword. Compare it with the exact words in the text. If the text says nothing, choose Not Given.', modelFa: 'گزاره را بخوان و کلمه‌ی کلیدی را پیدا کن. آن را با کلمه‌های دقیق متن مقایسه کن. اگر متن چیزی نگوید، Not Given را انتخاب کن.', skill: 'writing' }
  ] },

  /* ─────────────────────────── xl-04 ─────────────────────────── */
  { id: 'xl-04', unit: 'xl-u2', steps: [
    { t: 'info', html: '<p>Listening: نکته‌برداری و تکمیل فرم 🎧</p><p>در بخش Listening باید هم‌زمان گوش بدهی و بنویسی. سه قاعده:</p><table><tr><th>قاعده</th><th>مثال</th></tr><tr><td>فقط کلمه‌های مهم</td><td>meeting → Mon 9 am</td></tr><tr><td>علامت اختصاری</td><td>appt = appointment</td></tr><tr><td>توجه به املای اسم‌ها</td><td>B-R-O-W-N</td></tr></table><p>پاسخ‌ها معمولاً به ترتیب صدا می‌آیند.</p><div class="tip">اگر یک پاسخ را از دست دادی، متوقف نشو؛ فوراً به سؤال بعدی برو.</div>' },
    { t: 'vocab', title: 'نکته‌برداری', items: [
      { w: 'note', fa: 'یادداشت', pr: 'noht', prFa: 'نوت', ipa: 'nəʊt', emoji: '📝' },
      { w: 'form', fa: 'فرم', pr: 'form', prFa: 'فورم', ipa: 'fɔːm', emoji: '📋' },
      { w: 'spelling', fa: 'املاء', pr: 'SPEL-ing', prFa: 'اسپلینگ', ipa: 'ˈspelɪŋ', emoji: '🔤' },
      { w: 'abbreviation', fa: 'اختصار', pr: 'ə-bree-vee-AY-shən', prFa: 'ابریویِیشن', ipa: 'əˌbriːviˈeɪʃn', emoji: '✂️' },
      { w: 'miss', fa: 'از دست دادن', pr: 'mis', prFa: 'میس', ipa: 'mɪs', emoji: '💨' },
      { w: 'order', fa: 'ترتیب', pr: 'OR-der', prFa: 'اردر', ipa: 'ˈɔːrdər', emoji: '🔢' }
    ] },
    { t: 'listen', say: 'The meeting is on Monday at nine in the morning.', q: 'جلسه کِی است؟', opts: ['دوشنبه ساعت نه صبح', 'یکشنبه ساعت نه شب', 'دوشنبه ساعت نه شب'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'In note-taking, you should write ___.', q: 'کدوم درست است؟', opts: ['only key words', 'every single word', 'full sentences'], a: 0, why: 'در نکته‌برداری فقط کلمه‌های کلیدی نوشته می‌شود.', skill: 'reading' },
    { t: 'fill', text: 'The answers usually come in the same ___ as the questions.', a: 'order', why: 'پاسخ‌ها معمولاً به ترتیب سؤال‌ها می‌آیند.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «اگر یک جواب را از دست دادی، به سؤال بعدی برو.»', a: 'If you miss an answer, move to the next question.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['Write', 'only', 'the', 'key', 'words'], a: 'Write only the key words', fa: 'فقط کلمه‌های کلیدی را بنویس.', skill: 'writing' },
    { t: 'match', pairs: [['note', 'یادداشت'], ['form', 'فرم'], ['spelling', 'املاء'], ['abbreviation', 'اختصار'], ['order', 'ترتیب']], q: 'کلمه و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'Booking a Course', text: 'The conversation is about a language course. The student’s name is Marta Lopez and her phone number is 0774 320 918. She wants the evening class on Tuesdays and Thursdays. The course starts on 3 October and costs £240. The office asks her to bring a photo and to arrive fifteen minutes early on the first day.', fa: 'مکالمه درباره‌ی یک دوره‌ی زبان است. نام دانشجو مارتا لوپز و شماره‌ی تلفنش ۰۷۷۴ ۳۲۰ ۹۱۸ است. کلاس عصر سه‌شنبه و پنجشنبه را می‌خواهد. دوره سوم اکتبر شروع می‌شود و ۲۴۰ پوند هزینه دارد. دفتر از او می‌خواهد یک عکس بیاورد و روز اول پانزده دقیقه زودتر برسد.', questions: [
      { q: 'Which class does Marta want?', opts: ['Evening, Tuesday and Thursday', 'Morning, Monday and Wednesday', 'Weekend'], a: 0 },
      { q: 'How much does the course cost?', opts: ['£240', '£320', '£140'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Checking notes', lines: [
      { who: 'Teacher', en: 'What did you write for the date?', fa: 'برای تاریخ چه نوشتی؟' },
      { who: 'Ali', en: 'I wrote “3 Oct”. Is that enough?', fa: 'نوشتم «۳ اکتبر». کافی است؟' },
      { who: 'Teacher', en: 'Yes, but write the day too.', fa: 'بله، ولی روز را هم بنویس.' },
      { who: 'Ali', en: 'OK, I’ll add “Tue”.', fa: 'باشه، «سه‌شنبه» را اضافه می‌کنم.' }
    ], role: 0, skill: 'speaking' },
    { t: 'speakq', q: 'How do you take notes when you listen to English?', qFa: 'وقتی به انگلیسی گوش می‌دهی چطور یادداشت برداری می‌کنی؟', model: 'I write only names, numbers and verbs. I use short forms like “appt” for appointment. I never try to write full sentences.', modelFa: 'فقط اسم‌ها، اعداد و فعل‌ها را می‌نویسم. از شکل‌های کوتاه مثل «appt» برای appointment استفاده می‌کنم. هرگز سعی نمی‌کنم جمله‌ی کامل بنویسم.', skill: 'speaking' },
    { t: 'write', prompt: 'یک فرم ثبت‌نام فرضی را با پنج نکته‌ی کوتاه پر کن (نام، تاریخ، ساعت، کلاس، هزینه).', minWords: 15, keywords: ['name', 'date', 'time'], model: 'Name: Sara Ahmadi. Course: English B1. Date: 12 May. Time: 18:00. Price: 200 dollars. Teacher: Mr Brown.', modelFa: 'نام: سارا احمدی. دوره: انگلیسی B1. تاریخ: ۱۲ مه. ساعت: ۱۸:۰۰. قیمت: ۲۰۰ دلار. معلم: آقای براون.', skill: 'writing' }
  ] },

  /* ─────────────────────────── xl-05 ─────────────────────────── */
  { id: 'xl-05', unit: 'xl-u2', steps: [
    { t: 'info', html: '<p>Speaking Part 1: سؤال‌های ساده درباره‌ی خودت 🗣️</p><p>۴ تا ۵ دقیقه، درباره‌ی خانه، کار، تحصیل، سرگرمی و خانواده.</p><table><tr><th>ضعیف</th><th>خوب</th></tr><tr><td>Yes, I like it.</td><td>Yes, I really enjoy it because it helps me relax after work.</td></tr></table><p>ساختار پاسخ خوب: <b>جواب + دلیل + مثال کوتاه</b>.</p><p><span class="say" data-say="I enjoy reading because it helps me relax after a long day.">I enjoy reading because it helps me relax after a long day.</span></p><div class="tip">جواب یک‌کلمه‌ای نده. حتی دو جمله‌ی ساده بهتر از یک «Yes» است.</div>' },
    { t: 'vocab', title: 'موضوع‌های Part 1', items: [
      { w: 'hometown', fa: 'شهر زادگاه', pr: 'HOHM-townd', prFa: 'هوم‌تاون', ipa: 'ˈhəʊmtaʊnd', emoji: '🏙️' },
      { w: 'free time', fa: 'وقت آزاد', pr: 'free time', prFa: 'فری تایم', ipa: 'friː taɪm', emoji: '🎨' },
      { w: 'relax', fa: 'آرام شدن', pr: 'ri-LAKS', prFa: 'ریلکس', ipa: 'rɪˈlæks', emoji: '😌' },
      { w: 'hobby', fa: 'سرگرمی', pr: 'HOB-ee', prFa: 'هابی', ipa: 'ˈhɒbi', emoji: '🎸' },
      { w: 'usually', fa: 'معمولاً', pr: 'YOO-zhoo-ə-lee', prFa: 'یوژوالی', ipa: 'ˈjuːʒuəli', emoji: '🔁' },
      { w: 'because', fa: 'چون', pr: 'bi-KOZ', prFa: 'بیکاز', ipa: 'bɪˈkɒz', emoji: '➡️' }
    ] },
    { t: 'listen', say: 'I enjoy reading because it helps me relax after a long day.', q: 'چرا خواندن را دوست دارد؟', opts: ['چون کمکش می‌کند آرام شود', 'چون ارزان است', 'چون معلمش گفته'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'Which answer is better for Speaking Part 1?', q: 'کدوم پاسخ بهتر است؟', opts: ['Yes, I do, because it’s fun and I meet friends.', 'Yes.', 'No idea.'], a: 0, why: 'پاسخ خوب جواب + دلیل دارد.', skill: 'reading' },
    { t: 'fill', text: 'I usually play football ___ the weekend.', a: 'at', why: 'at the weekend در انگلیسی بریتانیایی رایج است.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «من در تهران زندگی می‌کنم، شهری بزرگ و شلوغ.»', a: 'I live in Tehran, which is a big and busy city.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['I', 'usually', 'spend', 'my', 'free', 'time', 'reading'], a: 'I usually spend my free time reading', fa: 'من معمولاً وقت آزادم را با خواندن می‌گذرانم.', skill: 'writing' },
    { t: 'match', pairs: [['hometown', 'شهر زادگاه'], ['free time', 'وقت آزاد'], ['relax', 'آرام شدن'], ['hobby', 'سرگرمی'], ['usually', 'معمولاً']], q: 'کلمه و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'A Good Answer', text: 'Examiner: Do you enjoy cooking? Candidate: Yes, I do. I usually cook at the weekend because I have more time. I like making simple Iranian dishes, and last week I learned a new soup recipe. It was not perfect, but my family enjoyed it.', fa: 'ممتحن: آشپزی را دوست داری؟ داوطلب: بله. معمولاً آخر هفته آشپزی می‌کنم، چون وقت بیشتری دارم. دوست دارم غذاهای ساده‌ی ایرانی درست کنم و هفته‌ی پیش یک دستور سوپ جدید یاد گرفتم. عالی نشد، ولی خانواده‌ام دوستش داشتند.', questions: [
      { q: 'When does the candidate usually cook?', opts: ['At the weekend', 'Every morning', 'On Fridays'], a: 0 },
      { q: 'What did the candidate learn last week?', opts: ['A soup recipe', 'A new language', 'A dance'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Part 1 practice', lines: [
      { who: 'Examiner', en: 'Where are you from?', fa: 'اهل کجایی؟' },
      { who: 'Candidate', en: 'I’m from Shiraz, a city in the south of Iran.', fa: 'اهل شیرازم، شهری در جنوب ایران.' },
      { who: 'Examiner', en: 'What do you like about it?', fa: 'چه چیزی از آن دوست داری؟' },
      { who: 'Candidate', en: 'I like the old buildings and the food. The people are also very friendly.', fa: 'ساختمان‌های قدیمی و غذا را دوست دارم. مردم هم خیلی مهربان هستند.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'Where are you from, and what do you like about it?', qFa: 'اهل کجایی و چه چیزی از آنجا را دوست داری؟', model: 'I am from Tabriz, a city in the north-west of Iran. I like it because the people are kind and the food is delicious. It is also cooler than many other cities in summer.', modelFa: 'اهل تبریزم، شهری در شمال غرب ایران. دوستش دارم چون مردمش مهربان‌اند و غذایش خوشمزه است. تابستان هم از بسیاری شهرهای دیگر خنک‌تر است.', skill: 'speaking' },
    { t: 'write', prompt: 'به سؤال «What do you do in your free time?» با جواب + دلیل + مثال پاسخ بده.', minWords: 20, keywords: ['free time', 'because', 'usually'], model: 'In my free time I usually watch films and walk in the park. I like it because it helps me relax after work. Last weekend I watched a French film with my sister.', modelFa: 'در وقت آزادم معمولاً فیلم می‌بینم و در پارک قدم می‌زنم. دوستش دارم چون کمکم می‌کند بعد از کار آرام شوم. آخر هفته‌ی پیش با خواهرم یک فیلم فرانسوی دیدم.', skill: 'writing' }
  ] },

  /* ─────────────────────────── xl-06 ─────────────────────────── */
  { id: 'xl-06', unit: 'xl-u3', steps: [
    { t: 'info', html: '<p>Writing Task 2: مقاله‌ی نظر (۲۵۰ کلمه، ۴۰ دقیقه) ✍️</p><table><tr><th>پاراگراف</th><th>محتوا</th></tr><tr><td>مقدمه</td><td>موضوع را باز کن + نظرت را بگو</td></tr><tr><td>بدنه ۱</td><td>دلیل اول + مثال</td></tr><tr><td>بدنه ۲</td><td>دلیل دوم + مثال</td></tr><tr><td>نتیجه</td><td>نظر را خلاصه کن</td></tr></table><p>عبارت‌های مفید: <span class="say" data-say="In my opinion, public transport should be free for students.">In my opinion, public transport should be free for students.</span></p><div class="tip">نمره‌ی Writing به پاسخ کامل به سؤال، انسجام، واژگان و گرامر بستگی دارد؛ جمله‌های بلند و پیچیده همیشه بهتر نیستند.</div>' },
    { t: 'vocab', title: 'نوشتن مقاله', items: [
      { w: 'opinion', fa: 'نظر', pr: 'ə-PIN-yən', prFa: 'اپینیون', ipa: 'əˈpɪnjən', emoji: '💭' },
      { w: 'argument', fa: 'استدلال', pr: 'AR-gyə-mənt', prFa: 'ارگیومِنت', ipa: 'ˈɑːɡjumənt', emoji: '⚖️' },
      { w: 'however', fa: 'با این حال', pr: 'how-EV-er', prFa: 'هاوور', ipa: 'haʊˈevər', emoji: '↔️' },
      { w: 'therefore', fa: 'بنابراین', pr: 'THAIR-for', prFa: 'دِرِفور', ipa: 'ˈðeəfɔːr', emoji: '➡️' },
      { w: 'example', fa: 'مثال', pr: 'ig-ZAM-pəl', prFa: 'ایگزامپل', ipa: 'ɪɡˈzɑːmpl', emoji: '📌' },
      { w: 'conclusion', fa: 'نتیجه‌گیری', pr: 'kən-KLOO-zhən', prFa: 'کانکلوژن', ipa: 'kənˈkluːʒn', emoji: '🏁' }
    ] },
    { t: 'listen', say: 'In my opinion, public transport should be free for students.', q: 'نظر گوینده چیست؟', opts: ['حمل‌ونقل عمومی برای دانشجوها رایگان باشد', 'دانشجوها کمتر سفر کنند', 'قیمت بلیت بالا برود'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'Which sentence is a good thesis statement?', q: 'کدوم جمله بهتر است؟', opts: ['I believe cities should invest more in public transport.', 'Public transport is a topic.', 'I will write about transport now.'], a: 0, why: 'جمله‌ی thesis باید نظر روشن بدهد.', skill: 'reading' },
    { t: 'fill', text: '___, the government should spend more on education. (بنابراین)', a: 'Therefore', why: 'Therefore برای نتیجه‌گیری به کار می‌رود.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «به نظر من، ورزش در مدارس مهم است.»', a: 'In my opinion, sport is important in schools.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['This', 'essay', 'will', 'discuss', 'both', 'sides'], a: 'This essay will discuss both sides', fa: 'این مقاله هر دو طرف را بررسی می‌کند.', skill: 'writing' },
    { t: 'match', pairs: [['opinion', 'نظر'], ['argument', 'استدلال'], ['however', 'با این حال'], ['therefore', 'بنابراین'], ['conclusion', 'نتیجه']], q: 'کلمه و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'A Model Paragraph', text: 'Some people believe that university education should be free for everyone. In my opinion, this is a good idea, but only for students from low-income families. First, free education gives talented young people a chance to study. For example, many students work full-time and cannot pay high fees. However, free education for all is expensive, so governments should focus on those who need help most.', fa: 'بعضی‌ها معتقدند تحصیل دانشگاهی باید برای همه رایگان باشد. به نظر من این ایده خوب است، ولی فقط برای دانشجویان خانواده‌های کم‌درآمد. اول، تحصیل رایگان به جوانان بااستعداد فرصت درس خواندن می‌دهد. مثلاً بسیاری از دانشجویان تمام‌وقت کار می‌کنند و نمی‌توانند شهریه‌ی بالا بپردازند. با این حال، تحصیل رایگان برای همه گران است، بنابراین دولت‌ها باید روی کسانی تمرکز کنند که بیشترین نیاز را دارند.', questions: [
      { q: 'What is the writer’s opinion?', opts: ['Free education only for low-income families', 'Free education for everyone', 'No free education'], a: 0 },
      { q: 'What example is given?', opts: ['Students who work full-time cannot pay fees', 'Students study abroad', 'Universities are closing'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Planning an essay', lines: [
      { who: 'Teacher', en: 'What is your opinion on online learning?', fa: 'نظرت درباره‌ی یادگیری آنلاین چیست؟' },
      { who: 'Sara', en: 'I think it is useful, but it cannot replace teachers.', fa: 'فکر می‌کنم مفید است، ولی نمی‌تواند جای معلم‌ها را بگیرد.' },
      { who: 'Teacher', en: 'Good. What is your first reason?', fa: 'خوب. دلیل اولت چیست؟' },
      { who: 'Sara', en: 'Students can study anywhere, for example when they travel.', fa: 'دانشجوها هر جا می‌توانند درس بخوانند، مثلاً وقتی سفر می‌کنند.' }
    ], role: 0, skill: 'speaking' },
    { t: 'speakq', q: 'Do you think exams are the best way to test students?', qFa: 'فکر می‌کنی امتحان بهترین راه سنجش دانشجوهاست؟', model: 'In my opinion, exams are useful but not enough. They show what students remember, but they do not show creativity. Schools should also use projects and presentations.', modelFa: 'به نظر من امتحان‌ها مفیدند ولی کافی نیستند. نشان می‌دهند دانشجو چه چیزی یادش مانده، ولی خلاقیت را نشان نمی‌دهند. مدارس باید از پروژه و ارائه هم استفاده کنند.', skill: 'speaking' },
    { t: 'write', prompt: 'یک مقاله‌ی کوتاه (مقدمه، دو دلیل، نتیجه) درباره‌ی «آیا تلفن همراه در مدرسه باید ممنوع باشد؟» بنویس.', minWords: 60, keywords: ['In my opinion', 'because', 'However', 'Therefore'], model: 'In my opinion, mobile phones should not be banned in schools, but they should be used carefully. First, phones are useful learning tools. For example, students can check a word in a dictionary or watch a short educational video. However, phones can also distract students during lessons. Therefore, schools should have clear rules: phones must be off during class and can be used only for learning activities.', modelFa: 'به نظر من تلفن همراه در مدرسه نباید ممنوع شود، ولی باید با احتیاط استفاده شود. اول، گوشی‌ها ابزار یادگیری مفیدی هستند. مثلاً دانش‌آموزان می‌توانند معنی کلمه‌ای را در دیکشنری چک کنند یا ویدئوی آموزشی کوتاهی ببینند. با این حال، گوشی‌ها می‌توانند حواس دانش‌آموزان را در کلاس پرت کنند. بنابراین، مدارس باید قانون روشن داشته باشند: گوشی‌ها در کلاس باید خاموش باشند و فقط برای فعالیت‌های یادگیری استفاده شوند.', skill: 'writing' }
  ] }

  ]);
})();

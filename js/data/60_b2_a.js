/* LingoLab — B1: experience & time (b1-01 … b1-03) */
(function () {
  'use strict';
  const D = window.LL.Data;
  D.addLessons([

  /* ─────────────────────────── b1-01 ─────────────────────────── */
  { id: 'b2-01', unit: 'b2-u1', steps: [
    { t: 'info', html: '<p>حال کامل: تجربه‌های زندگی 🌍</p><p>have / has + قسمت سوم فعل (V3)</p><table><tr><th>جمله</th><th>معنی</th></tr><tr><td>I <b>have visited</b> Istanbul.</td><td>استانبول بوده‌ام.</td></tr><tr><td>She <b>has never eaten</b> sushi.</td><td>او هرگز سوشی نخورده.</td></tr><tr><td><b>Have</b> you ever <b>been</b> abroad?</td><td>تا حالا خارج رفته‌ای؟</td></tr></table><div class="tip">حال کامل زمان مشخص ندارد؛ درباره‌ی تجربه است، نه «کی». با yesterday و last year گذشته‌ی ساده می‌آید.</div>' },
    { t: 'vocab', title: 'تجربه و سفر', items: [
      { w: 'ever', fa: 'تا حالا (در سؤال)', pr: 'EV-er', prFa: 'اوِر', ipa: 'ˈevər', emoji: '❓' },
      { w: 'never', fa: 'هرگز', pr: 'NEV-er', prFa: 'نِوِر', ipa: 'ˈnevər', emoji: '🚫' },
      { w: 'abroad', fa: 'خارج از کشور', pr: 'uh-BRAWD', prFa: 'اِبراد', ipa: 'əˈbrɔːd', emoji: '🌐' },
      { w: 'experience', fa: 'تجربه', pr: 'ik-SPEER-ee-uns', prFa: 'اکسپیرینس', ipa: 'ɪkˈspɪəriəns', emoji: '🎒' },
      { w: 'try', fa: 'امتحان کردن', pr: 'trai', prFa: 'ترای', ipa: 'traɪ', emoji: '🥢' },
      { w: 'taste', fa: 'مزه دادن / چشیدن', pr: 'tayst', prFa: 'تِیست', ipa: 'teɪst', emoji: '😋' }
    ] },
    { t: 'listen', say: 'I have never been abroad.', q: 'کدوم جمله رو شنیدی؟', opts: ['I have never been abroad.', 'I have ever been abroad.', 'I have never been alone.'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'Have you ever eaten sushi?', q: 'کدوم جمله رو شنیدی؟', opts: ['Have you ever eaten sushi?', 'Have you ever eaten pizza?', 'Did you ever eat sushi?'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'She ___ visited London twice.', q: 'کدوم کلمه درست است؟', opts: ['has', 'have', 'is', 'was'], a: 0, why: 'she → has + V3.', skill: 'reading' },
    { t: 'fill', text: 'I have ___ seen this film. (هرگز)', a: 'never', why: 'never بین have و فعل می‌آید.' },
    { t: 'type', q: 'به انگلیسی: «تا حالا به شیراز رفته‌ای؟»', a: 'Have you ever been to Shiraz?', hint: true },
    { t: 'unscramble', words: ['Have', 'you', 'ever', 'been', 'to', 'Turkey'], a: 'Have you ever been to Turkey', fa: 'تا حالا به ترکیه رفته‌ای؟' },
    { t: 'match', pairs: [['ever', 'تا حالا'], ['never', 'هرگز'], ['been', 'رفته بودن'], ['abroad', 'خارج از کشور']] },
    { t: 'read', title: 'Places I Have Seen', text: 'I have travelled to six countries, but I have never lived abroad. My sister has just come back from Japan. She has tried many new foods and she has learned some Japanese words. She says the best experience was a small restaurant in Kyoto.', fa: 'به شش کشور سفر کرده‌ام، ولی هرگز خارج از کشور زندگی نکرده‌ام. خواهرم همین حالا از ژاپن برگشته. غذاهای جدید زیادی امتحان کرده و چند کلمه‌ی ژاپنی یاد گرفته. می‌گوید بهترین تجربه یک رستوران کوچک در کیوتو بود.', questions: [
      { q: 'How many countries has the writer visited?', opts: ['Six', 'Three', 'Two'], a: 0 },
      { q: 'Where has the sister been?', opts: ['Japan', 'Turkey', 'London'], a: 0 }
    ] },
    { t: 'dialogue', title: 'Have you ever…?', lines: [
      { who: 'Sara', en: 'Have you ever been abroad?', fa: 'تا حالا خارج از کشور بوده‌ای؟' },
      { who: 'Ali', en: 'Yes, I have been to Turkey twice.', fa: 'بله، دو بار به ترکیه رفته‌ام.' },
      { who: 'Sara', en: 'Have you ever tried Turkish food?', fa: 'تا حالا غذای ترکی امتحان کرده‌ای؟' },
      { who: 'Ali', en: 'I have never tried it, but I have heard it is delicious.', fa: 'هرگز امتحان نکرده‌ام، ولی شنیده‌ام خوشمزه است.' }
    ], role: 2, skill: 'speaking' },
    { t: 'speakq', q: 'Have you ever travelled alone?', qFa: 'تا حالا تنها سفر کرده‌ای؟', model: 'No, I have never travelled alone, but I have visited many cities with my family. I have tried local food and I have taken a lot of photos.', modelFa: 'نه، هرگز تنها سفر نکرده‌ام، ولی با خانواده‌ام شهرهای زیادی رفته‌ام. غذای محلی امتحان کرده‌ام و کلی عکس گرفته‌ام.', skill: 'speaking' },
    { t: 'write', prompt: 'سه تجربه‌ات را با حال کامل بنویس: جایی که رفته‌ای، چیزی که امتحان کرده‌ای و کاری که هرگز نکرده‌ای.', minWords: 25, keywords: ['have', 'never', 'ever'], model: 'I have visited three cities in Iran. I have tried sushi and I liked it. I have never been on a plane, but I want to travel abroad one day.', modelFa: 'به سه شهر ایران رفته‌ام. سوشی امتحان کرده‌ام و دوستش داشتم. هرگز با هواپیما نرفته‌ام، ولی دوست دارم روزی به خارج سفر کنم.', skill: 'writing' }
  ] },

  /* ─────────────────────────── b1-02 ─────────────────────────── */
  { id: 'b2-02', unit: 'b2-u1', steps: [
    { t: 'info', html: '<p>for و since با حال کامل ⏳</p><table><tr><th>کلمه</th><th>با</th><th>مثال</th></tr><tr><td>for</td><td>مدت زمان</td><td>for five years</td></tr><tr><td>since</td><td>نقطه‌ی شروع</td><td>since 2020</td></tr></table><p><span class="say" data-say="I have lived here since 2019.">I have lived here since 2019.</span></p><p><span class="say" data-say="How long have you studied English?">How long have you studied English?</span></p><div class="tip">برای پرسیدن مدت: How long have you…? — جواب با for یا since.</div>' },
    { t: 'vocab', title: 'مدت و شروع', items: [
      { w: 'since', fa: 'از (زمانی)', pr: 'sins', prFa: 'سینس', ipa: 'sɪns', emoji: '📌' },
      { w: 'for', fa: 'به مدت', pr: 'for', prFa: 'فور', ipa: 'fɔːr', emoji: '⏲️' },
      { w: 'married', fa: 'متأهل', pr: 'MA-reed', prFa: 'مَرید', ipa: 'ˈmærid', emoji: '💍' },
      { w: 'own', fa: 'داشتن (مالک بودن)', pr: 'ohn', prFa: 'اون', ipa: 'oʊn', emoji: '🔑' },
      { w: 'recently', fa: 'اخیراً', pr: 'REE-snt-lee', prFa: 'ریسنتی', ipa: 'ˈriːsəntli', emoji: '🕐' },
      { w: 'career', fa: 'حرفه، مسیر شغلی', pr: 'kuh-REER', prFa: 'کِریـر', ipa: 'kəˈrɪər', emoji: '💼' }
    ] },
    { t: 'listen', say: 'I have lived here since 2019.', q: 'کدوم جمله رو شنیدی؟', opts: ['I have lived here since 2019.', 'I have lived here for 2019.', 'I lived here since 2019.'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'She has worked here for five years.', q: 'کدوم جمله رو شنیدی؟', opts: ['She has worked here for five years.', 'She has worked here since five years.', 'He has worked here for five years.'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'I have known him ___ ten years.', q: 'کدوم کلمه درست است؟', opts: ['for', 'since', 'from', 'in'], a: 0, why: '«ده سال» مدت است → for.', skill: 'reading' },
    { t: 'fill', text: 'We have been friends ___ 2015.', a: 'since', why: '2015 نقطه‌ی شروع است → since.' },
    { t: 'type', q: 'به انگلیسی: «سه سال است که انگلیسی می‌خوانم.»', a: 'I have studied English for three years.', hint: true },
    { t: 'unscramble', words: ['How', 'long', 'have', 'you', 'lived', 'here'], a: 'How long have you lived here', fa: 'چند وقت است که این‌جا زندگی می‌کنی؟' },
    { t: 'match', pairs: [['for two years', 'به مدت دو سال'], ['since 2020', 'از سال ۲۰۲۰'], ['How long…?', 'چه مدت…؟'], ['recently', 'اخیراً']] },
    { t: 'read', title: 'A New Life', text: 'Nima has lived in Tehran for six years. He has worked at a small company since 2021 and he has recently started a new career. His sister has been married for two years and she has owned a shop since last spring. They have known each other for a long time.', fa: 'نیما شش سال است که در تهران زندگی می‌کند. از ۲۰۲۱ در شرکت کوچکی کار می‌کند و اخیراً مسیر شغلی تازه‌ای شروع کرده. خواهرش دو سال است ازدواج کرده و از بهار گذشته مغازه‌ای دارد. آنها مدت زیادی است که هم را می‌شناسند.', questions: [
      { q: 'How long has Nima lived in Tehran?', opts: ['For six years', 'Since 2021', 'For two years'], a: 0 },
      { q: 'When did he start his new career?', opts: ['Recently', 'Six years ago', 'Last spring'], a: 0 }
    ] },
    { t: 'dialogue', title: 'How long have you…?', lines: [
      { who: 'Sara', en: 'How long have you worked here?', fa: 'چند وقت است که این‌جا کار می‌کنی؟' },
      { who: 'Ali', en: 'I have worked here for three years.', fa: 'سه سال است که این‌جا کار می‌کنم.' },
      { who: 'Sara', en: 'And how long have you lived in this city?', fa: 'و چه مدت است که در این شهر زندگی می‌کنی؟' },
      { who: 'Ali', en: 'Since 2018. I have known my neighbours since then.', fa: 'از ۲۰۱۸. از همان موقع همسایه‌هایم را می‌شناسم.' }
    ], role: 2, skill: 'speaking' },
    { t: 'speakq', q: 'How long have you studied English?', qFa: 'چه مدت است که انگلیسی می‌خوانی؟', model: 'I have studied English for two years. I have used this app since last month and I have learned many new words.', modelFa: 'دو سال است که انگلیسی می‌خوانم. از ماه گذشته از این اپ استفاده می‌کنم و کلمه‌های جدید زیادی یاد گرفته‌ام.', skill: 'speaking' },
    { t: 'write', prompt: 'سه جمله با for و since بنویس: مدت زندگی، مدت کار/درس و از چه سالی.', minWords: 25, keywords: ['for', 'since', 'How long'], model: 'I have lived in this city for four years. I have studied English since 2022. I have known my best friend for ten years.', modelFa: 'چهار سال است که در این شهر زندگی می‌کنم. از ۲۰۲۲ انگلیسی می‌خوانم. ده سال است که بهترین دوستم را می‌شناسم.', skill: 'writing' }
  ] },

  /* ─────────────────────────── b1-03 ─────────────────────────── */
  { id: 'b2-03', unit: 'b2-u1', steps: [
    { t: 'info', html: '<p>just / already / yet ✍️</p><table><tr><th>کلمه</th><th>معنی</th><th>جمله</th></tr><tr><td>just</td><td>همین حالا</td><td>She has <b>just</b> left.</td></tr><tr><td>already</td><td>قبلاً، زودتر از انتظار</td><td>I have <b>already</b> eaten.</td></tr><tr><td>yet</td><td>هنوز (منفی/سؤال)</td><td>I haven’t eaten <b>yet</b>.</td></tr></table><div class="tip">با زمان مشخص گذشته (yesterday, last week) از حال کامل استفاده نکن: I saw him yesterday.</div>' },
    { t: 'vocab', title: 'خبر و نتیجه', items: [
      { w: 'just', fa: 'همین حالا', pr: 'just', prFa: 'جاست', ipa: 'dʒʌst', emoji: '⚡' },
      { w: 'already', fa: 'قبلاً، از قبل', pr: 'awl-RED-ee', prFa: 'اُلردی', ipa: 'ɔːlˈredi', emoji: '✅' },
      { w: 'yet', fa: 'هنوز (در سؤال/منفی)', pr: 'yet', prFa: 'یت', ipa: 'jet', emoji: '⏳' },
      { w: 'exam', fa: 'امتحان', pr: 'ig-ZAM', prFa: 'ایگزام', ipa: 'ɪɡˈzæm', emoji: '📝' },
      { w: 'result', fa: 'نتیجه', pr: 'ri-ZULT', prFa: 'ریزالت', ipa: 'rɪˈzʌlt', emoji: '📊' },
      { w: 'news', fa: 'خبر', pr: 'nyooz', prFa: 'نیوز', ipa: 'njuːz', emoji: '📰' }
    ] },
    { t: 'listen', say: 'She has just finished her exam.', q: 'کدوم جمله رو شنیدی؟', opts: ['She has just finished her exam.', 'She has already finished her exam.', 'He has just finished his exam.'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'I haven’t eaten yet.', q: 'کدوم جمله رو شنیدی؟', opts: ['I haven’t eaten yet.', 'I have already eaten.', 'I didn’t eat yet.'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'Have you finished your homework ___?', q: 'کدوم کلمه درست است؟', opts: ['yet', 'already', 'just', 'ever'], a: 0, why: 'در سؤال، yet در انتهای جمله می‌آید.', skill: 'reading' },
    { t: 'fill', text: 'He has ___ left the office. (همین حالا)', a: 'just', why: 'just یعنی همین الان.' },
    { t: 'type', q: 'به انگلیسی: «من هنوز ناهار نخورده‌ام.»', a: 'I haven’t had lunch yet.', hint: true },
    { t: 'unscramble', words: ['She', 'has', 'already', 'seen', 'the', 'film'], a: 'She has already seen the film', fa: 'او از قبل فیلم را دیده است.' },
    { t: 'match', pairs: [['just', 'همین حالا'], ['already', 'از قبل'], ['yet', 'هنوز'], ['news', 'خبر']] },
    { t: 'read', title: 'Good News', text: 'Sara has just called me. She has already finished her exam and she has passed it. Her parents haven’t heard the news yet, so she wants to tell them tonight. I have known Sara for five years and I have never seen her so happy.', fa: 'سارا همین حالا به من زنگ زد. از قبل امتحانش را تمام کرده و قبول شده. پدر و مادرش هنوز خبر را نشنیده‌اند، پس می‌خواهد امشب به آنها بگوید. پنج سال است که سارا را می‌شناسم و هرگز او را این‌قدر خوشحال ندیده‌ام.', questions: [
      { q: 'What has Sara just done?', opts: ['Passed her exam', 'Started a new job', 'Left the city'], a: 0 },
      { q: 'Who hasn’t heard the news yet?', opts: ['Her parents', 'The writer', 'Her teacher'], a: 0 }
    ] },
    { t: 'dialogue', title: 'Catching up', lines: [
      { who: 'Ali', en: 'Have you seen the new film yet?', fa: 'فیلم جدید را هنوز دیده‌ای؟' },
      { who: 'Sara', en: 'Yes, I have already seen it. I watched it last week.', fa: 'بله، از قبل دیده‌ام. هفته‌ی گذشته تماشا کردم.' },
      { who: 'Ali', en: 'I have just bought the tickets for tonight.', fa: 'همین حالا بلیت‌های امشب را خریدم.' },
      { who: 'Sara', en: 'Great! I haven’t eaten yet, so let’s have dinner first.', fa: 'عالی! من هنوز غذا نخورده‌ام، پس اول شام بخوریم.' }
    ], role: 2, skill: 'speaking' },
    { t: 'speakq', q: 'What have you done today?', qFa: 'امروز چه کارهایی کرده‌ای؟', model: 'I have already had breakfast and I have just finished my English lesson. I haven’t done my homework yet.', modelFa: 'صبحانه را قبلاً خورده‌ام و همین حالا درس انگلیسی‌ام را تمام کرده‌ام. هنوز تکالیفم را انجام نداده‌ام.', skill: 'speaking' },
    { t: 'write', prompt: 'کارهای امروزت را با just / already / yet بنویس (سه جمله).', minWords: 25, keywords: ['just', 'already', 'yet'], model: 'I have already cleaned my room. I have just finished my lunch. I haven’t called my friend yet, but I will call him tonight.', modelFa: 'اتاقم را از قبل تمیز کرده‌ام. همین حالا ناهارم را تمام کردم. هنوز به دوستم زنگ نزده‌ام، ولی امشب زنگ می‌زنم.', skill: 'writing' }
  ] },
  ]);
})();

/* LingoLab — A2 lessons: comparison, advice & new structures (a2-13 … a2-24) */
(function () {
  'use strict';
  const D = window.LL.Data;
  D.addLessons([

  /* ─────────────────────────── a2-13 ─────────────────────────── */
  { id: 'b1-13', unit: 'b1-u3', steps: [
    { t: 'info', html: '<p><b>been</b> یا <b>gone</b>؟ ✈️</p><p>هر دو قسمت سوم فعل <b>go</b> هستند، ولی معنی‌شان فرق دارد.</p><table><tr><th>جمله</th><th>معنی</th></tr><tr><td>She has been to Paris.</td><td>رفته و برگشته است.</td></tr><tr><td>She has gone to Paris.</td><td>رفته و هنوز آنجاست.</td></tr></table><p>حال کامل برای تجربه‌ی بدون زمان مشخص است؛ گذشته‌ی ساده برای زمان مشخص.</p><table><tr><th>حال کامل</th><th>گذشته‌ی ساده</th></tr><tr><td>I have visited London twice.</td><td>I visited London in 2019.</td></tr><tr><td>Have you ever been abroad?</td><td>When did you go abroad?</td></tr></table><div class="tip">با last year، yesterday، in 2019 و two days ago از گذشته‌ی ساده استفاده کن. با ever، never، twice و recently حال کامل طبیعی‌تر است.</div>' },
    { t: 'vocab', title: 'سفر و تجربه', items: [
      { w: 'travel', fa: 'سفر کردن', pr: 'TRAV-el', prFa: 'ترَوِل', ipa: 'ˈtrævl', emoji: '✈️' },
      { w: 'abroad', fa: 'خارج از کشور', pr: 'uh-BRAWD', prFa: 'اَبراد', ipa: 'əˈbrɔːd', emoji: '🌍' },
      { w: 'visit', fa: 'بازدید کردن', pr: 'VIZ-it', prFa: 'ویزیت', ipa: 'ˈvɪzɪt', emoji: '🏛️' },
      { w: 'already', fa: 'قبلاً، تا حالا', pr: 'awl-RED-ee', prFa: 'اول‌رِدی', ipa: 'ɔːlˈredi', emoji: '✅' },
      { w: 'recently', fa: 'اخیراً', pr: 'REE-sent-lee', prFa: 'ریسِنتی', ipa: 'ˈriːsntli', emoji: '🕐' },
      { w: 'trip', fa: 'سفر (کوتاه)', pr: 'trip', prFa: 'تریپ', ipa: 'trɪp', emoji: '🧳' },
      { w: 'experience', fa: 'تجربه', pr: 'ik-SPEER-ee-ens', prFa: 'ایکسپیریِنس', ipa: 'ɪkˈspɪriəns', emoji: '🌟' }
    ] },
    { t: 'listen', say: 'She has gone to the bank.', q: 'کدوم جمله رو شنیدی؟', opts: ['She has been to the bank.', 'She has gone to the bank.', 'She went to the bank.'], a: 1, skill: 'listening' },
    { t: 'listen', say: 'I visited London last year.', q: 'کدوم جمله رو شنیدی؟', opts: ['I have visited London.', 'I visit London every year.', 'I visited London last year.'], a: 2, skill: 'listening' },
    { t: 'listenpair', pair: ['been', 'gone'], a: 0, say: 'been', q: 'کدوم رو شنیدی؟', skill: 'listening' },
    { t: 'choice', show: 'My father ___ to Japan twice.', q: 'جای خالی چی می‌شه؟', opts: ['went', 'has been', 'has gone', 'goes'], a: 1, why: 'twice یعنی تجربه و پدر هم برگشته است → has been.', skill: 'reading' },
    { t: 'choice', show: 'We ___ the museum yesterday.', q: 'کدوم جمله درست است؟', opts: ['visited', 'have visited', 'visit', 'are visiting'], a: 0, why: 'yesterday زمان مشخص است، پس گذشته‌ی ساده می‌آید.', skill: 'reading' },
    { t: 'fill', text: 'She isn’t here. She has ___ to the market.', a: 'gone', why: 'او الان اینجا نیست، پس رفته و هنوز برنگشته → gone.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «من دو بار به استانبول رفته‌ام.»', a: 'I have been to Istanbul twice.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['He', 'has', 'gone', 'to', 'work'], a: 'He has gone to work', fa: 'او به سر کار رفته و هنوز آنجاست.', skill: 'writing' },
    { t: 'match', pairs: [['been', 'رفته و برگشته'], ['gone', 'رفته و هنوز آنجاست'], ['last year', 'سال گذشته'], ['recently', 'اخیراً']], q: 'معنی هر عبارت را پیدا کن.', skill: 'reading' },
    { t: 'read', title: 'A Trip to Remember', text: 'Nina has travelled a lot. She has been to Turkey twice and she has visited Dubai once. Last year she went to Georgia with her family. They stayed there for ten days and visited many old churches. Her brother has just gone to the airport because his friend is arriving tonight. Nina has never been to the airport at midnight, so she is staying at home.', fa: 'نینا خیلی سفر کرده است. دو بار به ترکیه رفته و یک بار دبی را دیده است. سال گذشته با خانواده‌اش به گرجستان رفت. ده روز آنجا ماندند و از کلیساهای قدیمی زیادی بازدید کردند. برادرش همین حالا به فرودگاه رفته است، چون دوستش امشب می‌رسد. نینا هرگز نیمه‌شب در فرودگاه نبوده، برای همین در خانه می‌ماند.', questions: [
      { q: 'How many times has Nina been to Turkey?', opts: ['Once', 'Twice', 'Three times'], a: 1 },
      { q: 'When did she go to Georgia?', opts: ['Last year', 'Two years ago', 'Last month'], a: 0 },
      { q: 'Why has her brother gone to the airport?', opts: ['He works there', 'He is flying to Turkey', 'His friend is arriving tonight'], a: 2 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Where is Reza?', lines: [
      { who: 'Sara', en: 'Have you ever been to Turkey?', fa: 'تا حالا ترکیه بوده‌ای؟' },
      { who: 'Ali', en: 'Yes, I have. I went there two years ago.', fa: 'بله. دو سال پیش رفتم.' },
      { who: 'Sara', en: 'Where is Reza? I can’t find him.', fa: 'رضا کجاست؟ پیدایش نمی‌کنم.' },
      { who: 'Ali', en: 'He has gone to the library. He will be back at six.', fa: 'او به کتابخانه رفته است. ساعت شش برمی‌گردد.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'Have you ever been abroad?', qFa: 'تا حالا خارج از کشور بوده‌ای؟', model: 'Yes, I have been to Turkey once. I went there with my family three years ago.', modelFa: 'بله، یک بار ترکیه بوده‌ام. سه سال پیش با خانواده‌ام رفتم.', skill: 'speaking' },
    { t: 'write', prompt: 'درباره‌ی یک سفر بنویس: کجا رفته‌ای، کِی رفتی و آیا دوباره می‌روی. از حال کامل و گذشته‌ی ساده استفاده کن.', minWords: 18, keywords: ['have been', 'went', 'last'], model: 'I have been to Istanbul twice. I went there last summer with my family. We visited the old mosque and ate a lot of good food. I have never been to another country, but I want to go to Italy next year.', modelFa: 'من دو بار استانبول بوده‌ام. تابستان گذشته با خانواده‌ام رفتم. از مسجد قدیمی بازدید کردیم و غذای خوب زیادی خوردیم. هرگز کشور دیگری نبوده‌ام، ولی می‌خواهم سال آینده به ایتالیا بروم.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a2-14 ─────────────────────────── */
  { id: 'b1-14', unit: 'b1-u4', steps: [
    { t: 'info', html: '<p>مقایسه‌ی دو چیز با <b>-er</b> و <b>more</b> ⚖️</p><table><tr><th>صفت کوتاه</th><th>صفت بلند</th></tr><tr><td>cheap → cheaper than</td><td>expensive → more expensive than</td></tr><tr><td>big → bigger than</td><td>interesting → more interesting than</td></tr><tr><td>easy → easier than</td><td>comfortable → more comfortable than</td></tr></table><p><span class="say" data-say="This hotel is cheaper than that one.">This hotel is cheaper than that one.</span></p><p>بی‌قاعده: good → better · bad → worse · far → further</p><div class="tip">صفت‌های یک‌هجایی و دو‌هجاییِ پایان‌یافته به y با -er می‌آیند. صفت‌های بلندتر با more. هیچ‌وقت نگو <b>more cheaper</b>!</div>' },
    { t: 'vocab', title: 'صفت‌های مقایسه', items: [
      { w: 'cheap', fa: 'ارزان', pr: 'cheep', prFa: 'چیپ', ipa: 'tʃiːp', emoji: '💵' },
      { w: 'expensive', fa: 'گران', pr: 'ik-SPEN-siv', prFa: 'ایکسپِنسیو', ipa: 'ɪkˈspensɪv', emoji: '💰' },
      { w: 'fast', fa: 'سریع', pr: 'fast', prFa: 'فست', ipa: 'fæst', emoji: '⚡' },
      { w: 'slow', fa: 'کند', pr: 'sloh', prFa: 'اسلو', ipa: 'sloʊ', emoji: '🐢' },
      { w: 'comfortable', fa: 'راحت', pr: 'KUMF-ter-bl', prFa: 'کامفتربل', ipa: 'ˈkʌmftərbl', emoji: '🛋️' },
      { w: 'crowded', fa: 'شلوغ', pr: 'KROW-did', prFa: 'کراودید', ipa: 'ˈkraʊdɪd', emoji: '👥' },
      { w: 'modern', fa: 'مدرن', pr: 'MOD-ern', prFa: 'مادرن', ipa: 'ˈmɒdərn', emoji: '🏙️' }
    ] },
    { t: 'listen', say: 'This hotel is cheaper than that one.', q: 'کدوم جمله رو شنیدی؟', opts: ['This hotel is cheaper than that one.', 'This hotel is the cheapest.', 'That hotel is cheaper than this one.'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'My new phone is faster than my old phone.', q: 'کدوم جمله رو شنیدی؟', opts: ['My old phone is faster than my new phone.', 'My new phone is faster than my old phone.', 'My new phone is the fastest phone.'], a: 1, skill: 'listening' },
    { t: 'listenpair', pair: ['cheaper', 'cheapest'], a: 0, say: 'cheaper', q: 'کدوم رو شنیدی؟', skill: 'listening' },
    { t: 'choice', show: 'This bag is ___ than that one.', q: 'جای خالی چی می‌شه؟', opts: ['cheap', 'cheaper', 'cheapest', 'more cheap'], a: 1, why: 'cheap یک‌هجایی است → cheaper than.', skill: 'reading' },
    { t: 'choice', show: 'Her English is ___ than mine.', q: 'کدوم شکل درست است؟', opts: ['good', 'better', 'best', 'more good'], a: 1, why: 'صفت good بی‌قاعده است: good → better.', skill: 'reading' },
    { t: 'fill', text: 'My new phone is ___ (fast) than my old one.', a: 'faster', why: 'fast یک‌هجایی است، پس -er می‌گیرد.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «این کتاب از آن کتاب جالب‌تر است.»', a: 'This book is more interesting than that book.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['Tehran', 'is', 'bigger', 'than', 'Karaj'], a: 'Tehran is bigger than Karaj', fa: 'تهران از کرج بزرگ‌تر است.', skill: 'writing' },
    { t: 'match', pairs: [['cheaper', 'ارزان‌تر'], ['more expensive', 'گران‌تر'], ['better', 'بهتر'], ['worse', 'بدتر'], ['bigger', 'بزرگ‌تر']], q: 'معنی هر صفت را پیدا کن.', skill: 'reading' },
    { t: 'read', title: 'Two Cafes', text: 'There are two cafes on my street. Cafe Naranj is smaller than Cafe Setareh, but it is more comfortable. The coffee there is cheaper and the cake is better. Cafe Setareh is bigger and more modern, but it is always crowded and more expensive. I usually go to Naranj because it is quieter than Setareh.', fa: 'در خیابان ما دو کافه هست. کافه‌ی نارنج از کافه‌ی ستاره کوچک‌تر است، ولی راحت‌تر است. قهوه‌اش ارزان‌تر و کیکش بهتر است. کافه‌ی ستاره بزرگ‌تر و مدرن‌تر است، ولی همیشه شلوغ و گران‌تر است. من معمولاً به نارنج می‌روم چون از ستاره ساکت‌تر است.', questions: [
      { q: 'Which cafe is smaller?', opts: ['Cafe Setareh', 'Cafe Naranj', 'They are the same'], a: 1 },
      { q: 'Where is the coffee cheaper?', opts: ['In Cafe Naranj', 'In Cafe Setareh', 'In both cafes'], a: 0 },
      { q: 'Why does the writer usually go to Naranj?', opts: ['It is more modern', 'It is bigger', 'It is quieter and more comfortable'], a: 2 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Which one?', lines: [
      { who: 'Sara', en: 'Which phone is better, this one or that one?', fa: 'کدام گوشی بهتر است، این یکی یا آن یکی؟' },
      { who: 'Ali', en: 'This one is newer, but it is more expensive.', fa: 'این یکی جدیدتر است، ولی گران‌تر است.' },
      { who: 'Sara', en: 'Is the camera better than the old one?', fa: 'دوربینش از قبلی بهتر است؟' },
      { who: 'Ali', en: 'Yes, much better. But the old phone is smaller and easier to use.', fa: 'بله، خیلی بهتر. ولی گوشی قبلی کوچک‌تر و راحت‌تر است.' }
    ], role: 0, skill: 'speaking' },
    { t: 'speakq', q: 'Which city do you like more, Tehran or Isfahan? Why?', qFa: 'کدام شهر را بیشتر دوست داری، تهران یا اصفهان؟ چرا؟', model: 'I like Isfahan more. It is quieter and more beautiful than Tehran, and the food is better.', modelFa: 'اصفهان را بیشتر دوست دارم. از تهران ساکت‌تر و قشنگ‌تر است و غذایش بهتر است.', skill: 'speaking' },
    { t: 'write', prompt: 'دو چیز را با هم مقایسه کن (مثلاً دو شهر، دو گوشی یا دو رستوران). دست‌کم سه مقایسه با than بنویس.', minWords: 18, keywords: ['than', 'more', 'cheaper'], model: 'My old bike is slower than my new bike. The new one is faster and lighter, but it is more expensive. My old bike is more comfortable than the new one, so I sometimes ride it to work.', modelFa: 'دوچرخه‌ی قدیمی‌ام از دوچرخه‌ی نویم کندتر است. نو سریع‌تر و سبک‌تر است، ولی گران‌تر است. دوچرخه‌ی قدیمی‌ام از نو راحت‌تر است، برای همین گاهی با آن سر کار می‌روم.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a2-15 ─────────────────────────── */
  { id: 'b1-15', unit: 'b1-u4', steps: [
    { t: 'info', html: '<p>بهترین و بزرگ‌ترین: صفت عالی 🏆</p><table><tr><th>صفت</th><th>عالی</th></tr><tr><td>tall</td><td>the tallest</td></tr><tr><td>big</td><td>the biggest</td></tr><tr><td>easy</td><td>the easiest</td></tr><tr><td>popular</td><td>the most popular</td></tr></table><p><span class="say" data-say="It is the most beautiful city in Iran.">It is the most beautiful city in Iran.</span></p><p>بی‌قاعده: good → the best · bad → the worst · far → the furthest</p><div class="tip">بعد از صفت عالی همیشه <b>the</b> می‌آید و معمولاً <b>in</b> (برای مکان) یا <b>of</b> (برای گروه) استفاده می‌شود: the best student in the class.</div>' },
    { t: 'vocab', title: 'صفت‌های عالی', items: [
      { w: 'popular', fa: 'محبوب', pr: 'POP-yuh-ler', prFa: 'پاپیولِر', ipa: 'ˈpɒpjələr', emoji: '❤️' },
      { w: 'dangerous', fa: 'خطرناک', pr: 'DAYN-jer-us', prFa: 'دِینجِرِس', ipa: 'ˈdeɪndʒərəs', emoji: '⚠️' },
      { w: 'delicious', fa: 'خوشمزه', pr: 'di-LISH-us', prFa: 'دیلیشِس', ipa: 'dɪˈlɪʃəs', emoji: '😋' },
      { w: 'modern', fa: 'مدرن', pr: 'MOD-ern', prFa: 'مادرن', ipa: 'ˈmɒdərn', emoji: '🏢' },
      { w: 'ancient', fa: 'باستانی', pr: 'AYN-shent', prFa: 'اِینشِنت', ipa: 'ˈeɪnʃənt', emoji: '🏺' },
      { w: 'noisy', fa: 'پرصدا', pr: 'NOY-zee', prFa: 'نویزی', ipa: 'ˈnɔɪzi', emoji: '📢' },
      { w: 'peaceful', fa: 'آرام', pr: 'PEES-fl', prFa: 'پیسبل', ipa: 'ˈpiːsfl', emoji: '🕊️' }
    ] },
    { t: 'listen', say: 'It is the most beautiful city in Iran.', q: 'کدوم جمله رو شنیدی؟', opts: ['It is a beautiful city in Iran.', 'It is the most beautiful city in Iran.', 'It is more beautiful than Iran.'], a: 1, skill: 'listening' },
    { t: 'listen', say: 'This is the best restaurant in town.', q: 'کدوم جمله رو شنیدی؟', opts: ['This is the best restaurant in town.', 'This is a better restaurant in town.', 'This is the biggest restaurant in town.'], a: 0, skill: 'listening' },
    { t: 'listenpair', pair: ['most', 'must'], a: 0, say: 'most', q: 'کدوم رو شنیدی؟', skill: 'listening' },
    { t: 'choice', show: 'This is ___ building in the city.', q: 'جای خالی چی می‌شه؟', opts: ['tall', 'taller', 'the tallest', 'tallest'], a: 2, why: 'صفت عالی همیشه با the می‌آید: the tallest building.', skill: 'reading' },
    { t: 'choice', show: 'It is ___ film I have ever seen.', q: 'کدوم شکل درست است؟', opts: ['the worst', 'worse', 'bad', 'the worse'], a: 0, why: 'bad → the worst (صفت عالی بی‌قاعده).', skill: 'reading' },
    { t: 'fill', text: 'She is the ___ (good) student in our class.', a: 'best', why: 'good → the best.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «این خوشمزه‌ترین غذای شهر است.»', a: 'This is the most delicious food in the city.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['It', 'is', 'the', 'most', 'popular', 'cafe', 'in', 'town'], a: 'It is the most popular cafe in town', fa: 'این محبوب‌ترین کافه‌ی شهر است.', skill: 'writing' },
    { t: 'match', pairs: [['the biggest', 'بزرگ‌ترین'], ['the best', 'بهترین'], ['the most expensive', 'گران‌ترین'], ['the worst', 'بدترین']], q: 'معنی هر عبارت را پیدا کن.', skill: 'reading' },
    { t: 'read', title: 'The Best Day of the Trip', text: 'Our trip to Shiraz was wonderful. The first day was good, but the third day was the best. We visited Persepolis, the most famous ancient place in the country. It was the hottest day of the week, so we drank a lot of water. In the evening we ate at a small restaurant. It was the most delicious food of our trip.', fa: 'سفر ما به شیراز عالی بود. روز اول خوب بود، ولی روز سوم بهترین بود. از تخت جمشید، مشهورترین جای باستانی کشور، دیدن کردیم. گرم‌ترین روز هفته بود، برای همین آب زیادی نوشیدیم. عصر در رستوران کوچکی غذا خوردیم. خوشمزه‌ترین غذای سفرمان بود.', questions: [
      { q: 'Which day was the best?', opts: ['The first day', 'The third day', 'The last day'], a: 1 },
      { q: 'What is Persepolis?', opts: ['The most famous ancient place', 'The biggest restaurant', 'The most modern hotel'], a: 0 },
      { q: 'Why did they drink a lot of water?', opts: ['The food was salty', 'It was the hottest day', 'They walked a lot'], a: 1 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'The best in town', lines: [
      { who: 'Ali', en: 'What is the best restaurant in this city?', fa: 'بهترین رستوران این شهر کجاست؟' },
      { who: 'Sara', en: 'I think Shabestan is the best. It has the most delicious kebab.', fa: 'فکر می‌کنم شبستان بهترین است. خوشمزه‌ترین کباب را دارد.' },
      { who: 'Ali', en: 'Is it expensive?', fa: 'گران است؟' },
      { who: 'Sara', en: 'It is the most expensive restaurant in town, but it is worth it.', fa: 'گران‌ترین رستوران شهر است، ولی ارزشش را دارد.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'What is the best place in your city?', qFa: 'بهترین جای شهرت کجاست؟', model: 'I think the bazaar is the best place. It is the oldest part of the city and it is the most interesting place for visitors.', modelFa: 'فکر می‌کنم بازار بهترین جاست. قدیمی‌ترین بخش شهر است و برای بازدیدکننده‌ها جالب‌ترین جاست.', skill: 'speaking' },
    { t: 'write', prompt: 'درباره‌ی بهترین جای شهرت سه جمله بنویس و از صفت عالی استفاده کن (the best / the most ...).', minWords: 18, keywords: ['the best', 'the most', 'in'], model: 'The park near my house is the best place in my city. It is the biggest park and it has the most beautiful trees. In summer it is the most crowded place, but I love it.', modelFa: 'پارک نزدیک خانه‌ام بهترین جای شهرم است. بزرگ‌ترین پارک است و قشنگ‌ترین درخت‌ها را دارد. تابستان شلوغ‌ترین جاست، ولی دوستش دارم.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a2-16 ─────────────────────────── */
  { id: 'b1-16', unit: 'b1-u4', steps: [
    { t: 'info', html: '<p>برابری با <b>as … as</b> 🤝</p><p>as + صفت + as = «به اندازه‌ی …»</p><p><span class="say" data-say="My brother is as tall as my father.">My brother is as tall as my father.</span></p><table><tr><th>ساختار</th><th>معنی</th><th>مثال</th></tr><tr><td>as … as</td><td>به اندازه‌ی</td><td>This room is as big as that one.</td></tr><tr><td>not as … as</td><td>به اندازه‌ی … نیست</td><td>I am not as fast as you.</td></tr><tr><td>twice as … as</td><td>دو برابر</td><td>It is twice as expensive as mine.</td></tr></table><div class="tip">در این ساختار صفت <b>بدون -er</b> می‌آید: as <b>tall</b> as (نه as taller as). برای شباهت کامل می‌گویی: the same as.</div>' },
    { t: 'vocab', title: 'کلمه‌های مقایسه', items: [
      { w: 'same', fa: 'یکسان', pr: 'saym', prFa: 'سِیم', ipa: 'seɪm', emoji: '🟰' },
      { w: 'different', fa: 'متفاوت', pr: 'DIF-rent', prFa: 'دیفرِنت', ipa: 'ˈdɪfrənt', emoji: '🔀' },
      { w: 'similar', fa: 'شبیه', pr: 'SIM-i-ler', prFa: 'سیمیلِر', ipa: 'ˈsɪmələr', emoji: '👯' },
      { w: 'twice', fa: 'دو برابر', pr: 'twais', prFa: 'توایس', ipa: 'twaɪs', emoji: '✖️' },
      { w: 'half', fa: 'نصف', pr: 'haf', prFa: 'هف', ipa: 'hæf', emoji: '➗' },
      { w: 'exactly', fa: 'دقیقاً', pr: 'ig-ZAKT-lee', prFa: 'ایگزَکتی', ipa: 'ɪɡˈzæktli', emoji: '🎯' },
      { w: 'average', fa: 'متوسط', pr: 'AV-rij', prFa: 'اَوِریج', ipa: 'ˈævərɪdʒ', emoji: '📊' }
    ] },
    { t: 'listen', say: 'My brother is as tall as my father.', q: 'کدوم جمله رو شنیدی؟', opts: ['My brother is as tall as my father.', 'My brother is taller than my father.', 'My father is as tall as my brother.'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'This room isn’t as big as that one.', q: 'کدوم جمله رو شنیدی؟', opts: ['This room is as big as that one.', 'This room isn’t as big as that one.', 'This room isn’t bigger than that one.'], a: 1, skill: 'listening' },
    { t: 'listenpair', pair: ['as', 'has'], a: 0, say: 'as', q: 'کدوم رو شنیدی؟', skill: 'listening' },
    { t: 'choice', show: 'She is as ___ as her sister.', q: 'جای خالی چی می‌شه؟', opts: ['tall', 'taller', 'tallest', 'more tall'], a: 0, why: 'بین as … as صفت ساده می‌آید: as tall as.', skill: 'reading' },
    { t: 'choice', show: 'The blue car isn’t as fast ___ the red one.', q: 'کدوم کلمه درست است؟', opts: ['than', 'as', 'that', 'like'], a: 1, why: 'ساختار منفی برابری: not as fast as.', skill: 'reading' },
    { t: 'fill', text: 'This bag is not as ___ (heavy) as that box.', a: 'heavy', why: 'بین as … as صفت بدون تغییر می‌آید.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «او به اندازه‌ی من سریع می‌دود.»', a: 'He runs as fast as me.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['My', 'phone', 'is', 'as', 'good', 'as', 'yours'], a: 'My phone is as good as yours', fa: 'گوشی من به خوبی گوشی توست.', skill: 'writing' },
    { t: 'match', pairs: [['as big as', 'به بزرگیِ'], ['not as fast as', 'به سرعتِ … نیست'], ['twice as long as', 'دو برابر طولانی‌تر از'], ['the same as', 'همان … است']], q: 'معنی هر ساختار را پیدا کن.', skill: 'reading' },
    { t: 'read', title: 'Two Brothers', text: 'Omid and Reza are brothers. Omid is eighteen and Reza is sixteen. Reza is almost as tall as Omid, but he is not as strong as his brother. Omid is a good football player; he runs twice as fast as Reza. Their father says they are the same as each other in one way: both of them love pizza!', fa: 'امید و رضا دو برادر هستند. امید هجده ساله است و رضا شانزده ساله. رضا تقریباً به قد امید است، ولی به قدرت او نیست. امید بازیکن خوب فوتبال است؛ دو برابر رضا سریع می‌دود. پدرشان می‌گوید در یک چیز با هم یکسان‌اند: هر دو عاشق پیتزا هستند!', questions: [
      { q: 'Is Reza as tall as Omid?', opts: ['Almost', 'No, he is much shorter', 'Yes, exactly the same'], a: 0 },
      { q: 'Who runs faster?', opts: ['Reza', 'Omid', 'They run at the same speed'], a: 1 },
      { q: 'What do both brothers love?', opts: ['Football', 'Pizza', 'Running'], a: 1 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Are they the same?', lines: [
      { who: 'Sara', en: 'Is your new flat as big as the old one?', fa: 'آپارتمان جدیدت به بزرگی قبلی است؟' },
      { who: 'Ali', en: 'No, it isn’t. It is smaller, but it is as comfortable as the old one.', fa: 'نه، نیست. کوچک‌تر است، ولی به راحتی قبلی است.' },
      { who: 'Sara', en: 'Is the rent the same as before?', fa: 'اجاره‌اش مثل قبل است؟' },
      { who: 'Ali', en: 'Not exactly. It is twice as expensive as my old flat!', fa: 'دقیقاً نه. دو برابر آپارتمان قبلی‌ام است!' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'Is your city as big as Tehran?', qFa: 'شهرت به بزرگی تهران است؟', model: 'No, it isn’t. My city isn’t as big as Tehran, but it is as interesting as the capital.', modelFa: 'نه، نیست. شهر من به بزرگی تهران نیست، ولی به اندازه‌ی پایتخت جالب است.', skill: 'speaking' },
    { t: 'write', prompt: 'خودت را با یک عضو خانواده یا دوستت مقایسه کن و از as … as و not as … as استفاده کن (دست‌کم سه جمله).', minWords: 18, keywords: ['as', 'not as', 'same'], model: 'I am not as tall as my brother, but I am as fast as him. We have the same eyes. My hair is different, but my voice is the same as his.', modelFa: 'من به قد برادرم نیستم، ولی به سرعت او هستم. چشم‌هایمان یکسان است. موهایم متفاوت است، ولی صدایم مثل اوست.', skill: 'writing' }
  ] }
  ]);
})();

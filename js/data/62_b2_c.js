/* LingoLab — B1: past, narrative & future (b1-04 … b1-09) */
(function () {
  'use strict';
  const D = window.LL.Data;
  D.addLessons([

  /* ─────────────────────────── b1-04 ─────────────────────────── */
  { id: 'b2-04', unit: 'b2-u2', steps: [
    { t: 'info', html: '<p>گذشته‌ی کامل: کاری که <b>قبل از</b> گذشته‌ی دیگر تمام شده بود ⏮️</p><p>had + قسمت سوم فعل (V3)</p><table><tr><th>جمله</th><th>ترتیب</th></tr><tr><td>When I arrived, the film <b>had started</b>.</td><td>اول فیلم شروع شد، بعد من رسیدم.</td></tr><tr><td>She <b>hadn’t finished</b> when I called.</td><td>قبل از تماس من تمام نکرده بود.</td></tr></table><p><span class="say" data-say="When we got to the station, the train had left.">When we got to the station, the train had left.</span></p><div class="tip">گذشته‌ی کامل برای «گذشته در گذشته» است. اگر ترتیب روشن باشد، می‌توانی به‌جای آن گذشته‌ی ساده هم به کار ببری.</div>' },
    { t: 'vocab', title: 'روایت و ترتیب', items: [
      { w: 'already', fa: 'قبلاً', pr: 'awl-RED-ee', prFa: 'اول‌رِدی', ipa: 'ɔːlˈredi', emoji: '✅' },
      { w: 'arrive', fa: 'رسیدن', pr: 'uh-RAIV', prFa: 'اَرایو', ipa: 'əˈraɪv', emoji: '🛬' },
      { w: 'leave', fa: 'ترک کردن', pr: 'leev', prFa: 'لیو', ipa: 'liːv', emoji: '🚪' },
      { w: 'realise', fa: 'متوجه شدن', pr: 'REE-uh-laiz', prFa: 'ریالایز', ipa: 'ˈriːəlaɪz', emoji: '💡' },
      { w: 'forget', fa: 'فراموش کردن', pr: 'fer-GET', prFa: 'فِرگت', ipa: 'fəˈɡet', emoji: '🤦' },
      { w: 'lucky', fa: 'خوش‌شانس', pr: 'LUK-ee', prFa: 'لاکی', ipa: 'ˈlʌki', emoji: '🍀' }
    ] },
    { t: 'listen', say: 'When we got to the station, the train had left.', q: 'ترتیب اتفاقات چه بود؟', opts: ['اول قطار رفت، بعد رسیدند', 'اول رسیدند، بعد قطار رفت', 'هم‌زمان بودند'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'When I arrived, everyone ___ home.', q: 'کدوم درست است؟', opts: ['had gone', 'has gone', 'goes'], a: 0, why: 'قبل از رسیدن من رفته بودند → گذشته‌ی کامل had gone.', skill: 'reading' },
    { t: 'fill', text: 'She ___ (finish) the report before the meeting started.', a: 'had finished', why: 'گذشته‌ی کامل: had + finished.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «وقتی رسیدم، او غذا را پخته بود.»', a: 'When I arrived, she had cooked the food.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['I', 'had', 'never', 'seen', 'such', 'a', 'film'], a: 'I had never seen such a film', fa: 'هرگز چنین فیلمی ندیده بودم.', skill: 'writing' },
    { t: 'match', pairs: [['had left', 'رفته بود'], ['hadn’t finished', 'تمام نکرده بود'], ['realise', 'متوجه شدن'], ['already', 'قبلاً'], ['lucky', 'خوش‌شانس']], q: 'عبارت و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'The Missed Flight', text: 'Sara had a difficult morning. She had set her alarm for six, but it hadn’t worked. When she woke up, it was already eight. She had not packed her bag the night before. She ran to the airport, but when she arrived, the plane had left. Luckily, the airline gave her a ticket for the next flight.', fa: 'سارا صبح سختی داشت. ساعت شش برایش زنگ گذاشته بود، ولی زنگ کار نکرده بود. وقتی بیدار شد، ساعت هشت بود. شب قبل چمدانش را نبسته بود. به فرودگاه دوید، ولی وقتی رسید، هواپیما رفته بود. خوشبختانه شرکت هواپیمایی بلیتی برای پرواز بعدی به او داد.', questions: [
      { q: 'What time did Sara wake up?', opts: ['At eight', 'At six', 'At ten'], a: 0 },
      { q: 'What had happened when she arrived?', opts: ['The plane had left', 'The plane was late', 'The airport was closed'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Why were you late?', lines: [
      { who: 'Boss', en: 'Why were you late this morning?', fa: 'چرا امروز صبح دیر آمدی؟' },
      { who: 'Ali', en: 'My car had broken down, so I took a taxi.', fa: 'ماشینم خراب شده بود، برای همین تاکسی گرفتم.' },
      { who: 'Boss', en: 'Had you called the office?', fa: 'به دفتر زنگ زده بودی؟' },
      { who: 'Ali', en: 'Yes, but the line had been busy.', fa: 'بله، ولی خط اشغال بود.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'Tell me about a time you arrived too late for something.', qFa: 'از زمانی بگو که برای چیزی خیلی دیر رسیدی.', model: 'Last year I went to a concert. When I got there, the band had already started. I had bought the ticket weeks before, but my bus was late.', modelFa: 'سال پیش به کنسرت رفتم. وقتی رسیدم، گروه قبلاً شروع کرده بود. بلیت را هفته‌ها قبل خریده بودم، ولی اتوبوسم دیر کرد.', skill: 'speaking' },
    { t: 'write', prompt: 'یک اتفاق را با گذشته‌ی کامل و گذشته‌ی ساده بنویس (اول چه شده بود، بعد چه شد).', minWords: 20, keywords: ['had', 'when'], model: 'When I got home, I realised I had lost my key. My mother had gone to the shop, so nobody was home. I waited outside for an hour until she came back.', modelFa: 'وقتی به خانه رسیدم، متوجه شدم کلیدم را گم کرده بودم. مادرم به مغازه رفته بود، برای همین خانه کسی نبود. یک ساعت بیرون منتظر ماندم تا برگشت.', skill: 'writing' }
  ] },

  /* ─────────────────────────── b1-05 ─────────────────────────── */
  { id: 'b2-05', unit: 'b2-u2', steps: [
    { t: 'info', html: '<p>زمان‌های روایتی: سه ابزار داستان‌گویی 🎬</p><table><tr><th>زمان</th><th>کار</th><th>مثال</th></tr><tr><td>گذشته‌ی استمراری</td><td>پس‌زمینه</td><td>I <b>was walking</b> home.</td></tr><tr><td>گذشته‌ی ساده</td><td>اتفاق اصلی</td><td>I <b>saw</b> an old friend.</td></tr><tr><td>گذشته‌ی کامل</td><td>قبل‌تر از همه</td><td>He <b>had changed</b> a lot.</td></tr></table><p><span class="say" data-say="I was walking home when I saw a man who had lost his dog.">I was walking home when I saw a man who had lost his dog.</span></p><div class="tip">داستان را با like، then، suddenly، after that و finally به هم وصل کن.</div>' },
    { t: 'vocab', title: 'داستان‌گویی', items: [
      { w: 'suddenly', fa: 'ناگهان', pr: 'SUD-ən-lee', prFa: 'سادنلی', ipa: 'ˈsʌdənli', emoji: '⚡' },
      { w: 'meanwhile', fa: 'در این میان', pr: 'MEEN-wile', prFa: 'مین‌وایل', ipa: 'ˈmiːnwaɪl', emoji: '🔄' },
      { w: 'finally', fa: 'در نهایت', pr: 'FAI-nə-lee', prFa: 'فاینلی', ipa: 'ˈfaɪnəli', emoji: '🏁' },
      { w: 'notice', fa: 'متوجه شدن', pr: 'NOH-tis', prFa: 'نوتیس', ipa: 'ˈnəʊtɪs', emoji: '👁️' },
      { w: 'chase', fa: 'دنبال کردن', pr: 'chays', prFa: 'چِیس', ipa: 'tʃeɪs', emoji: '🏃' },
      { w: 'escape', fa: 'فرار کردن', pr: 'is-KAYP', prFa: 'اسکِیپ', ipa: 'ɪˈskeɪp', emoji: '💨' }
    ] },
    { t: 'listen', say: 'I was walking home when I saw a man who had lost his dog.', q: 'مرد چه مشکلی داشت؟', opts: ['سگش را گم کرده بود', 'کلیدش را گم کرده بود', 'راه را گم کرده بود'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'She ___ dinner when the lights went out.', q: 'کدوم درست است؟', opts: ['was cooking', 'cooked', 'had cooked'], a: 0, why: 'کار در جریان پس‌زمینه با گذشته‌ی استمراری می‌آید.', skill: 'reading' },
    { t: 'fill', text: 'When I got to the party, most guests ___ (go) home.', a: 'had gone', why: 'قبل از رسیدن من رفته بودند: had gone.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «داشتم مطالعه می‌کردم که تلفن زنگ زد.»', a: 'I was studying when the phone rang.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['Suddenly', 'the', 'dog', 'ran', 'across', 'the', 'road'], a: 'Suddenly the dog ran across the road', fa: 'ناگهان سگ از خیابان رد شد.', skill: 'writing' },
    { t: 'match', pairs: [['suddenly', 'ناگهان'], ['meanwhile', 'در این میان'], ['finally', 'در نهایت'], ['notice', 'متوجه شدن'], ['escape', 'فرار کردن']], q: 'کلمه و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'The Lost Dog', text: 'I was walking home from work when I noticed a small dog running alone. It was raining and the dog looked scared. I called it, but it ran away. I followed it to a park. Meanwhile, a man was shouting its name. The dog had escaped from his garden. Finally, the dog heard him and ran back. The man thanked me and gave me a warm smile.', fa: 'از سر کار به خانه می‌رفتم که متوجه شدم سگ کوچکی تنها می‌دود. باران می‌بارید و سگ ترسیده به نظر می‌رسید. صدایش کردم، ولی فرار کرد. تا پارک دنبالش رفتم. در این میان مردی اسمش را فریاد می‌زد. سگ از باغ او فرار کرده بود. در نهایت سگ صدایش را شنید و برگشت. مرد از من تشکر کرد و لبخند گرمی زد.', questions: [
      { q: 'Where was the dog from?', opts: ['A man’s garden', 'A shop', 'The park'], a: 0 },
      { q: 'How did the story end?', opts: ['The dog went back to its owner', 'The dog ran away', 'The writer took the dog home'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'What happened?', lines: [
      { who: 'Nina', en: 'You look tired. What happened?', fa: 'خسته به نظر می‌رسی. چی شد؟' },
      { who: 'Reza', en: 'I was running for the bus when I fell.', fa: 'داشتم برای اتوبوس می‌دویدم که افتادم.' },
      { who: 'Nina', en: 'Did you hurt yourself?', fa: 'به خودت آسیب زدی؟' },
      { who: 'Reza', en: 'A little, but a kind woman helped me and I caught the next bus.', fa: 'کمی، ولی زن مهربانی کمکم کرد و اتوبوس بعدی را گرفتم.' }
    ], role: 0, skill: 'speaking' },
    { t: 'speakq', q: 'Tell a short story about a surprising day.', qFa: 'داستان کوتاهی از یک روز غافلگیرکننده تعریف کن.', model: 'I was going to work when I saw smoke near my office. Everyone was standing outside. A small fire had started in the kitchen. The firefighters came quickly and nobody was hurt.', modelFa: 'داشتم به سر کار می‌رفتم که نزدیک دفترم دود دیدم. همه بیرون ایستاده بودند. آتش کوچکی در آشپزخانه شروع شده بود. آتش‌نشان‌ها سریع آمدند و به کسی آسیب نرسید.', skill: 'speaking' },
    { t: 'write', prompt: 'یک داستان کوتاه با پس‌زمینه‌ی استمراری، اتفاق ساده و یک گذشته‌ی کامل بنویس.', minWords: 25, keywords: ['was', 'when', 'had'], model: 'I was waiting for my friend in a café when I saw an old teacher. I hadn’t seen her for ten years. We talked for an hour and she told me she had moved to another city.', modelFa: 'در کافه منتظر دوستم بودم که معلم قدیمی‌ام را دیدم. ده سال بود او را ندیده بودم. یک ساعت صحبت کردیم و گفت به شهر دیگری نقل مکان کرده است.', skill: 'writing' }
  ] },

  /* ─────────────────────────── b1-06 ─────────────────────────── */
  { id: 'b2-06', unit: 'b2-u2', steps: [
    { t: 'info', html: '<p><b>used to</b> و <b>be used to</b> — شبیه، ولی کاملاً متفاوت ⚠️</p><table><tr><th>ساختار</th><th>معنی</th><th>مثال</th></tr><tr><td>used to + فعل</td><td>در گذشته عادت داشتم</td><td>I <b>used to</b> play tennis.</td></tr><tr><td>be used to + ing</td><td>عادت کرده‌ام</td><td>I <b>am used to</b> getting up early.</td></tr></table><p><span class="say" data-say="I used to live in a small town, but now I am used to city life.">I used to live in a small town, but now I am used to city life.</span></p><div class="tip">used to فقط برای گذشته است. برای عادت فعلی از معمولاً حال ساده استفاده کن.</div>' },
    { t: 'vocab', title: 'عادت‌ها', items: [
      { w: 'used to', fa: 'در گذشته عادت داشتن', pr: 'yoost too', prFa: 'یوست تو', ipa: 'juːst tuː', emoji: '🔙' },
      { w: 'be used to', fa: 'به چیزی عادت داشتن', pr: 'bee yoost too', prFa: 'بی یوست تو', ipa: 'biː juːst tuː', emoji: '🔁' },
      { w: 'habit', fa: 'عادت', pr: 'HAB-it', prFa: 'هبیت', ipa: 'ˈhæbɪt', emoji: '🔄' },
      { w: 'village', fa: 'روستا', pr: 'VIL-ij', prFa: 'ویلیج', ipa: 'ˈvɪlɪdʒ', emoji: '🏘️' },
      { w: 'traffic', fa: 'ترافیک', pr: 'TRAF-ik', prFa: 'ترافیک', ipa: 'ˈtræfɪk', emoji: '🚦' },
      { w: 'noisy', fa: 'پر سر و صدا', pr: 'NOI-zee', prFa: 'نویزی', ipa: 'ˈnɔɪzi', emoji: '🔊' }
    ] },
    { t: 'listen', say: 'I used to live in a small town.', q: 'الان کجا زندگی می‌کند؟', opts: ['معلوم نیست، ولی قبلاً شهر کوچک بود', 'همیشه شهر کوچک بوده', 'قبلاً شهر بزرگ بوده'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'She ___ have long hair when she was young.', q: 'کدوم درست است؟', opts: ['used to', 'is used to', 'uses to'], a: 0, why: 'عادت گذشته: used to + فعل ساده.', skill: 'reading' },
    { t: 'fill', text: 'I am used to ___ (work) at night.', a: 'working', why: 'be used to + ing: به کار کردن در شب عادت دارم.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «قبلاً سیگار می‌کشید، ولی حالا نمی‌کشد.»', a: 'He used to smoke, but now he doesn’t.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['They', 'are', 'used', 'to', 'cold', 'weather'], a: 'They are used to cold weather', fa: 'آن‌ها به هوای سرد عادت دارند.', skill: 'writing' },
    { t: 'match', pairs: [['used to', 'قبلاً عادت داشت'], ['be used to', 'عادت کرده است'], ['habit', 'عادت'], ['traffic', 'ترافیک'], ['noisy', 'پر سر و صدا']], q: 'عبارت و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'From Village to City', text: 'My grandmother used to live in a small village. She used to walk two kilometres to the market every day. Five years ago she moved to Tehran. At first the traffic was terrible and the streets were noisy. Now she is used to the city. She is used to taking the bus and she has made many friends.', fa: 'مادربزرگم قبلاً در روستای کوچکی زندگی می‌کرد. هر روز دو کیلومتر تا بازار پیاده می‌رفت. پنج سال پیش به تهران رفت. اولش ترافیک وحشتناک بود و خیابان‌ها پر سر و صدا. حالا به شهر عادت کرده است. به اتوبوس گرفتن عادت دارد و دوستان زیادی پیدا کرده است.', questions: [
      { q: 'Where did the grandmother use to live?', opts: ['In a small village', 'In Tehran', 'In a big city'], a: 0 },
      { q: 'Is she used to the city now?', opts: ['Yes, she is', 'No, she isn’t', 'We don’t know'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'A new job', lines: [
      { who: 'Ali', en: 'How is your new job?', fa: 'شغل جدیدت چطور است؟' },
      { who: 'Sara', en: 'It’s good, but I’m not used to starting at seven.', fa: 'خوب است، ولی به شروع ساعت هفت عادت ندارم.' },
      { who: 'Ali', en: 'Did you use to start later?', fa: 'قبلاً دیرتر شروع می‌کردی؟' },
      { who: 'Sara', en: 'Yes, I used to start at ten. I’ll get used to it soon.', fa: 'بله، قبلاً ساعت ده شروع می‌کردم. به‌زودی عادت می‌کنم.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'What did you use to do when you were a child?', qFa: 'وقتی بچه بودی چه عادت‌هایی داشتی؟', model: 'I used to play outside every afternoon. I used to walk to school with my friends. I didn’t use to like vegetables, but now I do.', modelFa: 'هر بعدازظهر بیرون بازی می‌کردم. با دوستانم پیاده به مدرسه می‌رفتم. قبلاً سبزیجات دوست نداشتم، ولی حالا دوست دارم.', skill: 'speaking' },
    { t: 'write', prompt: 'دو عادت گذشته با used to و یک چیزی که حالا به آن عادت کرده‌ای با be used to بنویس.', minWords: 18, keywords: ['used to', 'am used to'], model: 'I used to play football every Friday. I used to read comics at night. Now I am used to studying with my phone off.', modelFa: 'هر جمعه فوتبال بازی می‌کردم. شب‌ها کمیک می‌خواندم. حالا به درس خواندن با گوشی خاموش عادت کرده‌ام.', skill: 'writing' }
  ] },

  /* ─────────────────────────── b1-07 ─────────────────────────── */
  { id: 'b2-07', unit: 'b2-u3', steps: [
    { t: 'info', html: '<p>آینده‌ی استمراری: کاری که در آینده <b>در جریان</b> خواهد بود ⏳</p><p>will be + فعل + ing</p><table><tr><th>جمله</th><th>معنی</th></tr><tr><td>At eight I <b>will be working</b>.</td><td>ساعت هشت مشغول کار خواهم بود.</td></tr><tr><td><b>Will you be using</b> the car tonight?</td><td>امشب از ماشین استفاده می‌کنی؟</td></tr></table><p><span class="say" data-say="This time tomorrow I will be flying to Tehran.">This time tomorrow I will be flying to Tehran.</span></p><div class="tip">برای کار در جریان در یک لحظه‌ی مشخص در آینده از will be + ing استفاده کن.</div>' },
    { t: 'vocab', title: 'آینده‌ی در جریان', items: [
      { w: 'will be', fa: 'خواهد بود', pr: 'wil bee', prFa: 'ویل بی', ipa: 'wɪl biː', emoji: '⏳' },
      { w: 'flying', fa: 'در حال پرواز', pr: 'FLAI-ing', prFa: 'فلایینگ', ipa: 'ˈflaɪɪŋ', emoji: '✈️' },
      { w: 'this time', fa: 'این موقع', pr: 'this time', prFa: 'دیس تایم', ipa: 'ðɪs taɪm', emoji: '🕐' },
      { w: 'tomorrow', fa: 'فردا', pr: 'tuh-MOR-oh', prFa: 'تومارو', ipa: 'təˈmɒrəʊ', emoji: '🌅' },
      { w: 'meeting', fa: 'جلسه', pr: 'MEE-ting', prFa: 'میتینگ', ipa: 'ˈmiːtɪŋ', emoji: '👥' },
      { w: 'busy', fa: 'مشغول', pr: 'BIZ-ee', prFa: 'بیزی', ipa: 'ˈbɪzi', emoji: '📋' }
    ] },
    { t: 'listen', say: 'This time tomorrow I will be flying to Tehran.', q: 'فردا این موقع چه می‌کند؟', opts: ['در حال پرواز است', 'در جلسه است', 'خواب است'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'At nine tonight I ___ studying.', q: 'کدوم درست است؟', opts: ['will be', 'will', 'am'], a: 0, why: 'کار در جریان در آینده: will be + ing.', skill: 'reading' },
    { t: 'fill', text: 'Don’t call at eight. I ___ (have) dinner then.', a: 'will be having', why: 'ساعت هشت در حال شام خوردن خواهم بود.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «فردا ساعت پنج در حال کار خواهم بود.»', a: 'I will be working at five tomorrow.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['Will', 'you', 'be', 'using', 'the', 'car', 'tonight'], a: 'Will you be using the car tonight', fa: 'امشب از ماشین استفاده می‌کنی؟', skill: 'writing' },
    { t: 'match', pairs: [['will be working', 'در حال کار خواهد بود'], ['will be flying', 'در حال پرواز خواهد بود'], ['this time tomorrow', 'فردا این موقع'], ['busy', 'مشغول'], ['meeting', 'جلسه']], q: 'عبارت و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'A Day in the Future', text: 'Next Friday Sara will be very busy. At nine she will be meeting a client. At noon she will be having lunch with her team. At three she will be giving a presentation. At six she will be driving to the airport. This time next week she will be lying on a beach in Turkey.', fa: 'جمعه‌ی آینده سارا خیلی مشغول خواهد بود. ساعت نه با مشتری ملاقات می‌کند. ظهر با تیمش ناهار می‌خورد. ساعت سه ارائه می‌دهد. ساعت شش به فرودگاه می‌راند. هفته‌ی آینده این موقع روی ساحلی در ترکیه دراز کشیده است.', questions: [
      { q: 'What will Sara be doing at nine?', opts: ['Meeting a client', 'Having lunch', 'Driving'], a: 0 },
      { q: 'Where will she be next week?', opts: ['On a beach in Turkey', 'In her office', 'At the airport'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Planning a call', lines: [
      { who: 'Nina', en: 'Can I call you at seven?', fa: 'می‌تونم ساعت هفت زنگ بزنم؟' },
      { who: 'Omid', en: 'Sorry, I’ll be cooking then.', fa: 'ببخشید، آن موقع آشپزی می‌کنم.' },
      { who: 'Nina', en: 'What about nine?', fa: 'ساعت نه چطور؟' },
      { who: 'Omid', en: 'Perfect. I won’t be working after eight.', fa: 'عالی. بعد از هشت کار نمی‌کنم.' }
    ], role: 0, skill: 'speaking' },
    { t: 'speakq', q: 'What will you be doing at this time tomorrow?', qFa: 'فردا این موقع چه کاری در جریان خواهی داشت؟', model: 'At this time tomorrow I will be sitting in my English class. In the evening I will be having dinner with my family.', modelFa: 'فردا این موقع در کلاس انگلیسی‌ام نشسته‌ام. عصر با خانواده‌ام شام می‌خورم.', skill: 'speaking' },
    { t: 'write', prompt: 'سه جمله درباره‌ی کارهایی که فردا در ساعت‌های مختلف در جریان خواهند بود بنویس.', minWords: 18, keywords: ['will be', 'ing'], model: 'At eight I will be travelling to work. At ten I will be answering emails. At seven in the evening I will be playing with my son.', modelFa: 'ساعت هشت در راه محل کار خواهم بود. ساعت ده در حال پاسخ دادن به ایمیل‌ها خواهم بود. ساعت هفت عصر با پسرم بازی می‌کنم.', skill: 'writing' }
  ] },

  /* ─────────────────────────── b1-08 ─────────────────────────── */
  { id: 'b2-08', unit: 'b2-u3', steps: [
    { t: 'info', html: '<p>آینده‌ی کامل: کاری که <b>تا قبل از</b> زمانی در آینده تمام می‌شود ✅</p><p>will have + قسمت سوم فعل (V3)</p><table><tr><th>جمله</th><th>معنی</th></tr><tr><td>By Friday I <b>will have finished</b> the report.</td><td>تا جمعه گزارش را تمام کرده‌ام.</td></tr><tr><td>By 2030 he <b>will have worked</b> here for ten years.</td><td>تا ۲۰۳۰ ده سال اینجا کار کرده است.</td></tr></table><p><span class="say" data-say="By next month we will have moved to a new house.">By next month we will have moved to a new house.</span></p><div class="tip">با by + زمان (by Friday, by 2030) معمولاً آینده‌ی کامل می‌آید.</div>' },
    { t: 'vocab', title: 'آینده‌ی کامل', items: [
      { w: 'will have', fa: 'خواهد داشت (کامل)', pr: 'wil hav', prFa: 'ویل هَو', ipa: 'wɪl hæv', emoji: '✅' },
      { w: 'by', fa: 'تا (زمانی)', pr: 'bai', prFa: 'بای', ipa: 'baɪ', emoji: '📅' },
      { w: 'finish', fa: 'تمام کردن', pr: 'FIN-ish', prFa: 'فینیش', ipa: 'ˈfɪnɪʃ', emoji: '🏁' },
      { w: 'move', fa: 'نقل مکان کردن', pr: 'moov', prFa: 'موو', ipa: 'muːv', emoji: '📦' },
      { w: 'deadline', fa: 'مهلت', pr: 'DED-line', prFa: 'ددلاین', ipa: 'ˈdedlaɪn', emoji: '⏰' },
      { w: 'complete', fa: 'کامل کردن', pr: 'kum-PLEET', prFa: 'کامپلیت', ipa: 'kəmˈpliːt', emoji: '🎯' }
    ] },
    { t: 'listen', say: 'By next month we will have moved to a new house.', q: 'تا ماه آینده چه می‌شود؟', opts: ['به خانه‌ی جدید رفته‌اند', 'خانه خریده‌اند', 'خانه را فروخته‌اند'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'By six I ___ finished the work.', q: 'کدوم درست است؟', opts: ['will have', 'will', 'have'], a: 0, why: 'تا ساعت شش کار تمام شده است: will have + V3.', skill: 'reading' },
    { t: 'fill', text: 'By 2030 she ___ (become) a doctor.', a: 'will have become', why: 'آینده‌ی کامل: will have + become.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «تا فردا این کتاب را تمام کرده‌ام.»', a: 'By tomorrow I will have finished this book.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['They', 'will', 'have', 'arrived', 'by', 'noon'], a: 'They will have arrived by noon', fa: 'تا ظهر رسیده‌اند.', skill: 'writing' },
    { t: 'match', pairs: [['will have finished', 'تمام کرده خواهد بود'], ['by Friday', 'تا جمعه'], ['deadline', 'مهلت'], ['move', 'نقل مکان کردن'], ['complete', 'کامل کردن']], q: 'عبارت و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'Before the Wedding', text: 'Lina is getting married next summer. By April she will have booked the hall. By May she will have sent all the invitations. By June she will have bought her dress. By July she will have finished her exams too. She hopes everything will be ready on time.', fa: 'لینا تابستان آینده ازدواج می‌کند. تا آوریل تالار را رزرو کرده است. تا مه همه‌ی دعوت‌نامه‌ها را فرستاده است. تا ژوئن لباسش را خریده است. تا جولای امتحان‌هایش را هم تمام کرده است. امیدوار است همه‌چیز سر وقت آماده باشد.', questions: [
      { q: 'What will Lina have done by May?', opts: ['Sent the invitations', 'Bought her dress', 'Finished her exams'], a: 0 },
      { q: 'When is the wedding?', opts: ['Next summer', 'Next winter', 'Next month'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Project update', lines: [
      { who: 'Boss', en: 'Will the report be ready by Monday?', fa: 'گزارش تا دوشنبه آماده می‌شود؟' },
      { who: 'Sara', en: 'Yes, I will have completed it by Sunday night.', fa: 'بله، تا یکشنبه شب کاملش کرده‌ام.' },
      { who: 'Boss', en: 'And the numbers?', fa: 'و اعداد؟' },
      { who: 'Sara', en: 'I will have checked everything twice.', fa: 'همه‌چیز را دو بار بررسی کرده‌ام.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'What will you have done by the end of this year?', qFa: 'تا پایان امسال چه کارهایی را انجام داده‌ای؟', model: 'By the end of this year I will have finished this English course. I will have saved some money. I will have visited my grandparents twice.', modelFa: 'تا پایان امسال این دوره‌ی انگلیسی را تمام کرده‌ام. کمی پول پس‌انداز کرده‌ام. دو بار به دیدن پدربزرگ و مادربزرگم رفته‌ام.', skill: 'speaking' },
    { t: 'write', prompt: 'سه هدف بنویس و بگو تا چه زمانی آن‌ها را کامل کرده‌ای (will have + V3).', minWords: 18, keywords: ['will have', 'by'], model: 'By June I will have finished my university course. By September I will have found a new job. By December I will have saved enough money for a trip.', modelFa: 'تا ژوئن دوره‌ی دانشگاهم را تمام کرده‌ام. تا سپتامبر شغل جدیدی پیدا کرده‌ام. تا دسامبر به‌اندازه‌ی کافی برای یک سفر پول پس‌انداز کرده‌ام.', skill: 'writing' }
  ] },

  /* ─────────────────────────── b1-09 ─────────────────────────── */
  { id: 'b2-09', unit: 'b2-u3', steps: [
    { t: 'info', html: '<p>مرور آینده: کدام ساختار، کِی؟ 🗺️</p><table><tr><th>ساختار</th><th>کاربرد</th></tr><tr><td>present simple</td><td>برنامه‌ی ثابت (قطار ساعت ۸ حرکت می‌کند)</td></tr><tr><td>present continuous</td><td>قرار قطعی شخصی</td></tr><tr><td>going to</td><td>قصد و برنامه</td></tr><tr><td>will</td><td>تصمیم لحظه‌ای و پیش‌بینی</td></tr><tr><td>will be + ing</td><td>در جریان بودن در آینده</td></tr></table><p><span class="say" data-say="The train leaves at eight, so I am meeting Ali at seven.">The train leaves at eight, so I am meeting Ali at seven.</span></p><div class="tip">برنامه‌های رسمی و جدول زمانی با حال ساده بیان می‌شوند: The class starts at nine.</div>' },
    { t: 'vocab', title: 'زمان‌بندی و برنامه', items: [
      { w: 'timetable', fa: 'جدول زمانی', pr: 'TAIM-tay-bəl', prFa: 'تایم‌تیبل', ipa: 'ˈtaɪmteɪbl', emoji: '🗓️' },
      { w: 'depart', fa: 'حرکت کردن (قطار/پرواز)', pr: 'di-PART', prFa: 'دیپارت', ipa: 'dɪˈpɑːrt', emoji: '🚆' },
      { w: 'arrange', fa: 'ترتیب دادن', pr: 'uh-RAYNJ', prFa: 'اَرِینج', ipa: 'əˈreɪndʒ', emoji: '📋' },
      { w: 'appointment', fa: 'قرار ملاقات', pr: 'uh-POINT-mənt', prFa: 'اپوینتمِنت', ipa: 'əˈpɔɪntmənt', emoji: '📅' },
      { w: 'on time', fa: 'سر وقت', pr: 'on time', prFa: 'آن تایم', ipa: 'ɒn taɪm', emoji: '⏱️' },
      { w: 'free', fa: 'آزاد، خالی', pr: 'free', prFa: 'فری', ipa: 'friː', emoji: '🆓' }
    ] },
    { t: 'listen', say: 'The train leaves at eight, so I am meeting Ali at seven.', q: 'ساعت هفت چه کاری دارد؟', opts: ['با علی قرار دارد', 'سوار قطار می‌شود', 'به خانه می‌رود'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'The film ___ at eight tonight.', q: 'کدوم درست است؟', opts: ['starts', 'is starting', 'will start'], a: 0, why: 'برنامه‌ی ثابت سینما با حال ساده: starts.', skill: 'reading' },
    { t: 'fill', text: 'I ___ (see) the dentist on Monday at ten.', a: 'am seeing', why: 'قرار قطعی شخصی با حال استمراری.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «قطار ساعت شش حرکت می‌کند.»', a: 'The train leaves at six.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['We', 'are', 'going', 'to', 'move', 'next', 'year'], a: 'We are going to move next year', fa: 'قرار است سال آینده نقل مکان کنیم.', skill: 'writing' },
    { t: 'match', pairs: [['The train leaves at eight', 'برنامه‌ی ثابت'], ['I am meeting Ali', 'قرار قطعی'], ['I am going to study', 'قصد و برنامه'], ['I’ll help you', 'تصمیم لحظه‌ای'], ['I will be working', 'در جریان در آینده']], q: 'جمله و کاربردش را وصل کن', skill: 'reading' },
    { t: 'read', title: 'A Busy Weekend', text: 'This weekend is full of plans. The train to Shiraz leaves at seven on Friday. I am meeting my cousin at the station at six. We are going to stay at his house for two nights. On Saturday we are visiting the old market. The museum opens at nine, so we will leave the house at eight. I think we will be tired but happy.', fa: 'این آخر هفته پر از برنامه است. قطار شیراز جمعه ساعت هفت حرکت می‌کند. ساعت شش در ایستگاه با پسرخاله‌ام قرار دارم. قرار است دو شب در خانه‌اش بمانیم. شنبه از بازار قدیمی بازدید می‌کنیم. موزه ساعت نه باز می‌شود، برای همین ساعت هشت از خانه می‌ریم. فکر می‌کنم خسته ولی خوشحال خواهیم بود.', questions: [
      { q: 'When does the train leave?', opts: ['At seven on Friday', 'At six on Friday', 'At nine on Saturday'], a: 0 },
      { q: 'Why will they leave the house at eight on Saturday?', opts: ['The museum opens at nine', 'The train leaves at nine', 'They are meeting a cousin'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Arranging a meeting', lines: [
      { who: 'Nina', en: 'Are you free on Tuesday?', fa: 'سه‌شنبه آزادی؟' },
      { who: 'Omid', en: 'I’m seeing a client at ten, but I’m free after lunch.', fa: 'ساعت ده با مشتری قرار دارم، ولی بعد از ناهار آزادم.' },
      { who: 'Nina', en: 'Great. I’ll come to your office at two.', fa: 'عالی. ساعت دو به دفترت می‌آیم.' },
      { who: 'Omid', en: 'Perfect. The meeting room is free then.', fa: 'عالی. اتاق جلسه آن موقع خالی است.' }
    ], role: 0, skill: 'speaking' },
    { t: 'speakq', q: 'What are your plans for next weekend?', qFa: 'برنامه‌های آخر هفته‌ی آینده‌ات چیست؟', model: 'On Friday I am meeting my friends. On Saturday the football match starts at five, so I will be at home. On Sunday I am going to visit my parents.', modelFa: 'جمعه دوستانم را می‌بینم. شنبه مسابقه‌ی فوتبال ساعت پنج شروع می‌شود، برای همین خانه خواهم بود. یکشنبه به دیدن والدینم می‌روم.', skill: 'speaking' },
    { t: 'write', prompt: 'برنامه‌ی یک سفر کوتاه را با سه ساختار مختلف آینده بنویس.', minWords: 20, keywords: ['leaves', 'am going to', 'will'], model: 'The bus leaves at six on Friday. I am meeting my friend at the station. We are going to stay in a small hotel. I think we will have a great time.', modelFa: 'اتوبوس جمعه ساعت شش حرکت می‌کند. در ایستگاه با دوستم قرار دارم. قرار است در هتل کوچکی بمانیم. فکر می‌کنم وقت خوبی داشته باشیم.', skill: 'writing' }
  ] }

  ]);
})();

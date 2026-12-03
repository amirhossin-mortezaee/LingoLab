/* LingoLab — A2 lessons: past, future & experience (a2-01 … a2-12) */
(function () {
  'use strict';
  const D = window.LL.Data;
  D.addLessons([

  /* ─────────────────────────── a2-01 ─────────────────────────── */
  { id: 'b1-01', unit: 'b1-u1', steps: [
    { t: 'info', html: '<p>گذشته‌ی بی‌قاعده ۱: فعل‌هایی که با <b>-ed</b> گذشته نمی‌شوند 🧠</p><table><tr><th>حال</th><th>گذشته</th></tr><tr><td>go</td><td>went</td></tr><tr><td>see</td><td>saw</td></tr><tr><td>eat</td><td>ate</td></tr><tr><td>have</td><td>had</td></tr><tr><td>do</td><td>did</td></tr><tr><td>take</td><td>took</td></tr></table><p><span class="say" data-say="We went to the cinema and saw a good film.">We went to the cinema and saw a good film.</span></p><div class="tip">این فعل‌ها را باید حفظ کنی؛ هیچ قاعده‌ای برایشان نیست.</div>' },
    { t: 'vocab', title: 'گذشته‌های بی‌قاعده', items: [
      { w: 'went', fa: 'رفت (گذشته‌ی go)', pr: 'went', prFa: 'وِنت', ipa: 'went', emoji: '🚶' },
      { w: 'saw', fa: 'دید (گذشته‌ی see)', pr: 'saw', prFa: 'سا', ipa: 'sɔː', emoji: '👀' },
      { w: 'ate', fa: 'خورد (گذشته‌ی eat)', pr: 'ayt', prFa: 'اِیت', ipa: 'eɪt', emoji: '🍽️' },
      { w: 'had', fa: 'داشت (گذشته‌ی have)', pr: 'had', prFa: 'هَد', ipa: 'hæd', emoji: '🎁' },
      { w: 'did', fa: 'انجام داد (گذشته‌ی do)', pr: 'did', prFa: 'دید', ipa: 'dɪd', emoji: '✅' },
      { w: 'took', fa: 'برداشت (گذشته‌ی take)', pr: 'took', prFa: 'توک', ipa: 'tʊk', emoji: '🤲' }
    ] },
    { t: 'listen', say: 'We went to the cinema and saw a good film.', q: 'چه کاری کردند؟', opts: ['به سینما رفتند و فیلم دیدند', 'در خانه ماندند', 'به رستوران رفتند'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'I ___ to the park yesterday.', q: 'کدوم درست است؟', opts: ['went', 'goed', 'go'], a: 0, why: 'گذشته‌ی go می‌شود went.', skill: 'reading' },
    { t: 'fill', text: 'She ___ a big breakfast this morning.', a: 'ate', why: 'گذشته‌ی eat می‌شود ate.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «دیروز فیلم دیدم.»', a: 'I saw a film yesterday.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['We', 'had', 'a', 'great', 'time'], a: 'We had a great time', fa: 'وقت خوبی داشتیم.', skill: 'writing' },
    { t: 'match', pairs: [['go', 'went'], ['see', 'saw'], ['eat', 'ate'], ['have', 'had'], ['take', 'took']], q: 'حال و گذشته را وصل کن', skill: 'reading' },
    { t: 'read', title: 'A Day in the City', text: 'Last Saturday I went to the city with my friends. We saw a new film at the cinema. Then we ate lunch in a small restaurant. I took some photos and we had a lot of fun. We went home in the evening.', fa: 'شنبه‌ی پیش با دوستانم به شهر رفتم. در سینما فیلم جدیدی دیدیم. بعد در رستوران کوچکی ناهار خوردیم. چند عکس گرفتم و خیلی خوش گذشت. عصر به خانه رفتیم.', questions: [
      { q: 'What did they see?', opts: ['A new film', 'A football match', 'A museum'], a: 0 },
      { q: 'Where did they eat?', opts: ['In a small restaurant', 'At home', 'At the cinema'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'After the trip', lines: [
      { who: 'Nina', en: 'What did you do last weekend?', fa: 'آخر هفته چیکار کردی؟' },
      { who: 'Reza', en: 'I went to the mountains with my family.', fa: 'با خانواده‌ام به کوه رفتم.' },
      { who: 'Nina', en: 'Did you take any photos?', fa: 'عکس گرفتی؟' },
      { who: 'Reza', en: 'Yes, I did. We had a great time.', fa: 'بله. خیلی خوش گذشت.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'What did you do last weekend?', qFa: 'آخر هفته چیکار کردی؟', model: 'I went to my friend’s house. We ate lunch and saw a film. Then we took a walk in the park.', modelFa: 'به خانه‌ی دوستم رفتم. ناهار خوردیم و فیلم دیدیم. بعد در پارک قدم زدیم.', skill: 'speaking' },
    { t: 'write', prompt: 'سه جمله درباره‌ی کاری که دیروز انجام دادی با فعل‌های بی‌قاعده بنویس.', minWords: 15, keywords: ['went', 'saw', 'ate', 'had'], model: 'Yesterday I went to school. I saw my friends and we ate lunch together. After school I had a short rest.', modelFa: 'دیروز به مدرسه رفتم. دوستانم را دیدم و با هم ناهار خوردیم. بعد از مدرسه کمی استراحت کردم.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a2-02 ─────────────────────────── */
  { id: 'b1-02', unit: 'b1-u1', steps: [
    { t: 'info', html: '<p>گذشته‌ی بی‌قاعده ۲ 🧠</p><table><tr><th>حال</th><th>گذشته</th></tr><tr><td>buy</td><td>bought</td></tr><tr><td>bring</td><td>brought</td></tr><tr><td>think</td><td>thought</td></tr><tr><td>teach</td><td>taught</td></tr><tr><td>find</td><td>found</td></tr><tr><td>give</td><td>gave</td></tr></table><p><span class="say" data-say="I bought a gift and gave it to my mother.">I bought a gift and gave it to my mother.</span></p><div class="tip">الگوی -ought در buy / bring / think / teach تکرار می‌شود: bought, brought, thought, taught.</div>' },
    { t: 'vocab', title: 'گذشته‌های بی‌قاعده ۲', items: [
      { w: 'bought', fa: 'خرید (گذشته‌ی buy)', pr: 'bawt', prFa: 'باوت', ipa: 'bɔːt', emoji: '🛍️' },
      { w: 'brought', fa: 'آورد (گذشته‌ی bring)', pr: 'brawt', prFa: 'براوت', ipa: 'brɔːt', emoji: '📦' },
      { w: 'thought', fa: 'فکر کرد (گذشته‌ی think)', pr: 'thawt', prFa: 'ثاوت', ipa: 'θɔːt', emoji: '💭' },
      { w: 'taught', fa: 'درس داد (گذشته‌ی teach)', pr: 'tawt', prFa: 'تاوت', ipa: 'tɔːt', emoji: '🧑‍🏫' },
      { w: 'found', fa: 'پیدا کرد (گذشته‌ی find)', pr: 'fownd', prFa: 'فاوند', ipa: 'faʊnd', emoji: '🔍' },
      { w: 'gave', fa: 'داد (گذشته‌ی give)', pr: 'gayv', prFa: 'گِیو', ipa: 'ɡeɪv', emoji: '🎁' }
    ] },
    { t: 'listen', say: 'I bought a gift and gave it to my mother.', q: 'هدیه را به کی داد؟', opts: ['مادرش', 'خواهرش', 'دوستش'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'She ___ a beautiful dress last week.', q: 'کدوم درست است؟', opts: ['bought', 'buyed', 'buys'], a: 0, why: 'گذشته‌ی buy می‌شود bought.', skill: 'reading' },
    { t: 'fill', text: 'He ___ the answer in the book.', a: 'found', why: 'گذشته‌ی find می‌شود found.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «او به من یک کتاب داد.»', a: 'She gave me a book.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['I', 'thought', 'about', 'the', 'question'], a: 'I thought about the question', fa: 'به سؤال فکر کردم.', skill: 'writing' },
    { t: 'match', pairs: [['buy', 'bought'], ['bring', 'brought'], ['think', 'thought'], ['teach', 'taught'], ['find', 'found']], q: 'حال و گذشته را وصل کن', skill: 'reading' },
    { t: 'read', title: 'A Surprise Gift', text: 'Last week I bought a small gift for my father. I thought he needed a new wallet. I found a nice one in a shop near my office. I brought it home and gave it to him after dinner. He was very happy.', fa: 'هفته‌ی پیش برای پدرم هدیه‌ی کوچکی خریدم. فکر کردم به کیف پول جدید نیاز دارد. یکی قشنگ نزدیک دفترم پیدا کردم. آن را به خانه بردم و بعد از شام به او دادم. خیلی خوشحال شد.', questions: [
      { q: 'What did the writer buy?', opts: ['A wallet', 'A book', 'A watch'], a: 0 },
      { q: 'When did he give it to his father?', opts: ['After dinner', 'Before lunch', 'In the morning'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Talking about a gift', lines: [
      { who: 'Sara', en: 'I found a nice shop yesterday.', fa: 'دیروز مغازه‌ی قشنگی پیدا کردم.' },
      { who: 'Ali', en: 'Did you buy anything?', fa: 'چیزی خریدی؟' },
      { who: 'Sara', en: 'Yes, I bought a gift for my sister.', fa: 'بله، برای خواهرم هدیه خریدم.' },
      { who: 'Ali', en: 'That is very kind of you.', fa: 'خیلی مهربانی.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'What did you buy last week?', qFa: 'هفته‌ی پیش چی خریدی؟', model: 'I bought some books and a new bag. I found them in a small shop near my house.', modelFa: 'چند کتاب و یک کیف جدید خریدم. آن‌ها را در مغازه‌ی کوچکی نزدیک خانه‌ام پیدا کردم.', skill: 'speaking' },
    { t: 'write', prompt: 'درباره‌ی چیزی که خریدی و به کسی دادی سه جمله بنویس.', minWords: 16, keywords: ['bought', 'gave', 'found'], model: 'Last week I bought a book for my friend. I found it in a small shop. I gave it to her on Friday.', modelFa: 'هفته‌ی پیش برای دوستم کتابی خریدم. آن را در مغازه‌ی کوچکی پیدا کردم. جمعه به او دادم.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a2-03 ─────────────────────────── */
  { id: 'b1-03', unit: 'b1-u1', steps: [
    { t: 'info', html: '<p>گذشته‌ی استمراری: کاری که در گذشته <b>در جریان</b> بود 🎞️</p><p>was / were + فعل + ing</p><p><span class="say" data-say="I was watching TV at eight o’clock.">I was watching TV at eight o’clock.</span></p><table><tr><th>فاعل</th><th>ساختار</th></tr><tr><td>I / he / she / it</td><td>was + ing</td></tr><tr><td>you / we / they</td><td>were + ing</td></tr></table><div class="tip">گذشته‌ی استمراری برای پس‌زمینه‌ی داستان است: It was raining when I left home.</div>' },
    { t: 'vocab', title: 'فعل‌های گذشته‌ی استمراری', items: [
      { w: 'watching', fa: 'تماشا کردن', pr: 'WOCH-ing', prFa: 'واچینگ', ipa: 'ˈwɒtʃɪŋ', emoji: '📺' },
      { w: 'raining', fa: 'باریدن', pr: 'RAY-ning', prFa: 'رینینگ', ipa: 'ˈreɪnɪŋ', emoji: '🌧️' },
      { w: 'sleeping', fa: 'خوابیدن', pr: 'SLEE-ping', prFa: 'اسلیپینگ', ipa: 'ˈsliːpɪŋ', emoji: '😴' },
      { w: 'driving', fa: 'رانندگی کردن', pr: 'DRAI-ving', prFa: 'درایوینگ', ipa: 'ˈdraɪvɪŋ', emoji: '🚗' },
      { w: 'waiting', fa: 'منتظر ماندن', pr: 'WAY-ting', prFa: 'ویتینگ', ipa: 'ˈweɪtɪŋ', emoji: '⏳' },
      { w: 'walking', fa: 'قدم زدن', pr: 'WO-king', prFa: 'واکینگ', ipa: 'ˈwɔːkɪŋ', emoji: '🚶' }
    ] },
    { t: 'listen', say: 'I was watching TV at eight o’clock.', q: 'ساعت هشت چیکار می‌کرد؟', opts: ['تلویزیون تماشا می‌کرد', 'می‌خوابید', 'درس می‌خواند'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'They ___ playing football at five.', q: 'کدوم درست است؟', opts: ['were', 'was', 'are'], a: 0, why: 'با they در گذشته‌ی استمراری were می‌آید.', skill: 'reading' },
    { t: 'fill', text: 'It ___ raining when I left home.', a: 'was', why: 'با it فعل was می‌آید.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «ساعت نُه درس می‌خواندم.»', a: 'I was studying at nine.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['She', 'was', 'sleeping', 'at', 'ten'], a: 'She was sleeping at ten', fa: 'ساعت ده خواب بود.', skill: 'writing' },
    { t: 'match', pairs: [['I', 'was'], ['he', 'was'], ['they', 'were'], ['we', 'were'], ['it', 'was']], q: 'فاعل و فعل را وصل کن', skill: 'reading' },
    { t: 'read', title: 'A Rainy Evening', text: 'It was raining at seven o’clock. Sara was waiting for the bus. Her brother was playing computer games at home. Their parents were cooking dinner. At eight, the rain stopped and Sara got on the bus.', fa: 'ساعت هفت باران می‌بارید. سارا منتظر اتوبوس بود. برادرش در خانه بازی کامپیوتری می‌کرد. والدینشان شام می‌پختند. ساعت هشت باران ایستاد و سارا سوار اتوبوس شد.', questions: [
      { q: 'What was Sara doing?', opts: ['Waiting for the bus', 'Cooking dinner', 'Playing games'], a: 0 },
      { q: 'When did the rain stop?', opts: ['At eight', 'At seven', 'At nine'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Last night', lines: [
      { who: 'Mina', en: 'What were you doing at nine last night?', fa: 'دیشب ساعت نُه چیکار می‌کردی؟' },
      { who: 'Omid', en: 'I was studying for my exam.', fa: 'برای امتحانم درس می‌خواندم.' },
      { who: 'Mina', en: 'Was it raining?', fa: 'باران می‌بارید؟' },
      { who: 'Omid', en: 'Yes, it was. It was very cold too.', fa: 'بله. هوا هم خیلی سرد بود.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'What were you doing at eight last night?', qFa: 'دیشب ساعت هشت چیکار می‌کردی؟', model: 'I was having dinner with my family. My brother was watching TV.', modelFa: 'با خانواده‌ام شام می‌خوردم. برادرم تلویزیون تماشا می‌کرد.', skill: 'speaking' },
    { t: 'write', prompt: 'سه جمله درباره‌ی کاری که دیشب در جریان بود بنویس (was/were + ing).', minWords: 15, keywords: ['was', 'were', 'ing'], model: 'At eight I was doing my homework. My mother was cooking and my father was reading the news.', modelFa: 'ساعت هشت تکالیفم را انجام می‌دادم. مادرم آشپزی می‌کرد و پدرم اخبار می‌خواند.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a2-04 ─────────────────────────── */
  { id: 'b1-04', unit: 'b1-u1', steps: [
    { t: 'info', html: '<p>گذشته‌ی ساده یا استمراری؟ ⚖️</p><table><tr><th>گذشته‌ی ساده</th><th>گذشته‌ی استمراری</th></tr><tr><td>کار تمام‌شده</td><td>کار در جریان</td></tr><tr><td>I watched a film.</td><td>I was watching a film.</td></tr></table><p>وقتی یک کار کوتاه وسط کار بلند اتفاق می‌افتد: <span class="say" data-say="I was walking home when it started to rain.">I was walking home when it started to rain.</span></p><div class="tip">با when معمولاً گذشته‌ی ساده و با while معمولاً گذشته‌ی استمراری می‌آید.</div>' },
    { t: 'vocab', title: 'کلمه‌های پیوند زمان', items: [
      { w: 'when', fa: 'وقتی که', pr: 'wen', prFa: 'وِن', ipa: 'wen', emoji: '⏱️' },
      { w: 'while', fa: 'در حالی که', pr: 'wail', prFa: 'وایل', ipa: 'waɪl', emoji: '🔄' },
      { w: 'started', fa: 'شروع شد', pr: 'STAR-tid', prFa: 'استارتید', ipa: 'ˈstɑːrtɪd', emoji: '▶️' },
      { w: 'stopped', fa: 'ایستاد', pr: 'stopt', prFa: 'استاپت', ipa: 'stɒpt', emoji: '⏹️' },
      { w: 'suddenly', fa: 'ناگهان', pr: 'SUD-ən-lee', prFa: 'سادنلی', ipa: 'ˈsʌdənli', emoji: '⚡' },
      { w: 'heard', fa: 'شنید', pr: 'hurd', prFa: 'هِرد', ipa: 'hɜːrd', emoji: '👂' }
    ] },
    { t: 'listen', say: 'I was walking home when it started to rain.', q: 'وقتی باران شروع شد چه می‌کرد؟', opts: ['به خانه می‌رفت', 'می‌دوید', 'در خانه بود'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'While I ___ dinner, the phone rang.', q: 'کدوم درست است؟', opts: ['was cooking', 'cooked', 'cook'], a: 0, why: 'با while کار در جریان است: was cooking.', skill: 'reading' },
    { t: 'fill', text: 'She ___ reading when I called her.', a: 'was', why: 'کار در جریان در گذشته: was reading.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «وقتی زنگ زدی، من تلویزیون تماشا می‌کردم.»', a: 'I was watching TV when you called.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['They', 'were', 'playing', 'when', 'it', 'rained'], a: 'They were playing when it rained', fa: 'وقتی باران آمد، بازی می‌کردند.', skill: 'writing' },
    { t: 'match', pairs: [['when', 'وقتی که'], ['while', 'در حالی که'], ['suddenly', 'ناگهان'], ['started', 'شروع شد'], ['stopped', 'ایستاد']], q: 'کلمه و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'The Lost Key', text: 'Yesterday I was walking home from work. It was cold and the street was quiet. While I was looking for my key, I heard a noise. A small cat was sitting under a car. I stopped and gave it some food. Then I found my key in my bag.', fa: 'دیروز از سر کار به خانه می‌رفتم. هوا سرد بود و خیابان ساکت. در حالی که دنبال کلیدم می‌گشتم، صدایی شنیدم. گربه‌ی کوچکی زیر ماشین نشسته بود. ایستادم و کمی غذا به آن دادم. بعد کلیدم را در کیفم پیدا کردم.', questions: [
      { q: 'What was the writer doing?', opts: ['Walking home', 'Driving home', 'Working'], a: 0 },
      { q: 'What did the writer hear?', opts: ['A noise', 'A song', 'A car'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'A strange night', lines: [
      { who: 'Ali', en: 'What happened last night?', fa: 'دیشب چی شد؟' },
      { who: 'Sara', en: 'I was cooking when the lights went out.', fa: 'داشتم آشپزی می‌کردم که برق رفت.' },
      { who: 'Ali', en: 'What did you do?', fa: 'چیکار کردی؟' },
      { who: 'Sara', en: 'I found a torch and waited for the lights to come back.', fa: 'چراغ‌قوه پیدا کردم و منتظر شدم برق برگردد.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'Tell me about a time something happened while you were busy.', qFa: 'از زمانی بگو که مشغول بودی و چیزی اتفاق افتاد.', model: 'I was studying when my friend called me. We talked for ten minutes and then I went back to my book.', modelFa: 'داشتم درس می‌خواندم که دوستم زنگ زد. ده دقیقه صحبت کردیم و بعد به کتابم برگشتم.', skill: 'speaking' },
    { t: 'write', prompt: 'یک اتفاق کوتاه را با was/were + ing و گذشته‌ی ساده بنویس.', minWords: 18, keywords: ['was', 'were', 'when'], model: 'I was walking to school when I saw an old friend. We stopped and talked for a few minutes. Then I ran to school because I was late.', modelFa: 'داشتم به مدرسه می‌رفتم که دوست قدیمی‌ای دیدم. ایستادیم و چند دقیقه صحبت کردیم. بعد چون دیرم شده بود به مدرسه دویدم.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a2-05 ─────────────────────────── */
  { id: 'b1-05', unit: 'b1-u1', steps: [
    { t: 'info', html: '<p>روایت زندگی‌نامه با گذشته‌ی ساده 📖</p><p>ترتیب: born → grew up → studied → worked → became.</p><p><span class="say" data-say="He was born in 1990 and grew up in Shiraz.">He was born in 1990 and grew up in Shiraz.</span></p><table><tr><th>فعل</th><th>گذشته</th></tr><tr><td>be born</td><td>was born</td></tr><tr><td>grow up</td><td>grew up</td></tr><tr><td>become</td><td>became</td></tr></table><div class="tip">برای ترتیب اتفاقات از first، then، later و finally استفاده کن.</div>' },
    { t: 'vocab', title: 'زندگی‌نامه', items: [
      { w: 'born', fa: 'متولد شد', pr: 'born', prFa: 'بورن', ipa: 'bɔːrn', emoji: '👶' },
      { w: 'grew up', fa: 'بزرگ شد', pr: 'groo up', prFa: 'گرو آپ', ipa: 'ɡruː ʌp', emoji: '🌱' },
      { w: 'became', fa: 'شد', pr: 'bi-KAYM', prFa: 'بیکِیم', ipa: 'bɪˈkeɪm', emoji: '⭐' },
      { w: 'married', fa: 'ازدواج کرد', pr: 'MAIR-eed', prFa: 'مَرید', ipa: 'ˈmærid', emoji: '💍' },
      { w: 'moved', fa: 'نقل مکان کرد', pr: 'moovd', prFa: 'موود', ipa: 'muːvd', emoji: '📦' },
      { w: 'famous', fa: 'مشهور', pr: 'FAY-məs', prFa: 'فِیمِس', ipa: 'ˈfeɪməs', emoji: '🌟' }
    ] },
    { t: 'listen', say: 'He was born in 1990 and grew up in Shiraz.', q: 'کجا بزرگ شد؟', opts: ['شیراز', 'تهران', 'اصفهان'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'She ___ a teacher in 2015.', q: 'کدوم درست است؟', opts: ['became', 'becomes', 'become'], a: 0, why: 'گذشته‌ی become می‌شود became.', skill: 'reading' },
    { t: 'fill', text: 'They ___ to Tehran last year.', a: 'moved', why: 'گذشته‌ی move می‌شود moved.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «او در سال ۱۹۹۰ متولد شد.»', a: 'He was born in 1990.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['She', 'grew', 'up', 'in', 'a', 'small', 'town'], a: 'She grew up in a small town', fa: 'او در شهر کوچکی بزرگ شد.', skill: 'writing' },
    { t: 'match', pairs: [['born', 'متولد شد'], ['grew up', 'بزرگ شد'], ['became', 'شد'], ['moved', 'نقل مکان کرد'], ['married', 'ازدواج کرد']], q: 'کلمه و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'A Short Biography', text: 'Maryam was born in 1985 in Tabriz. She grew up in a small house with her parents and two brothers. She studied medicine at university. Later she moved to Tehran and worked in a big hospital. In 2014 she became a teacher and now she helps young doctors.', fa: 'مریم در سال ۱۹۸۵ در تبریز متولد شد. در خانه‌ی کوچکی با والدین و دو برادرش بزرگ شد. در دانشگاه پزشکی خواند. بعد به تهران رفت و در بیمارستان بزرگی کار کرد. در سال ۲۰۱۴ معلم شد و اکنون به پزشکان جوان کمک می‌کند.', questions: [
      { q: 'Where was Maryam born?', opts: ['In Tabriz', 'In Tehran', 'In Shiraz'], a: 0 },
      { q: 'What did she study?', opts: ['Medicine', 'English', 'Art'], a: 0 },
      { q: 'What did she become in 2014?', opts: ['A teacher', 'A doctor', 'A writer'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'About a famous person', lines: [
      { who: 'Nina', en: 'Who is your favourite writer?', fa: 'نویسنده‌ی محبوبت کیه؟' },
      { who: 'Reza', en: 'I like a writer who was born in Shiraz.', fa: 'نویسنده‌ای را دوست دارم که در شیراز متولد شد.' },
      { who: 'Nina', en: 'What did he write about?', fa: 'درباره‌ی چه چیزی می‌نوشت؟' },
      { who: 'Reza', en: 'He wrote about ordinary people and their lives.', fa: 'درباره‌ی مردم عادی و زندگی‌شان می‌نوشت.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'Tell me about someone you admire.', qFa: 'درباره‌ی کسی که تحسینش می‌کنی بگو.', model: 'My grandmother was born in a small village. She grew up there and became a nurse. She helped many people in her town.', modelFa: 'مادربزرگم در روستای کوچکی متولد شد. آنجا بزرگ شد و پرستار شد. به افراد زیادی در شهرش کمک کرد.', skill: 'speaking' },
    { t: 'write', prompt: 'یک زندگی‌نامه‌ی کوتاه درباره‌ی خودت یا یک عضو خانواده بنویس (born, grew up, studied, became).', minWords: 20, keywords: ['born', 'grew up', 'became'], model: 'My father was born in 1970 in a small town. He grew up with three brothers. He studied engineering and became an engineer. Later he moved to Tehran.', modelFa: 'پدرم در سال ۱۹۷۰ در شهر کوچکی متولد شد. با سه برادر بزرگ شد. مهندسی خواند و مهندس شد. بعد به تهران نقل مکان کرد.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a2-06 ─────────────────────────── */
  { id: 'b1-06', unit: 'b1-u2', steps: [
    { t: 'info', html: '<p>آینده با <b>going to</b> برای برنامه و تصمیم از قبل 🗓️</p><p>am / is / are + going to + فعل ساده</p><p><span class="say" data-say="I am going to visit my grandparents tomorrow.">I am going to visit my grandparents tomorrow.</span></p><table><tr><th>فاعل</th><th>ساختار</th></tr><tr><td>I</td><td>am going to</td></tr><tr><td>he / she / it</td><td>is going to</td></tr><tr><td>you / we / they</td><td>are going to</td></tr></table><div class="tip">going to برای برنامه‌ای است که از قبل تصمیم گرفته‌ای؛ برای پیش‌بینی با شواهد هم می‌آید: Look at those clouds! It is going to rain.</div>' },
    { t: 'vocab', title: 'برنامه‌های آینده', items: [
      { w: 'tomorrow', fa: 'فردا', pr: 'tuh-MOR-oh', prFa: 'تومارو', ipa: 'təˈmɒroʊ', emoji: '🌅' },
      { w: 'next week', fa: 'هفته‌ی آینده', pr: 'nekst week', prFa: 'نِکست ویک', ipa: 'nekst wiːk', emoji: '📅' },
      { w: 'plan', fa: 'برنامه', pr: 'plan', prFa: 'پلَن', ipa: 'plæn', emoji: '🗒️' },
      { w: 'visit', fa: 'دیدن کردن', pr: 'VIZ-it', prFa: 'ویزیت', ipa: 'ˈvɪzɪt', emoji: '🏠' },
      { w: 'travel', fa: 'سفر کردن', pr: 'TRAV-əl', prFa: 'ترَوِل', ipa: 'ˈtrævl', emoji: '✈️' },
      { w: 'stay', fa: 'ماندن', pr: 'stay', prFa: 'استِی', ipa: 'steɪ', emoji: '🏨' }
    ] },
    { t: 'listen', say: 'I am going to visit my grandparents tomorrow.', q: 'فردا چه برنامه‌ای دارد؟', opts: ['دیدن پدربزرگ و مادربزرگ', 'سفر به شمال', 'کار کردن'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'She ___ going to study tonight.', q: 'کدوم درست است؟', opts: ['is', 'are', 'am'], a: 0, why: 'با she فعل is می‌آید: She is going to…', skill: 'reading' },
    { t: 'fill', text: 'We ___ going to travel next month.', a: 'are', why: 'با we فعل are می‌آید.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «فردا به دیدن دوستم می‌روم.»', a: 'I am going to visit my friend tomorrow.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['They', 'are', 'going', 'to', 'stay', 'at', 'home'], a: 'They are going to stay at home', fa: 'آن‌ها قرار است خانه بمانند.', skill: 'writing' },
    { t: 'match', pairs: [['I', 'am going to'], ['he', 'is going to'], ['they', 'are going to'], ['we', 'are going to'], ['she', 'is going to']], q: 'فاعل و ساختار را وصل کن', skill: 'reading' },
    { t: 'read', title: 'Weekend Plans', text: 'This weekend I am going to visit my cousin. We are going to cook a big dinner and watch a film. On Sunday I am going to study for my English test. My parents are going to stay at home and rest.', fa: 'این آخر هفته به دیدن پسرخاله‌ام می‌روم. قرار است شام بزرگی بپزیم و فیلم ببینیم. یکشنبه برای امتحان انگلیسی‌ام درس می‌خوانم. والدینم قرار است خانه بمانند و استراحت کنند.', questions: [
      { q: 'What is the writer going to do on Saturday?', opts: ['Visit a cousin', 'Study English', 'Go to work'], a: 0 },
      { q: 'What are the parents going to do?', opts: ['Stay at home', 'Travel', 'Cook dinner'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Making plans', lines: [
      { who: 'Sara', en: 'What are you going to do this weekend?', fa: 'این آخر هفته چیکار می‌کنی؟' },
      { who: 'Ali', en: 'I am going to visit my grandmother.', fa: 'قرار است به دیدن مادربزرگم بروم.' },
      { who: 'Sara', en: 'Are you going to stay there?', fa: 'قرار است آنجا بمانی؟' },
      { who: 'Ali', en: 'Yes, I am going to stay for two nights.', fa: 'بله، قرار است دو شب بمانم.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'What are you going to do next weekend?', qFa: 'آخر هفته‌ی آینده چیکار می‌کنی؟', model: 'I am going to study English and visit my friends. We are going to play football on Friday.', modelFa: 'قرار است انگلیسی بخوانم و به دیدن دوستانم بروم. جمعه فوتبال بازی می‌کنیم.', skill: 'speaking' },
    { t: 'write', prompt: 'سه برنامه برای آخر هفته‌ی آینده‌ات با going to بنویس.', minWords: 16, keywords: ['going to', 'tomorrow', 'next'], model: 'Next weekend I am going to visit my aunt. We are going to cook lunch together. On Sunday I am going to study English.', modelFa: 'آخر هفته‌ی آینده به دیدن خاله‌ام می‌روم. قرار است با هم ناهار بپزیم. یکشنبه انگلیسی می‌خوانم.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a2-07 ─────────────────────────── */
  { id: 'b1-07', unit: 'b1-u2', steps: [
    { t: 'info', html: '<p>آینده با <b>will</b> برای تصمیم لحظه‌ای، پیشنهاد و پیش‌بینی 🔮</p><p>will + فعل ساده (برای همه‌ی فاعل‌ها)</p><p><span class="say" data-say="I will help you with your homework.">I will help you with your homework.</span></p><p>منفی: won’t · سؤال: Will you…?</p><div class="tip">will را کوتاه می‌کنند: I’ll, she’ll, they’ll. منفی: won’t = will not.</div>' },
    { t: 'vocab', title: 'آینده و پیش‌بینی', items: [
      { w: 'will', fa: 'خواهد (آینده)', pr: 'wil', prFa: 'ویل', ipa: 'wɪl', emoji: '🔮' },
      { w: 'won’t', fa: 'نخواهد', pr: 'wohnt', prFa: 'وُنت', ipa: 'woʊnt', emoji: '🚫' },
      { w: 'help', fa: 'کمک کردن', pr: 'help', prFa: 'هلپ', ipa: 'help', emoji: '🤝' },
      { w: 'probably', fa: 'احتمالاً', pr: 'PROB-ə-blee', prFa: 'پرابِبی', ipa: 'ˈprɒbəbli', emoji: '📊' },
      { w: 'soon', fa: 'به‌زودی', pr: 'soon', prFa: 'سون', ipa: 'suːn', emoji: '⏱️' },
      { w: 'later', fa: 'بعداً', pr: 'LAY-ter', prFa: 'لیتِر', ipa: 'ˈleɪtər', emoji: '🕗' }
    ] },
    { t: 'listen', say: 'I will help you with your homework.', q: 'چه پیشنهادی کرد؟', opts: ['کمک با تکالیف', 'رفتن به پارک', 'خرید کتاب'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'I think it ___ rain tomorrow.', q: 'کدوم درست است؟', opts: ['will', 'going', 'is'], a: 0, why: 'پیش‌بینی با will: it will rain.', skill: 'reading' },
    { t: 'fill', text: 'Don’t worry. I ___ call you tonight.', a: 'will', why: 'تصمیم لحظه‌ای با will: I will call.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «من به تو کمک خواهم کرد.»', a: 'I will help you.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['She', 'will', 'come', 'tomorrow'], a: 'She will come tomorrow', fa: 'او فردا خواهد آمد.', skill: 'writing' },
    { t: 'match', pairs: [['I will', 'I’ll'], ['she will', 'she’ll'], ['will not', 'won’t'], ['they will', 'they’ll'], ['he will', 'he’ll']], q: 'شکل کامل و کوتاه را وصل کن', skill: 'reading' },
    { t: 'read', title: 'A Phone Call', text: 'Sara: I am busy now. I will call you later. Ali: OK. Will you come to the party tonight? Sara: I think I will. I will bring some fruit. Ali: Great! I will see you at eight.', fa: 'سارا: الان سرم شلوغه. بعداً بهت زنگ می‌زنم. علی: باشه. امشب به مهمانی می‌آی؟ سارا: فکر کنم بیایم. کمی میوه می‌آورم. علی: عالی! ساعت هشت می‌بینمت.', questions: [
      { q: 'When will Sara call Ali?', opts: ['Later', 'Tomorrow', 'At eight'], a: 0 },
      { q: 'What will Sara bring?', opts: ['Some fruit', 'A cake', 'A film'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Offering help', lines: [
      { who: 'Mina', en: 'This box is very heavy.', fa: 'این جعبه خیلی سنگین است.' },
      { who: 'Omid', en: 'I will help you carry it.', fa: 'کمکت می‌کنم آن را ببری.' },
      { who: 'Mina', en: 'Thank you! Will you be at home later?', fa: 'ممنون! بعداً خانه هستی؟' },
      { who: 'Omid', en: 'Yes, I will. I won’t go out tonight.', fa: 'بله. امشب بیرون نمی‌روم.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'What will you do tomorrow?', qFa: 'فردا چیکار می‌کنی؟', model: 'I will go to work in the morning. In the evening I will study English and I will call my friend.', modelFa: 'صبح سر کار می‌روم. عصر انگلیسی می‌خوانم و به دوستم زنگ می‌زنم.', skill: 'speaking' },
    { t: 'write', prompt: 'سه پیش‌بینی یا تصمیم برای آینده با will بنویس.', minWords: 15, keywords: ['will', 'won’t'], model: 'I will study English every day. I will visit my grandparents next month. I won’t be late for work tomorrow.', modelFa: 'هر روز انگلیسی می‌خوانم. ماه آینده به دیدن پدربزرگ و مادربزرگم می‌روم. فردا دیر به سر کار نمی‌روم.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a2-08 ─────────────────────────── */
  { id: 'b1-08', unit: 'b1-u2', steps: [
    { t: 'info', html: '<p>حال استمراری برای آینده‌ی نزدیک و قرار قطعی 📌</p><p>am / is / are + ing + زمان آینده</p><p><span class="say" data-say="I am meeting Sara tomorrow at six.">I am meeting Sara tomorrow at six.</span></p><table><tr><th>ساختار</th><th>کاربرد</th></tr><tr><td>going to</td><td>برنامه و قصد</td></tr><tr><td>will</td><td>تصمیم لحظه‌ای / پیش‌بینی</td></tr><tr><td>حال استمراری</td><td>قرار قطعی با زمان مشخص</td></tr></table><div class="tip">برای قرارهای قطعی و رزروشده (پرواز، ملاقات، کلاس) حال استمراری طبیعی‌تر است.</div>' },
    { t: 'vocab', title: 'قرارهای آینده', items: [
      { w: 'meeting', fa: 'ملاقات، جلسه', pr: 'MEE-ting', prFa: 'میتینگ', ipa: 'ˈmiːtɪŋ', emoji: '👥' },
      { w: 'flight', fa: 'پرواز', pr: 'flait', prFa: 'فلایت', ipa: 'flaɪt', emoji: '✈️' },
      { w: 'appointment', fa: 'قرار (با پزشک و…)', pr: 'ə-POINT-mənt', prFa: 'اپوینتمِنت', ipa: 'əˈpɔɪntmənt', emoji: '📅' },
      { w: 'leaving', fa: 'در حال ترک کردن', pr: 'LEE-ving', prFa: 'لیوینگ', ipa: 'ˈliːvɪŋ', emoji: '🚪' },
      { w: 'arriving', fa: 'در حال رسیدن', pr: 'ə-RAI-ving', prFa: 'ارایوینگ', ipa: 'əˈraɪvɪŋ', emoji: '🛬' },
      { w: 'tonight', fa: 'امشب', pr: 'tuh-NAIT', prFa: 'تونایت', ipa: 'təˈnaɪt', emoji: '🌙' }
    ] },
    { t: 'listen', say: 'I am meeting Sara tomorrow at six.', q: 'کِی سارا را می‌بیند؟', opts: ['فردا ساعت شش', 'امشب ساعت شش', 'فردا ساعت هفت'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'We ___ flying to Istanbul on Monday.', q: 'کدوم درست است؟', opts: ['are', 'is', 'will'], a: 0, why: 'برای قرار قطعی با زمان مشخص: are flying.', skill: 'reading' },
    { t: 'fill', text: 'She ___ having dinner with her boss tonight.', a: 'is', why: 'با she فعل is می‌آید: is having.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «فردا ساعت پنج دکتر می‌بینم.»', a: 'I am seeing the doctor tomorrow at five.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['They', 'are', 'leaving', 'for', 'London', 'tomorrow'], a: 'They are leaving for London tomorrow', fa: 'آن‌ها فردا به لندن می‌روند.', skill: 'writing' },
    { t: 'match', pairs: [['I am meeting', 'قرار ملاقات دارم'], ['she is flying', 'او پرواز می‌کند'], ['we are having', 'ما داریم'], ['they are arriving', 'آن‌ها می‌رسند'], ['he is leaving', 'او می‌رود']], q: 'عبارت و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'A Busy Week', text: 'Next week is very busy for Sara. On Monday she is flying to Dubai. On Tuesday she is meeting a client at ten. On Wednesday she is having lunch with her team. On Thursday she is coming back home. On Friday she is staying at home and resting.', fa: 'هفته‌ی آینده برای سارا خیلی شلوغ است. دوشنبه به دبی پرواز می‌کند. سه‌شنبه ساعت ده با مشتری ملاقات دارد. چهارشنبه با تیمش ناهار می‌خورد. پنجشنبه به خانه برمی‌گردد. جمعه خانه می‌ماند و استراحت می‌کند.', questions: [
      { q: 'Where is Sara flying on Monday?', opts: ['To Dubai', 'To London', 'To Istanbul'], a: 0 },
      { q: 'Who is she meeting on Tuesday?', opts: ['A client', 'Her team', 'Her family'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Making an appointment', lines: [
      { who: 'Receptionist', en: 'When would you like to see the doctor?', fa: 'کِی می‌خواهید دکتر را ببینید؟' },
      { who: 'Ali', en: 'I am seeing him on Thursday at four.', fa: 'پنجشنبه ساعت چهار او را می‌بینم.' },
      { who: 'Receptionist', en: 'Is that confirmed?', fa: 'قطعی است؟' },
      { who: 'Ali', en: 'Yes, I am coming with my brother too.', fa: 'بله، با برادرم هم می‌آیم.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'What are you doing next week?', qFa: 'هفته‌ی آینده چیکار می‌کنی؟', model: 'I am starting a new English class on Monday. On Wednesday I am meeting my friends. On Friday I am going to the cinema.', modelFa: 'دوشنبه کلاس انگلیسی جدیدی شروع می‌کنم. چهارشنبه دوستانم را می‌بینم. جمعه به سینما می‌روم.', skill: 'speaking' },
    { t: 'write', prompt: 'سه قرار قطعی برای هفته‌ی آینده‌ات با حال استمراری بنویس.', minWords: 16, keywords: ['am', 'is', 'are', 'meeting'], model: 'I am meeting my teacher on Monday. My sister is flying to Tehran on Tuesday. We are having a family dinner on Friday.', modelFa: 'دوشنبه معلمم را می‌بینم. خواهرم سه‌شنبه به تهران پرواز می‌کند. جمعه شام خانوادگی داریم.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a2-09 ─────────────────────────── */
  { id: 'b1-09', unit: 'b1-u2', steps: [
    { t: 'info', html: '<p>سفر و تعطیلات 🏖️</p><p>سؤال: <span class="say" data-say="Where are you going for your holiday?">Where are you going for your holiday?</span></p><p>جواب: I am going to the north. I am staying in a small hotel.</p><table><tr><th>عبارت</th><th>معنی</th></tr><tr><td>book a ticket</td><td>بلیت رزرو کردن</td></tr><tr><td>pack a bag</td><td>چمدان بستن</td></tr><tr><td>check in</td><td>پذیرش شدن</td></tr></table><div class="tip">برای آینده‌ی برنامه‌ریزی‌شده از going to و حال استمراری استفاده کن.</div>' },
    { t: 'vocab', title: 'سفر و تعطیلات', items: [
      { w: 'holiday', fa: 'تعطیلات', pr: 'HOL-i-day', prFa: 'هالیدی', ipa: 'ˈhɒlɪdeɪ', emoji: '🏖️' },
      { w: 'book', fa: 'رزرو کردن', pr: 'book', prFa: 'بوک', ipa: 'bʊk', emoji: '📖' },
      { w: 'pack', fa: 'بستن چمدان', pr: 'pak', prFa: 'پَک', ipa: 'pæk', emoji: '🧳' },
      { w: 'beach', fa: 'ساحل', pr: 'beech', prFa: 'بیچ', ipa: 'biːtʃ', emoji: '🏝️' },
      { w: 'mountain', fa: 'کوه', pr: 'MOWN-tin', prFa: 'ماونتین', ipa: 'ˈmaʊntn', emoji: '⛰️' },
      { w: 'guide', fa: 'راهنما', pr: 'gide', prFa: 'گاید', ipa: 'ɡaɪd', emoji: '🧭' }
    ] },
    { t: 'listen', say: 'We are going to the mountains next week.', q: 'هفته‌ی آینده کجا می‌روند؟', opts: ['کوه', 'ساحل', 'شهر'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'I am ___ a ticket for the flight.', q: 'کدوم درست است؟', opts: ['booking', 'book', 'booked'], a: 0, why: 'برای آینده‌ی نزدیک: am booking.', skill: 'reading' },
    { t: 'fill', text: 'We are ___ in a small hotel near the beach.', a: 'staying', why: 'برنامه‌ی آینده: are staying.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «تابستان به شمال می‌رویم.»', a: 'We are going to the north in summer.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['I', 'am', 'packing', 'my', 'bag', 'tonight'], a: 'I am packing my bag tonight', fa: 'امشب چمدانم را می‌بندم.', skill: 'writing' },
    { t: 'match', pairs: [['book a ticket', 'بلیت رزرو کردن'], ['pack a bag', 'چمدان بستن'], ['check in', 'پذیرش شدن'], ['beach', 'ساحل'], ['mountain', 'کوه']], q: 'عبارت و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'Summer Holiday', text: 'This summer my family is going to the north of Iran. We are staying in a small house near the sea. In the morning we are swimming and in the afternoon we are walking in the forest. My father is booking the tickets today. I am packing my bag tomorrow.', fa: 'تابستان امسال خانواده‌ام به شمال ایران می‌روند. در خانه‌ی کوچکی نزدیک دریا می‌مانیم. صبح شنا می‌کنیم و بعدازظهر در جنگل قدم می‌زنیم. پدرم امروز بلیت‌ها را رزرو می‌کند. من فردا چمدانم را می‌بندم.', questions: [
      { q: 'Where is the family going?', opts: ['To the north', 'To the south', 'To the desert'], a: 0 },
      { q: 'What is the father doing today?', opts: ['Booking tickets', 'Packing bags', 'Swimming'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Holiday plans', lines: [
      { who: 'Nina', en: 'Where are you going for your holiday?', fa: 'برای تعطیلات کجا می‌روی؟' },
      { who: 'Reza', en: 'I am going to the beach with my family.', fa: 'با خانواده‌ام به ساحل می‌روم.' },
      { who: 'Nina', en: 'Where are you staying?', fa: 'کجا می‌مانی؟' },
      { who: 'Reza', en: 'We are staying in a small hotel near the sea.', fa: 'در هتل کوچکی نزدیک دریا می‌مانیم.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'Where are you going for your next holiday?', qFa: 'تعطیلات بعدی کجا می‌روی؟', model: 'I am going to the north with my friends. We are staying in a small house and we are walking in the forest.', modelFa: 'با دوستانم به شمال می‌روم. در خانه‌ی کوچکی می‌مانیم و در جنگل قدم می‌زنیم.', skill: 'speaking' },
    { t: 'write', prompt: 'برنامه‌ی سفر بعدی‌ات را در سه جمله بنویس (going to / حال استمراری).', minWords: 16, keywords: ['going', 'staying', 'holiday'], model: 'Next month I am going to Isfahan with my family. We are staying in a hotel near the river. We are visiting the old bridges and the bazaar.', modelFa: 'ماه آینده با خانواده‌ام به اصفهان می‌روم. در هتلی نزدیک رودخانه می‌مانیم. از پل‌های قدیمی و بازار دیدن می‌کنیم.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a2-10 ─────────────────────────── */
  { id: 'b1-10', unit: 'b1-u3', steps: [
    { t: 'info', html: '<p>حال کامل ۱: تجربه با <b>ever / never</b> ✨</p><p>have / has + past participle</p><p><span class="say" data-say="Have you ever been to Istanbul?">Have you ever been to Istanbul?</span> — No, I have never been there.</p><table><tr><th>فاعل</th><th>ساختار</th></tr><tr><td>I / you / we / they</td><td>have + p.p.</td></tr><tr><td>he / she / it</td><td>has + p.p.</td></tr></table><div class="tip">ever در سؤال و never در جمله‌ی منفی/خبری می‌آید. past participle شکل سوم فعل است: be → been, eat → eaten.</div>' },
    { t: 'vocab', title: 'تجربه‌ها', items: [
      { w: 'ever', fa: 'تا حالا', pr: 'EV-er', prFa: 'اِوِر', ipa: 'ˈevər', emoji: '❓' },
      { w: 'never', fa: 'هرگز', pr: 'NEV-er', prFa: 'نِوِر', ipa: 'ˈnevər', emoji: '🚫' },
      { w: 'been', fa: 'بوده (p.p. be)', pr: 'been', prFa: 'بین', ipa: 'biːn', emoji: '📍' },
      { w: 'eaten', fa: 'خورده (p.p. eat)', pr: 'EE-tən', prFa: 'ایتِن', ipa: 'ˈiːtn', emoji: '🍽️' },
      { w: 'seen', fa: 'دیده (p.p. see)', pr: 'seen', prFa: 'سین', ipa: 'siːn', emoji: '👀' },
      { w: 'tried', fa: 'امتحان کرده', pr: 'traid', prFa: 'تراید', ipa: 'traɪd', emoji: '🧪' }
    ] },
    { t: 'listen', say: 'Have you ever been to Istanbul?', q: 'چه چیزی می‌پرسد؟', opts: ['تا حالا استانبول رفته‌ای؟', 'کی به استانبول می‌روی؟', 'استانبول کجاست؟'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'She ___ never eaten sushi.', q: 'کدوم درست است؟', opts: ['has', 'have', 'is'], a: 0, why: 'با she در حال کامل has می‌آید.', skill: 'reading' },
    { t: 'fill', text: 'I have ___ been to Turkey.', a: 'never', why: 'برای تجربه‌ی منفی: have never been.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «تا حالا به تهران رفته‌ای؟»', a: 'Have you ever been to Tehran?', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['I', 'have', 'never', 'seen', 'the', 'sea'], a: 'I have never seen the sea', fa: 'من هرگز دریا را ندیده‌ام.', skill: 'writing' },
    { t: 'match', pairs: [['be', 'been'], ['eat', 'eaten'], ['see', 'seen'], ['try', 'tried'], ['go', 'gone']], q: 'فعل و شکل سوم را وصل کن', skill: 'reading' },
    { t: 'read', title: 'Travel Experiences', text: 'Sara has travelled a lot. She has been to Turkey and Dubai. She has eaten many different foods. But she has never been to Europe. Her brother has never travelled by plane. He wants to try it next year.', fa: 'سارا خیلی سفر کرده است. به ترکیه و دبی رفته است. غذاهای مختلف زیادی خورده است. ولی هرگز به اروپا نرفته است. برادرش هرگز با هواپیما سفر نکرده است. می‌خواهد سال آینده امتحان کند.', questions: [
      { q: 'Where has Sara been?', opts: ['Turkey and Dubai', 'Europe and Asia', 'Only Iran'], a: 0 },
      { q: 'Has her brother travelled by plane?', opts: ['No, he hasn’t.', 'Yes, he has.', 'We don’t know.'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Talking about experiences', lines: [
      { who: 'Ali', en: 'Have you ever tried Iranian food?', fa: 'تا حالا غذای ایرانی امتحان کرده‌ای؟' },
      { who: 'Tom', en: 'Yes, I have. I have eaten ghormeh sabzi.', fa: 'بله. قرمه‌سبزی خورده‌ام.' },
      { who: 'Ali', en: 'Have you ever been to Isfahan?', fa: 'تا حالا اصفهان رفته‌ای؟' },
      { who: 'Tom', en: 'No, I have never been there, but I want to go.', fa: 'نه، هرگز آنجا نبوده‌ام، ولی می‌خواهم بروم.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'Have you ever travelled alone?', qFa: 'تا حالا تنها سفر کرده‌ای؟', model: 'Yes, I have. I have travelled to Shiraz alone. I have never travelled by plane, but I want to try.', modelFa: 'بله. تنها به شیراز سفر کرده‌ام. هرگز با هواپیما سفر نکرده‌ام، ولی می‌خواهم امتحان کنم.', skill: 'speaking' },
    { t: 'write', prompt: 'دو تجربه‌ی مثبت و یک تجربه‌ی منفی با ever/never بنویس.', minWords: 16, keywords: ['have', 'never', 'ever'], model: 'I have been to the north many times. I have tried many kinds of food. I have never been to another country.', modelFa: 'خیلی وقت‌ها به شمال رفته‌ام. غذاهای زیادی امتحان کرده‌ام. هرگز به کشور دیگری نرفته‌ام.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a2-11 ─────────────────────────── */
  { id: 'b1-11', unit: 'b1-u3', steps: [
    { t: 'info', html: '<p>حال کامل ۲: <b>just / already / yet</b> ⏱️</p><table><tr><th>کلمه</th><th>معنی</th><th>مثال</th></tr><tr><td>just</td><td>همین الان</td><td>I have just finished.</td></tr><tr><td>already</td><td>قبلاً، زودتر از انتظار</td><td>She has already left.</td></tr><tr><td>yet</td><td>هنوز (در منفی/سؤال)</td><td>Have you eaten yet?</td></tr></table><div class="tip">yet معمولاً آخر جمله می‌آید؛ just و already بین have و فعل می‌آیند.</div>' },
    { t: 'vocab', title: 'قیدهای حال کامل', items: [
      { w: 'just', fa: 'همین الان', pr: 'just', prFa: 'جاست', ipa: 'dʒʌst', emoji: '⚡' },
      { w: 'already', fa: 'قبلاً', pr: 'ol-RED-ee', prFa: 'اولردی', ipa: 'ɔːlˈredi', emoji: '✅' },
      { w: 'yet', fa: 'هنوز', pr: 'yet', prFa: 'یِت', ipa: 'jet', emoji: '⏳' },
      { w: 'finished', fa: 'تمام کرده', pr: 'FIN-isht', prFa: 'فینیشت', ipa: 'ˈfɪnɪʃt', emoji: '🏁' },
      { w: 'arrived', fa: 'رسیده', pr: 'ə-RAIVD', prFa: 'ارایود', ipa: 'əˈraɪvd', emoji: '🛬' },
      { w: 'eaten', fa: 'خورده', pr: 'EE-tən', prFa: 'ایتِن', ipa: 'ˈiːtn', emoji: '🍽️' }
    ] },
    { t: 'listen', say: 'I have just finished my homework.', q: 'تکالیفش را کِی تمام کرد؟', opts: ['همین الان', 'دیروز', 'فردا'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'She has ___ left the office.', q: 'کدوم درست است؟', opts: ['already', 'yet', 'ever'], a: 0, why: 'already یعنی زودتر از انتظار؛ در جمله‌ی مثبت.', skill: 'reading' },
    { t: 'fill', text: 'Have you finished your work ___?', a: 'yet', why: 'در سؤال با حال کامل: yet در آخر جمله.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «من همین الان ناهار خورده‌ام.»', a: 'I have just eaten lunch.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['They', 'have', 'already', 'arrived'], a: 'They have already arrived', fa: 'آن‌ها قبلاً رسیده‌اند.', skill: 'writing' },
    { t: 'match', pairs: [['just', 'همین الان'], ['already', 'قبلاً'], ['yet', 'هنوز'], ['finished', 'تمام کرده'], ['arrived', 'رسیده']], q: 'کلمه و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'Before the Party', text: 'Sara is getting ready for a party. She has already cleaned the house. She has just cooked dinner. Her brother has already bought the drinks. But the guests haven’t arrived yet. Sara is waiting for them.', fa: 'سارا برای مهمانی آماده می‌شود. خانه را قبلاً تمیز کرده است. همین الان شام پخته است. برادرش قبلاً نوشیدنی‌ها را خریده است. ولی مهمان‌ها هنوز نرسیده‌اند. سارا منتظر آن‌هاست.', questions: [
      { q: 'Has Sara cleaned the house?', opts: ['Yes, she has already cleaned it.', 'No, she hasn’t.', 'She is cleaning it now.'], a: 0 },
      { q: 'Have the guests arrived?', opts: ['No, not yet.', 'Yes, they have.', 'They are arriving tomorrow.'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Are you ready?', lines: [
      { who: 'Mina', en: 'Have you finished packing yet?', fa: 'هنوز چمدانت را نبسته‌ای؟' },
      { who: 'Omid', en: 'Yes, I have just finished.', fa: 'بله، همین الان تمام کردم.' },
      { who: 'Mina', en: 'Have you booked the taxi?', fa: 'تاکسی را رزرو کرده‌ای؟' },
      { who: 'Omid', en: 'I have already booked it.', fa: 'قبلاً رزرو کرده‌ام.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'What have you done today?', qFa: 'امروز چیکار کرده‌ای؟', model: 'I have already had breakfast and I have just finished my English lesson. I haven’t done my homework yet.', modelFa: 'صبحانه خورده‌ام و همین الان درس انگلیسی‌ام را تمام کرده‌ام. هنوز تکالیفم را انجام نداده‌ام.', skill: 'speaking' },
    { t: 'write', prompt: 'سه جمله با just / already / yet درباره‌ی کارهای امروزت بنویس.', minWords: 15, keywords: ['just', 'already', 'yet'], model: 'I have already eaten breakfast. I have just finished my work. I haven’t called my friend yet.', modelFa: 'صبحانه خورده‌ام. همین الان کارم را تمام کردم. هنوز به دوستم زنگ نزده‌ام.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a2-12 ─────────────────────────── */
  { id: 'b1-12', unit: 'b1-u3', steps: [
    { t: 'info', html: '<p>حال کامل ۳: <b>for / since</b> برای مدت زمان ⏳</p><table><tr><th>کلمه</th><th>کاربرد</th><th>مثال</th></tr><tr><td>for</td><td>مدت زمان</td><td>for three years</td></tr><tr><td>since</td><td>نقطه‌ی شروع</td><td>since 2020</td></tr></table><p><span class="say" data-say="I have lived here for five years.">I have lived here for five years.</span> · <span class="say" data-say="She has worked here since 2020.">She has worked here since 2020.</span></p><div class="tip">for + مدت (two days, a month) · since + نقطه‌ی شروع (Monday, 2020, last year).</div>' },
    { t: 'vocab', title: 'مدت زمان', items: [
      { w: 'for', fa: 'به مدت', pr: 'for', prFa: 'فور', ipa: 'fɔːr', emoji: '⏳' },
      { w: 'since', fa: 'از زمانِ', pr: 'sins', prFa: 'سینس', ipa: 'sɪns', emoji: '📍' },
      { w: 'lived', fa: 'زندگی کرده', pr: 'livd', prFa: 'لیود', ipa: 'lɪvd', emoji: '🏠' },
      { w: 'worked', fa: 'کار کرده', pr: 'wurkt', prFa: 'وُرکت', ipa: 'wɜːrkt', emoji: '💼' },
      { w: 'known', fa: 'شناخته', pr: 'nohn', prFa: 'نون', ipa: 'noʊn', emoji: '🤝' },
      { w: 'years', fa: 'سال‌ها', pr: 'yeerz', prFa: 'ییرز', ipa: 'jɪərz', emoji: '📆' }
    ] },
    { t: 'listen', say: 'I have lived here for five years.', q: 'چند سال اینجا زندگی کرده؟', opts: ['پنج سال', 'دو سال', 'ده سال'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'She has worked here ___ 2020.', q: 'کدوم درست است؟', opts: ['since', 'for', 'from'], a: 0, why: 'با سالِ شروع از since استفاده می‌کنیم.', skill: 'reading' },
    { t: 'fill', text: 'We have been friends ___ ten years.', a: 'for', why: 'ten years مدت زمان است، پس for.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «من از سال ۲۰۱۸ اینجا کار می‌کنم.»', a: 'I have worked here since 2018.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['They', 'have', 'known', 'each', 'other', 'for', 'years'], a: 'They have known each other for years', fa: 'آن‌ها سال‌هاست همدیگر را می‌شناسند.', skill: 'writing' },
    { t: 'match', pairs: [['for', 'مدت زمان'], ['since', 'نقطه‌ی شروع'], ['for two days', 'به مدت دو روز'], ['since Monday', 'از دوشنبه'], ['for a year', 'به مدت یک سال']], q: 'عبارت و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'Long-Time Friends', text: 'Ali and Reza have been friends for twelve years. They have known each other since school. Ali has lived in Tehran since 2015. Reza has worked in a bank for six years. They meet every Friday and talk about their lives.', fa: 'علی و رضا دوازده سال است دوست هستند. از زمان مدرسه همدیگر را می‌شناسند. علی از سال ۲۰۱۵ در تهران زندگی می‌کند. رضا شش سال است در بانک کار می‌کند. هر جمعه همدیگر را می‌بینند و درباره‌ی زندگی‌شان صحبت می‌کنند.', questions: [
      { q: 'How long have Ali and Reza been friends?', opts: ['For twelve years', 'For six years', 'Since 2015'], a: 0 },
      { q: 'Where has Reza worked?', opts: ['In a bank', 'In a school', 'In a shop'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'How long?', lines: [
      { who: 'Nina', en: 'How long have you lived in this city?', fa: 'چند وقت است در این شهر زندگی می‌کنی؟' },
      { who: 'Omid', en: 'I have lived here for eight years.', fa: 'هشت سال است اینجا زندگی می‌کنم.' },
      { who: 'Nina', en: 'And how long have you worked at the school?', fa: 'و چند وقت است در مدرسه کار می‌کنی؟' },
      { who: 'Omid', en: 'Since 2019.', fa: 'از سال ۲۰۱۹.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'How long have you studied English?', qFa: 'چند وقت است انگلیسی می‌خوانی؟', model: 'I have studied English for three years. I have known my teacher since last year.', modelFa: 'سه سال است انگلیسی می‌خوانم. معلمم را از سال پیش می‌شناسم.', skill: 'speaking' },
    { t: 'write', prompt: 'دو جمله با for و دو جمله با since درباره‌ی زندگی‌ات بنویس.', minWords: 16, keywords: ['for', 'since', 'have'], model: 'I have lived in this city for ten years. I have studied English for two years. I have known my best friend since school. I have worked here since 2021.', modelFa: 'ده سال است در این شهر زندگی می‌کنم. دو سال است انگلیسی می‌خوانم. بهترین دوستم را از زمان مدرسه می‌شناسم. از سال ۲۰۲۱ اینجا کار می‌کنم.', skill: 'writing' }
  ] }

  ]);
})();

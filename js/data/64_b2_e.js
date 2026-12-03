/* LingoLab — B1: reported speech & modals (b1-20 … b1-24) */
(function () {
  'use strict';
  const D = window.LL.Data;
  D.addLessons([

  /* ─────────────────────────── b1-20 ─────────────────────────── */
  { id: 'b2-20', unit: 'b2-u5', steps: [
    { t: 'info', html: '<p>گزارش گفتار ۳: دستور و درخواست 🗣️</p><table><tr><th>مستقیم</th><th>غیرمستقیم</th></tr><tr><td>“Close the door.”</td><td>She told me <b>to close</b> the door.</td></tr><tr><td>“Don’t be late.”</td><td>He told us <b>not to be</b> late.</td></tr><tr><td>“Can you help me?”</td><td>She asked me <b>to help</b> her.</td></tr></table><p><span class="say" data-say="The teacher told us to open our books.">The teacher told us to open our books.</span></p><div class="tip">tell + شخص + to… · ask + شخص + to… · برای منفی: not to + فعل.</div>' },
    { t: 'vocab', title: 'دستور و درخواست', items: [
      { w: 'tell', fa: 'گفتن (به کسی)', pr: 'tel', prFa: 'تل', ipa: 'tel', emoji: '🗣️' },
      { w: 'ask', fa: 'درخواست کردن', pr: 'ask', prFa: 'اسک', ipa: 'ɑːsk', emoji: '🙋' },
      { w: 'order', fa: 'دستور دادن', pr: 'OR-der', prFa: 'اردر', ipa: 'ˈɔːrdər', emoji: '📢' },
      { w: 'warn', fa: 'هشدار دادن', pr: 'worn', prFa: 'وُرن', ipa: 'wɔːrn', emoji: '⚠️' },
      { w: 'remind', fa: 'یادآوری کردن', pr: 'ri-MAIND', prFa: 'ریمایند', ipa: 'rɪˈmaɪnd', emoji: '🔔' },
      { w: 'polite', fa: 'مؤدب', pr: 'pə-LAIT', prFa: 'پُلایت', ipa: 'pəˈlaɪt', emoji: '🙏' }
    ] },
    { t: 'listen', say: 'The teacher told us to open our books.', q: 'معلم چه گفت؟', opts: ['کتاب‌ها را باز کنید', 'کتاب‌ها را ببندید', 'ساکت باشید'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'She told me ___ late.', q: 'کدوم درست است؟', opts: ['not to be', 'to not be', 'don’t be'], a: 0, why: 'گزارش دستور منفی: told me not to be.', skill: 'reading' },
    { t: 'fill', text: 'He asked me ___ (help) him with the bags.', a: 'to help', why: 'ask + شخص + to + فعل.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «او به من گفت زودتر بیایم.»', a: 'She told me to come earlier.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['The', 'doctor', 'told', 'him', 'to', 'rest'], a: 'The doctor told him to rest', fa: 'دکتر به او گفت استراحت کند.', skill: 'writing' },
    { t: 'match', pairs: [['told me to wait', 'به من گفت صبر کنم'], ['asked me to help', 'از من خواست کمک کنم'], ['told us not to go', 'به ما گفت نرویم'], ['warned me', 'به من هشدار داد'], ['reminded me', 'به من یادآوری کرد']], q: 'عبارت و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'Instructions from the Manager', text: 'On Monday the manager called a short meeting. She told us to arrive at eight on Wednesday. She asked us not to use our phones during the visit. She reminded us to bring our ID cards. She warned us that the client was very careful about time. Finally, she told me to send her the report by Tuesday evening.', fa: 'دوشنبه مدیر جلسه‌ی کوتاهی گذاشت. به ما گفت چهارشنبه ساعت هشت برسیم. از ما خواست در طول بازدید از گوشی استفاده نکنیم. یادآوری کرد کارت شناسایی بیاوریم. هشدار داد که مشتری خیلی به وقت حساس است. در نهایت به من گفت گزارش را تا سه‌شنبه شب برایش بفرستم.', questions: [
      { q: 'What time did the manager tell them to arrive?', opts: ['At eight', 'At nine', 'At seven'], a: 0 },
      { q: 'What did she ask them not to do?', opts: ['Use their phones', 'Bring ID cards', 'Send a report'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Passing on a message', lines: [
      { who: 'Nina', en: 'Did Mr Ahmadi call?', fa: 'آقای احمدی زنگ زد؟' },
      { who: 'Reza', en: 'Yes. He asked you to call him back.', fa: 'بله. از شما خواست به او زنگ بزنید.' },
      { who: 'Nina', en: 'Did he say anything else?', fa: 'چیز دیگری گفت؟' },
      { who: 'Reza', en: 'He told me not to forget the meeting on Friday.', fa: 'به من گفت جلسه‌ی جمعه را فراموش نکنم.' }
    ], role: 0, skill: 'speaking' },
    { t: 'speakq', q: 'Report three things someone told you this week.', qFa: 'سه چیزی را که این هفته کسی به تو گفت گزارش کن.', model: 'My mother told me to eat more fruit. My teacher asked us to finish the homework. My friend told me not to be late on Saturday.', modelFa: 'مادرم به من گفت میوه‌ی بیشتری بخورم. معلمم از ما خواست تکالیف را تمام کنیم. دوستم به من گفت شنبه دیر نکنم.', skill: 'speaking' },
    { t: 'write', prompt: 'سه دستور یا درخواست را به شکل غیرمستقیم بنویس (told / asked + to).', minWords: 18, keywords: ['told', 'asked', 'to'], model: 'My father told me to drive carefully. The nurse asked me to wait outside. My friend told me not to worry about the exam.', modelFa: 'پدرم به من گفت با احتیاط رانندگی کنم. پرستار از من خواست بیرون منتظر بمانم. دوستم به من گفت نگران امتحان نباشم.', skill: 'writing' }
  ] },

  /* ─────────────────────────── b1-21 ─────────────────────────── */
  { id: 'b2-21', unit: 'b2-u5', steps: [
    { t: 'info', html: '<p>say, tell, ask, speak, talk — کدام کدام؟ 🗨️</p><table><tr><th>فعل</th><th>ساختار</th><th>مثال</th></tr><tr><td>say</td><td>say + چیزی (بدون شخص)</td><td>She <b>said</b> hello.</td></tr><tr><td>tell</td><td>tell + شخص + چیزی</td><td>She <b>told me</b> a story.</td></tr><tr><td>ask</td><td>ask + شخص + سؤال</td><td>He <b>asked me</b> a question.</td></tr><tr><td>speak</td><td>speak + زبان / speak to</td><td>I <b>speak</b> English.</td></tr><tr><td>talk</td><td>talk to/with + شخص</td><td>We <b>talked</b> for an hour.</td></tr></table><p><span class="say" data-say="She told me she could speak three languages.">She told me she could speak three languages.</span></p><div class="tip">tell همیشه مفعول شخص می‌خواهد؛ say بدون شخص می‌آید: say something (to someone).</div>' },
    { t: 'vocab', title: 'فعل‌های گفتن', items: [
      { w: 'say', fa: 'گفتن (چیزی)', pr: 'say', prFa: 'سِی', ipa: 'seɪ', emoji: '💬' },
      { w: 'tell', fa: 'گفتن (به کسی)', pr: 'tel', prFa: 'تل', ipa: 'tel', emoji: '🗣️' },
      { w: 'speak', fa: 'صحبت کردن (زبان)', pr: 'speek', prFa: 'اسپیک', ipa: 'spiːk', emoji: '🌐' },
      { w: 'talk', fa: 'گفت‌وگو کردن', pr: 'tawk', prFa: 'تاک', ipa: 'tɔːk', emoji: '👥' },
      { w: 'explain', fa: 'توضیح دادن', pr: 'ik-SPLAYN', prFa: 'ایکسپلین', ipa: 'ɪkˈspleɪn', emoji: '📖' },
      { w: 'mention', fa: 'اشاره کردن', pr: 'MEN-shən', prFa: 'منشن', ipa: 'ˈmenʃn', emoji: '👉' }
    ] },
    { t: 'listen', say: 'She told me she could speak three languages.', q: 'چند زبان می‌توانست صحبت کند؟', opts: ['سه زبان', 'دو زبان', 'یک زبان'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'He ___ me that he was tired.', q: 'کدوم درست است؟', opts: ['told', 'said', 'spoke'], a: 0, why: 'tell + شخص + that: told me that…', skill: 'reading' },
    { t: 'fill', text: 'She ___ hello and left the room.', a: 'said', why: 'say + چیزی، بدون شخص: said hello.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «او به من گفت که انگلیسی صحبت می‌کند.»', a: 'He told me that he speaks English.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['We', 'talked', 'about', 'the', 'new', 'project'], a: 'We talked about the new project', fa: 'درباره‌ی پروژه‌ی جدید صحبت کردیم.', skill: 'writing' },
    { t: 'match', pairs: [['say', 'گفتن چیزی'], ['tell', 'گفتن به کسی'], ['speak', 'صحبت کردن (زبان)'], ['talk', 'گفت‌وگو کردن'], ['explain', 'توضیح دادن']], q: 'فعل و کاربرد را وصل کن', skill: 'reading' },
    { t: 'read', title: 'A Confusing Message', text: 'Sara said she would call me at six, but she didn’t. I asked her what happened. She told me her phone was broken. She explained that she had left it in a taxi. Then she said sorry and told me the whole story. We talked for an hour and I told her not to worry.', fa: 'سارا گفت ساعت شش به من زنگ می‌زند، ولی نزد. از او پرسیدم چه شد. به من گفت گوشی‌اش خراب بود. توضیح داد که آن را در تاکسی جا گذاشته است. بعد عذرخواهی کرد و کل ماجرا را گفت. یک ساعت صحبت کردیم و من به او گفتم نگران نباشد.', questions: [
      { q: 'What did Sara explain?', opts: ['She had left her phone in a taxi', 'She had lost her keys', 'She was busy at work'], a: 0 },
      { q: 'How long did they talk?', opts: ['For an hour', 'For ten minutes', 'All evening'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'What did she say?', lines: [
      { who: 'Ali', en: 'What did the doctor say?', fa: 'دکتر چی گفت؟' },
      { who: 'Mina', en: 'She said I should rest for two days.', fa: 'گفت باید دو روز استراحت کنم.' },
      { who: 'Ali', en: 'Did she tell you to take medicine?', fa: 'بهت گفت دارو بخوری؟' },
      { who: 'Mina', en: 'Yes, and she told me not to drink coffee.', fa: 'بله، و به من گفت قهوه نخورم.' }
    ], role: 0, skill: 'speaking' },
    { t: 'speakq', q: 'Tell me about a conversation you had today.', qFa: 'از مکالمه‌ای که امروز داشتی بگو.', model: 'My friend told me she had a new job. She said the office was near her house. We talked about her first day and I told her I was happy for her.', modelFa: 'دوستم به من گفت شغل جدیدی دارد. گفت دفترش نزدیک خانه‌اش است. درباره‌ی روز اولش صحبت کردیم و به او گفتم خوشحالم برایش.', skill: 'speaking' },
    { t: 'write', prompt: 'یک مکالمه‌ی کوتاه را با say، tell، ask و talk گزارش کن.', minWords: 20, keywords: ['said', 'told', 'asked'], model: 'My brother said he wanted a new bike. He told me his old bike was broken. I asked him how much it cost. We talked about it and I said I would help him.', modelFa: 'برادرم گفت دوچرخه‌ی جدید می‌خواهد. به من گفت دوچرخه‌ی قدیمی‌اش خراب است. از او پرسیدم چقدر هزینه دارد. درباره‌اش صحبت کردیم و گفتم کمکش می‌کنم.', skill: 'writing' }
  ] },

  /* ─────────────────────────── b1-22 ─────────────────────────── */
  { id: 'b2-22', unit: 'b2-u6', steps: [
    { t: 'info', html: '<p>حدس زدن با <b>must, can’t, might, may</b> 🔍</p><table><tr><th>ساختار</th><th>معنی</th><th>مثال</th></tr><tr><td>must be</td><td>حتماً هست</td><td>He <b>must be</b> tired.</td></tr><tr><td>can’t be</td><td>حتماً نیست</td><td>She <b>can’t be</b> at home.</td></tr><tr><td>might / may be</td><td>شاید باشد</td><td>It <b>might be</b> true.</td></tr></table><p><span class="say" data-say="The lights are off, so they must be asleep.">The lights are off, so they must be asleep.</span></p><div class="tip">must در این معنی «باید» دستوری نیست، بلکه حدس قوی است.</div>' },
    { t: 'vocab', title: 'حدس و گمان', items: [
      { w: 'must be', fa: 'حتماً هست', pr: 'must bee', prFa: 'مست بی', ipa: 'mʌst biː', emoji: '✅' },
      { w: 'can’t be', fa: 'حتماً نیست', pr: 'kant bee', prFa: 'کانت بی', ipa: 'kɑːnt biː', emoji: '❌' },
      { w: 'might be', fa: 'شاید باشد', pr: 'mait bee', prFa: 'مایت بی', ipa: 'maɪt biː', emoji: '❓' },
      { w: 'asleep', fa: 'خواب', pr: 'ə-SLEEP', prFa: 'اسلیپ', ipa: 'əˈsliːp', emoji: '😴' },
      { w: 'probably', fa: 'احتمالاً', pr: 'PROB-ə-blee', prFa: 'پرابِبی', ipa: 'ˈprɒbəbli', emoji: '📊' },
      { w: 'reason', fa: 'دلیل', pr: 'REE-zən', prFa: 'ریزِن', ipa: 'ˈriːzn', emoji: '🧠' }
    ] },
    { t: 'listen', say: 'The lights are off, so they must be asleep.', q: 'چه حدسی می‌زند؟', opts: ['حتماً خواب هستند', 'شاید بیرون باشند', 'حتماً خانه نیستند'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'He has three cars. He ___ be rich.', q: 'کدوم درست است؟', opts: ['must', 'can’t', 'might not'], a: 0, why: 'شاهد قوی: سه ماشین دارد → must be rich.', skill: 'reading' },
    { t: 'fill', text: 'She ___ be at work. It’s Sunday and her office is closed.', a: 'can’t', why: 'شاهد می‌گوید ممکن نیست → can’t be.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «شاید او در خانه باشد.»', a: 'She might be at home.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['They', 'must', 'be', 'very', 'happy'], a: 'They must be very happy', fa: 'آن‌ها حتماً خیلی خوشحال هستند.', skill: 'writing' },
    { t: 'match', pairs: [['must be', 'حتماً هست'], ['can’t be', 'حتماً نیست'], ['might be', 'شاید باشد'], ['probably', 'احتمالاً'], ['reason', 'دلیل']], q: 'عبارت و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'Who Took the Cake?', text: 'Someone took the cake from the kitchen. It can’t be the cat, because the door was closed. It might be my brother, but he was at school all day. It must be my sister, because she loves cake and she was home alone. She is probably hiding in her room now.', fa: 'یک نفر کیک را از آشپزخانه برداشته است. حتماً گربه نبوده، چون در بسته بود. شاید برادرم باشد، ولی تمام روز مدرسه بود. حتماً خواهرم است، چون عاشق کیک است و تنها خانه بود. احتمالاً الان در اتاقش پنهان شده است.', questions: [
      { q: 'Why can’t it be the cat?', opts: ['The door was closed', 'Cats don’t like cake', 'The cat was outside'], a: 0 },
      { q: 'Who must have taken the cake?', opts: ['The sister', 'The brother', 'The writer'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Where is she?', lines: [
      { who: 'Ali', en: 'Where is Sara? She isn’t answering.', fa: 'سارا کجاست؟ جواب نمی‌ده.' },
      { who: 'Nina', en: 'She might be in a meeting.', fa: 'شاید در جلسه باشد.' },
      { who: 'Ali', en: 'But it’s nine in the evening!', fa: 'ولی ساعت نه شب است!' },
      { who: 'Nina', en: 'Then she must be on her way home.', fa: 'پس حتماً در راه خانه است.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'Someone is knocking on the door at midnight. Who might it be?', qFa: 'نیمه‌شب کسی در می‌زند. شاید چه کسی باشد؟', model: 'It might be my neighbour. It can’t be the postman at this time. It must be someone who needs help.', modelFa: 'شاید همسایه‌ام باشد. در این ساعت حتماً پستچی نیست. حتماً کسی است که کمک لازم دارد.', skill: 'speaking' },
    { t: 'write', prompt: 'یک موقعیت بنویس و سه حدس با must / might / can’t بزن.', minWords: 18, keywords: ['must', 'might', 'can’t'], model: 'My phone is ringing, but I don’t know the number. It might be a wrong number. It can’t be my mother, because she is here. It must be the delivery man.', modelFa: 'گوشی‌ام زنگ می‌خورد، ولی شماره را نمی‌شناسم. شاید شماره‌ی اشتباه باشد. حتماً مادرم نیست، چون اینجاست. حتماً پیک است.', skill: 'writing' }
  ] },

  /* ─────────────────────────── b1-23 ─────────────────────────── */
  { id: 'b2-23', unit: 'b2-u6', steps: [
    { t: 'info', html: '<p><b>should have + V3</b>: کاری که بهتر بود انجام می‌دادی (پشیمانی) 😔</p><table><tr><th>جمله</th><th>معنی</th></tr><tr><td>You <b>should have told</b> me.</td><td>بهتر بود به من می‌گفتی.</td></tr><tr><td>I <b>shouldn’t have eaten</b> that.</td><td>بهتر بود آن را نمی‌خوردم.</td></tr></table><p><span class="say" data-say="I should have studied for the exam, but I went out.">I should have studied for the exam, but I went out.</span></p><div class="tip">should have همیشه درباره‌ی گذشته است و نتیجه‌ی آن دیگر قابل تغییر نیست.</div>' },
    { t: 'vocab', title: 'پشیمانی و نصیحت گذشته', items: [
      { w: 'should have', fa: 'بهتر بود', pr: 'shood hav', prFa: 'شود هَو', ipa: 'ʃʊd hæv', emoji: '😔' },
      { w: 'shouldn’t have', fa: 'بهتر بود نه', pr: 'SHOOD-ənt hav', prFa: 'شودِنت هَو', ipa: 'ˈʃʊdnt hæv', emoji: '🚫' },
      { w: 'advice', fa: 'نصیحت', pr: 'əd-VAIS', prFa: 'اَدوایس', ipa: 'ədˈvaɪs', emoji: '💬' },
      { w: 'waste', fa: 'هدر دادن', pr: 'wayst', prFa: 'وِیست', ipa: 'weɪst', emoji: '🗑️' },
      { w: 'prepare', fa: 'آماده شدن', pr: 'pri-PAIR', prFa: 'پریپِر', ipa: 'prɪˈpeər', emoji: '📝' },
      { w: 'careful', fa: 'مراقب', pr: 'KAIR-fəl', prFa: 'کِرِفُل', ipa: 'ˈkeəfl', emoji: '⚠️' }
    ] },
    { t: 'listen', say: 'I should have studied for the exam, but I went out.', q: 'چه اشتباهی کرد؟', opts: ['درس نخواند و بیرون رفت', 'امتحان را دیر شروع کرد', 'کتابش را گم کرد'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'You ___ have called me. I was worried.', q: 'کدوم درست است؟', opts: ['should', 'shouldn’t', 'must'], a: 0, why: 'بهتر بود زنگ می‌زدی → should have called.', skill: 'reading' },
    { t: 'fill', text: 'I ___ have bought that phone. It was too expensive.', a: 'shouldn’t', why: 'پشیمانی از خرید: shouldn’t have bought.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «بهتر بود زودتر می‌گفتی.»', a: 'You should have told me earlier.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['We', 'should', 'have', 'left', 'earlier'], a: 'We should have left earlier', fa: 'بهتر بود زودتر راه می‌افتادیم.', skill: 'writing' },
    { t: 'match', pairs: [['should have', 'بهتر بود'], ['shouldn’t have', 'بهتر بود نه'], ['waste', 'هدر دادن'], ['prepare', 'آماده شدن'], ['careful', 'مراقب']], q: 'عبارت و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'The Broken Laptop', text: 'Last week I dropped my laptop. I shouldn’t have carried it without a bag. I should have been more careful. Now the screen is broken and I should have bought insurance. My friend says I should have taken it to a repair shop earlier. It is an expensive lesson.', fa: 'هفته‌ی پیش لپ‌تاپم را انداختم. بهتر بود بدون کیف حملش نمی‌کردم. بهتر بود بیشتر مراقب می‌بودم. حالا صفحه‌اش شکسته و بهتر بود بیمه می‌خریدم. دوستم می‌گوید بهتر بود زودتر آن را به تعمیرگاه می‌بردم. درس گرانی است.', questions: [
      { q: 'What happened to the laptop?', opts: ['The screen broke', 'It was stolen', 'It got wet'], a: 0 },
      { q: 'What should the writer have bought?', opts: ['Insurance', 'A new laptop', 'A bigger bag'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'After the meeting', lines: [
      { who: 'Boss', en: 'The client was not happy with the report.', fa: 'مشتری از گزارش راضی نبود.' },
      { who: 'Sara', en: 'I know. I should have checked the numbers again.', fa: 'می‌دانم. بهتر بود دوباره اعداد را چک می‌کردم.' },
      { who: 'Boss', en: 'You should have asked for more time.', fa: 'بهتر بود وقت بیشتری می‌خواستی.' },
      { who: 'Sara', en: 'You’re right. I won’t make that mistake again.', fa: 'حق با شماست. دیگر آن اشتباه را نمی‌کنم.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'What should you have done last week?', qFa: 'هفته‌ی پیش بهتر بود چه کاری می‌کردی؟', model: 'I should have started my project earlier. I shouldn’t have stayed up so late. I should have asked my teacher for help.', modelFa: 'بهتر بود پروژه‌ام را زودتر شروع می‌کردم. بهتر بود این‌قدر دیر بیدار نمی‌ماندم. بهتر بود از معلمم کمک می‌خواستم.', skill: 'speaking' },
    { t: 'write', prompt: 'یک اشتباه گذشته را بنویس و با should have / shouldn’t have بگو بهتر بود چه می‌کردی.', minWords: 18, keywords: ['should have', 'shouldn’t have'], model: 'I forgot my friend’s birthday. I should have written it in my calendar. I shouldn’t have ignored her message. I should have called her in the morning.', modelFa: 'تولد دوستم را فراموش کردم. بهتر بود در تقویمم می‌نوشتم. بهتر بود پیامش را نادیده نمی‌گرفتم. بهتر بود صبح به او زنگ می‌زدم.', skill: 'writing' }
  ] },

  /* ─────────────────────────── b1-24 ─────────────────────────── */
  { id: 'b2-24', unit: 'b2-u6', steps: [
    { t: 'info', html: '<p><b>had to</b> و <b>needn’t have</b>: اجبار گذشته و کار بیهوده 🧾</p><table><tr><th>ساختار</th><th>معنی</th><th>مثال</th></tr><tr><td>had to</td><td>مجبور بود</td><td>I <b>had to</b> work late.</td></tr><tr><td>didn’t have to</td><td>لازم نبود</td><td>We <b>didn’t have to</b> pay.</td></tr><tr><td>needn’t have + V3</td><td>لازم نبود (ولی انجام شد)</td><td>You <b>needn’t have</b> cooked.</td></tr></table><p><span class="say" data-say="I had to take a taxi because I missed the bus.">I had to take a taxi because I missed the bus.</span></p><div class="tip">needn’t have یعنی کار انجام شد ولی لازم نبود؛ didn’t have to یعنی نمی‌دانستیم لازم است یا نه.</div>' },
    { t: 'vocab', title: 'اجبار و نیاز', items: [
      { w: 'had to', fa: 'مجبور بود', pr: 'had too', prFa: 'هَد تو', ipa: 'hæd tuː', emoji: '🧾' },
      { w: 'didn’t have to', fa: 'لازم نبود', pr: 'DID-ənt hav too', prFa: 'دیدِنت هَو تو', ipa: 'ˈdɪdnt hæv tuː', emoji: '🆓' },
      { w: 'needn’t have', fa: 'لازم نبود (ولی شد)', pr: 'NEED-ənt hav', prFa: 'نیدِنت هَو', ipa: 'ˈniːdnt hæv', emoji: '🙃' },
      { w: 'pay', fa: 'پرداخت کردن', pr: 'pay', prFa: 'پِی', ipa: 'peɪ', emoji: '💳' },
      { w: 'late', fa: 'دیر', pr: 'layt', prFa: 'لِیت', ipa: 'leɪt', emoji: '🕘' },
      { w: 'necessary', fa: 'ضروری', pr: 'NES-ə-sair-ee', prFa: 'نسِسِری', ipa: 'ˈnesəsəri', emoji: '❗' }
    ] },
    { t: 'listen', say: 'I had to take a taxi because I missed the bus.', q: 'چرا تاکسی گرفت؟', opts: ['اتوبوس را از دست داد', 'ماشینش خراب بود', 'دیر شده بود و پیاده رفت'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'We ___ wait for two hours at the airport.', q: 'کدوم درست است؟', opts: ['had to', 'must', 'have to'], a: 0, why: 'اجبار در گذشته: had to.', skill: 'reading' },
    { t: 'fill', text: 'You ___ have bought milk. We already had some.', a: 'needn’t', why: 'کار انجام شد ولی لازم نبود: needn’t have bought.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «دیروز مجبور شدم دیر کار کنم.»', a: 'I had to work late yesterday.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['They', 'didn’t', 'have', 'to', 'pay', 'for', 'the', 'tickets'], a: 'They didn’t have to pay for the tickets', fa: 'لازم نبود برای بلیت‌ها پول بدهند.', skill: 'writing' },
    { t: 'match', pairs: [['had to', 'مجبور بود'], ['didn’t have to', 'لازم نبود'], ['needn’t have', 'لازم نبود ولی شد'], ['pay', 'پرداخت کردن'], ['necessary', 'ضروری']], q: 'عبارت و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'A Long Journey', text: 'Last month I travelled to Tabriz for a job interview. The flight was cancelled, so I had to take a train. I had to leave at five in the morning and I didn’t have to pay for the ticket because the company paid. I needn’t have taken a big suitcase, because the trip was only two days. But everything went well and I got the job.', fa: 'ماه پیش برای مصاحبه‌ی کاری به تبریز رفتم. پرواز لغو شد، برای همین مجبور شدم قطار بگیرم. باید ساعت پنج صبح راه می‌افتادم و لازم نبود پول بلیت بدهم، چون شرکت پرداخت کرد. لازم نبود چمدان بزرگی بردارم، چون سفر فقط دو روز بود. ولی همه‌چیز خوب پیش رفت و کار را گرفتم.', questions: [
      { q: 'Why did the writer take a train?', opts: ['The flight was cancelled', 'The train was cheaper', 'The airport was closed'], a: 0 },
      { q: 'Did the writer pay for the ticket?', opts: ['No, the company paid', 'Yes, it was expensive', 'No, it was free for everyone'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'After the party', lines: [
      { who: 'Nina', en: 'You look tired. Did you have to work late?', fa: 'خسته به نظر می‌رسی. مجبور شدی دیر کار کنی؟' },
      { who: 'Reza', en: 'Yes, I had to finish a report.', fa: 'بله، مجبور شدم گزارشی را تمام کنم.' },
      { who: 'Nina', en: 'You needn’t have stayed. I could have helped.', fa: 'لازم نبود بمانی. می‌توانستم کمک کنم.' },
      { who: 'Reza', en: 'I know, but I didn’t want to trouble you.', fa: 'می‌دانم، ولی نمی‌خواستم زحمت بدهم.' }
    ], role: 0, skill: 'speaking' },
    { t: 'speakq', q: 'When did you have to do something difficult last year?', qFa: 'سال گذشته کِی مجبور شدی کار سختی انجام بدهی؟', model: 'Last year I had to move to a new city for work. I had to find a flat quickly. I didn’t have to buy new furniture because the flat had everything.', modelFa: 'سال گذشته مجبور شدم برای کار به شهر جدیدی بروم. باید سریع آپارتمان پیدا می‌کردم. لازم نبود مبلمان جدید بخرم، چون آپارتمان همه‌چیز داشت.', skill: 'speaking' },
    { t: 'write', prompt: 'سه جمله با had to و یک جمله با needn’t have درباره‌ی سفر یا کاری بنویس.', minWords: 18, keywords: ['had to', 'needn’t have'], model: 'Last week I had to travel to Isfahan. I had to leave at six. I didn’t have to pay for the hotel. I needn’t have taken my laptop, because I didn’t use it.', modelFa: 'هفته‌ی پیش مجبور شدم به اصفهان سفر کنم. باید ساعت شش راه می‌افتادم. لازم نبود پول هتل بدهم. لازم نبود لپ‌تاپم را ببرم، چون استفاده نکردم.', skill: 'writing' }
  ] }

  ]);
})();

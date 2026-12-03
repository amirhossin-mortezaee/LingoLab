/* LingoLab — A2 lessons: modals, gerunds & phrasal verbs (a2-17 … a2-24) */
(function () {
  'use strict';
  const D = window.LL.Data;
  D.addLessons([

  /* ─────────────────────────── a2-17 ─────────────────────────── */
  { id: 'b1-17', unit: 'b1-u4', steps: [
    { t: 'info', html: '<p><b>too</b> و <b>enough</b>: زیاد و کافی ⚖️</p><table><tr><th>ساختار</th><th>معنی</th><th>مثال</th></tr><tr><td>too + صفت</td><td>بیش از حد</td><td>This bag is <b>too</b> heavy.</td></tr><tr><td>صفت + enough</td><td>به‌اندازه‌ی کافی</td><td>He is old <b>enough</b> to drive.</td></tr><tr><td>not + صفت + enough</td><td>به‌اندازه‌ی کافی نه</td><td>The room isn’t big <b>enough</b>.</td></tr></table><p><span class="say" data-say="This coffee is too hot to drink.">This coffee is too hot to drink.</span></p><div class="tip">too منفی است («بیش از حد»)، ولی very فقط شدت را نشان می‌دهد: very hot = خیلی داغ.</div>' },
    { t: 'vocab', title: 'شدت و کفایت', items: [
      { w: 'too', fa: 'بیش از حد', pr: 'too', prFa: 'تو', ipa: 'tuː', emoji: '🔥' },
      { w: 'enough', fa: 'به‌اندازه‌ی کافی', pr: 'i-NUF', prFa: 'ایناف', ipa: 'ɪˈnʌf', emoji: '✅' },
      { w: 'heavy', fa: 'سنگین', pr: 'HEV-ee', prFa: 'هوی', ipa: 'ˈhevi', emoji: '🏋️' },
      { w: 'cheap', fa: 'ارزان', pr: 'cheep', prFa: 'چیپ', ipa: 'tʃiːp', emoji: '💵' },
      { w: 'comfortable', fa: 'راحت', pr: 'KUMF-tə-bəl', prFa: 'کامفتربل', ipa: 'ˈkʌmftəbl', emoji: '🛋️' },
      { w: 'crowded', fa: 'شلوغ', pr: 'KROW-did', prFa: 'کراودید', ipa: 'ˈkraʊdɪd', emoji: '👥' }
    ] },
    { t: 'listen', say: 'This coffee is too hot to drink.', q: 'مشکل قهوه چیست؟', opts: ['خیلی داغ است', 'خیلی سرد است', 'شیرین نیست'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'The shoes are ___ small for me.', q: 'کدوم درست است؟', opts: ['too', 'enough', 'very much'], a: 0, why: 'too + صفت یعنی بیش از حد: too small.', skill: 'reading' },
    { t: 'fill', text: 'He isn’t tall ___ to reach the shelf.', a: 'enough', why: 'صفت + enough: tall enough.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «این کیف خیلی سنگین است.»', a: 'This bag is too heavy.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['The', 'room', 'is', 'not', 'big', 'enough'], a: 'The room is not big enough', fa: 'اتاق به‌اندازه‌ی کافی بزرگ نیست.', skill: 'writing' },
    { t: 'match', pairs: [['too hot', 'خیلی داغ (بیش از حد)'], ['hot enough', 'به‌اندازه‌ی کافی داغ'], ['too expensive', 'بیش از حد گران'], ['cheap enough', 'به‌اندازه‌ی کافی ارزان']], q: 'عبارت و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'Finding a Flat', text: 'Ali is looking for a flat in the city. The first flat was very nice, but it was too expensive. The second one was cheap enough, but it was too small for his family. The third flat was big enough and the price was good. Ali decided to take it.', fa: 'علی دنبال آپارتمانی در شهر می‌گردد. آپارتمان اول خیلی قشنگ بود، ولی بیش از حد گران بود. دومی به‌اندازه‌ی کافی ارزان بود، ولی برای خانواده‌اش کوچک بود. آپارتمان سوم به‌اندازه‌ی کافی بزرگ بود و قیمتش خوب بود. علی تصمیم گرفت آن را بگیرد.', questions: [
      { q: 'Why didn’t Ali take the first flat?', opts: ['It was too expensive', 'It was too small', 'It was too old'], a: 0 },
      { q: 'Why was the third flat good?', opts: ['It was big enough and cheap', 'It was near his work', 'It had a garden'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'In a shop', lines: [
      { who: 'Assistant', en: 'Can I help you?', fa: 'کمکی می‌تونم بکنم؟' },
      { who: 'Nina', en: 'This jacket is too big. Do you have a smaller size?', fa: 'این کاپشن خیلی بزرگ است. سایز کوچک‌تر دارید؟' },
      { who: 'Assistant', en: 'Here you are. Is it big enough now?', fa: 'بفرمایید. حالا به‌اندازه‌ی کافی بزرگ است؟' },
      { who: 'Nina', en: 'Yes, it’s perfect. I’ll take it.', fa: 'بله، عالی است. همین را می‌خرم.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'Describe something in your home that is too big or too small.', qFa: 'چیزی در خانه‌ات را توصیف کن که خیلی بزرگ یا خیلی کوچک است.', model: 'My desk is too small for my computer and my books. I need a bigger one, but my room isn’t big enough.', modelFa: 'میز من برای کامپیوتر و کتاب‌هایم خیلی کوچک است. به میز بزرگ‌تری نیاز دارم، ولی اتاقم به‌اندازه‌ی کافی بزرگ نیست.', skill: 'speaking' },
    { t: 'write', prompt: 'سه جمله با too و enough درباره‌ی لباس‌ها یا وسایل خودت بنویس.', minWords: 15, keywords: ['too', 'enough'], model: 'My shoes are too small for me. My coat is warm enough for winter. This bag is too heavy to carry every day.', modelFa: 'کفش‌هایم برای من خیلی کوچک است. پالتوم برای زمستان به‌اندازه‌ی کافی گرم است. این کیف برای حمل هر روز خیلی سنگین است.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a2-18 ─────────────────────────── */
  { id: 'b1-18', unit: 'b1-u5', steps: [
    { t: 'info', html: '<p><b>should</b>: نصیحت و پیشنهاد 💡</p><p>should + فعل ساده (برای همه‌ی فاعل‌ها)</p><table><tr><th>جمله</th><th>معنی</th></tr><tr><td>You <b>should</b> see a doctor.</td><td>بهتر است دکتر بروی.</td></tr><tr><td>You <b>shouldn’t</b> eat so much sugar.</td><td>نباید این‌قدر شکر بخوری.</td></tr><tr><td><b>Should</b> I call her?</td><td>بهتر است به او زنگ بزنم؟</td></tr></table><div class="tip">should ملایم است؛ دستور نیست. برای دستور قوی‌تر از must استفاده می‌کنیم.</div>' },
    { t: 'vocab', title: 'سلامت و نصیحت', items: [
      { w: 'should', fa: 'بهتر است، باید', pr: 'shood', prFa: 'شود', ipa: 'ʃʊd', emoji: '💡' },
      { w: 'shouldn’t', fa: 'بهتر است نه', pr: 'SHOOD-ənt', prFa: 'شودِنت', ipa: 'ˈʃʊdnt', emoji: '🚫' },
      { w: 'advice', fa: 'نصیحت', pr: 'əd-VAIS', prFa: 'اَدوایس', ipa: 'ədˈvaɪs', emoji: '🗣️' },
      { w: 'doctor', fa: 'پزشک', pr: 'DOK-tər', prFa: 'داکتر', ipa: 'ˈdɒktər', emoji: '🩺' },
      { w: 'rest', fa: 'استراحت کردن', pr: 'rest', prFa: 'رست', ipa: 'rest', emoji: '😴' },
      { w: 'worry', fa: 'نگران بودن', pr: 'WUR-ee', prFa: 'وُری', ipa: 'ˈwʌri', emoji: '😟' }
    ] },
    { t: 'listen', say: 'You should see a doctor.', q: 'چه نصیحتی می‌کند؟', opts: ['بهتر است دکتر بروی', 'بهتر است استراحت کنی', 'بهتر است دارو بخوری'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'You ___ drink more water.', q: 'کدوم درست است؟', opts: ['should', 'shoulds', 'are should'], a: 0, why: 'should با همه‌ی فاعل‌ها بدون تغییر می‌آید.', skill: 'reading' },
    { t: 'fill', text: 'You ___ go to bed late. (منفی)', a: 'shouldn’t', why: 'منفی should می‌شود shouldn’t.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «بهتر است کمی استراحت کنی.»', a: 'You should rest a little.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['You', 'should', 'not', 'worry', 'about', 'it'], a: 'You should not worry about it', fa: 'بهتر است نگرانش نباشی.', skill: 'writing' },
    { t: 'match', pairs: [['should', 'بهتر است'], ['shouldn’t', 'بهتر است نه'], ['advice', 'نصیحت'], ['rest', 'استراحت'], ['worry', 'نگران بودن']], q: 'کلمه و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'A Bad Headache', text: 'Sara has a bad headache. She worked for ten hours yesterday and she didn’t drink any water. Her friend says, “You should go home and rest. You shouldn’t look at your computer for a long time. You should drink water and sleep early.” Sara takes her advice and feels better in the morning.', fa: 'سارا سردرد بدی دارد. دیروز ده ساعت کار کرد و هیچ آبی ننوشید. دوستش می‌گوید: «بهتر است بروی خانه و استراحت کنی. نباید مدت طولانی به کامپیوترت نگاه کنی. باید آب بخوری و زود بخوابی.» سارا نصیحت او را می‌پذیرد و صبح بهتر است.', questions: [
      { q: 'What is Sara’s problem?', opts: ['A bad headache', 'A broken leg', 'A cold'], a: 0 },
      { q: 'What should she do?', opts: ['Rest and drink water', 'Work more', 'Eat sugar'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Asking for advice', lines: [
      { who: 'Omid', en: 'I can’t sleep at night. What should I do?', fa: 'شب‌ها نمی‌تونم بخوابم. چیکار کنم؟' },
      { who: 'Mina', en: 'You should stop using your phone before bed.', fa: 'بهتر است قبل از خواب از گوشی استفاده نکنی.' },
      { who: 'Omid', en: 'Should I drink coffee at night?', fa: 'شب‌ها قهوه بخورم؟' },
      { who: 'Mina', en: 'No, you shouldn’t. Try warm milk instead.', fa: 'نه، نباید. به‌جایش شیر گرم امتحان کن.' }
    ], role: 0, skill: 'speaking' },
    { t: 'speakq', q: 'What should a person do to learn English faster?', qFa: 'برای یادگیری سریع‌تر انگلیسی چه کاری باید کرد؟', model: 'You should practise every day, even for ten minutes. You shouldn’t be afraid of mistakes. You should listen to English songs and speak with friends.', modelFa: 'باید هر روز تمرین کنی، حتی ده دقیقه. نباید از اشتباه بترسی. باید به آهنگ‌های انگلیسی گوش بدهی و با دوستان صحبت کنی.', skill: 'speaking' },
    { t: 'write', prompt: 'به یک دوست که همیشه خسته است سه نصیحت با should / shouldn’t بنویس.', minWords: 15, keywords: ['should', 'shouldn’t'], model: 'You should sleep eight hours every night. You shouldn’t work after ten. You should take a short walk every day.', modelFa: 'باید هر شب هشت ساعت بخوابی. نباید بعد از ده کار کنی. باید هر روز کمی قدم بزنی.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a2-19 ─────────────────────────── */
  { id: 'b1-19', unit: 'b1-u5', steps: [
    { t: 'info', html: '<p><b>must</b>: قانون و اجبار قوی ⛔</p><table><tr><th>جمله</th><th>معنی</th></tr><tr><td>You <b>must</b> wear a seat belt.</td><td>باید کمربند ببندی.</td></tr><tr><td>You <b>mustn’t</b> smoke here.</td><td>اینجا نباید سیگار بکشی.</td></tr></table><p><span class="say" data-say="Passengers must show their tickets.">Passengers must show their tickets.</span></p><div class="tip">mustn’t یعنی «ممنوع است»، نه «لازم نیست». برای «لازم نیست» از don’t have to استفاده کن.</div>' },
    { t: 'vocab', title: 'قانون‌ها', items: [
      { w: 'must', fa: 'باید (اجبار)', pr: 'must', prFa: 'مست', ipa: 'mʌst', emoji: '⛔' },
      { w: 'mustn’t', fa: 'نباید (ممنوع)', pr: 'MUS-ənt', prFa: 'ماسِنت', ipa: 'ˈmʌsnt', emoji: '🚷' },
      { w: 'ticket', fa: 'بلیت', pr: 'TIK-it', prFa: 'تیکِت', ipa: 'ˈtɪkɪt', emoji: '🎫' },
      { w: 'seat belt', fa: 'کمربند ایمنی', pr: 'SEET belt', prFa: 'سیت بلت', ipa: 'ˈsiːt belt', emoji: '🚗' },
      { w: 'rule', fa: 'قانون', pr: 'rool', prFa: 'رول', ipa: 'ruːl', emoji: '📜' },
      { w: 'allowed', fa: 'مجاز', pr: 'ə-LOWD', prFa: 'الاود', ipa: 'əˈlaʊd', emoji: '✅' }
    ] },
    { t: 'listen', say: 'Passengers must show their tickets.', q: 'مسافران چه کاری باید بکنند؟', opts: ['بلیت نشان بدهند', 'ساکت باشند', 'بنشینند'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'You ___ smoke in the hospital.', q: 'کدوم درست است؟', opts: ['mustn’t', 'don’t must', 'not must'], a: 0, why: 'ممنوعیت با mustn’t بیان می‌شود.', skill: 'reading' },
    { t: 'fill', text: 'Students ___ turn off their phones during the exam.', a: 'must', why: 'قانون قوی: must + فعل ساده.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «اینجا نباید عکس بگیری.»', a: 'You mustn’t take photos here.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['We', 'must', 'wear', 'a', 'seat', 'belt'], a: 'We must wear a seat belt', fa: 'باید کمربند ایمنی ببندیم.', skill: 'writing' },
    { t: 'match', pairs: [['must', 'باید'], ['mustn’t', 'نباید (ممنوع)'], ['rule', 'قانون'], ['seat belt', 'کمربند ایمنی'], ['allowed', 'مجاز']], q: 'کلمه و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'Library Rules', text: 'Welcome to the city library. Visitors must be quiet in the reading room. You mustn’t eat or drink near the books. You must show your card at the door. You can use the computers for one hour. You mustn’t take books home without a card.', fa: 'به کتابخانه‌ی شهر خوش آمدید. بازدیدکنندگان باید در سالن مطالعه ساکت باشند. نباید نزدیک کتاب‌ها غذا یا نوشیدنی بخورند. باید کارت خود را دم در نشان دهند. می‌توانند یک ساعت از کامپیوترها استفاده کنند. بدون کارت نباید کتاب به خانه ببرند.', questions: [
      { q: 'What must visitors do at the door?', opts: ['Show their card', 'Pay money', 'Leave their bags'], a: 0 },
      { q: 'What mustn’t they do near the books?', opts: ['Eat or drink', 'Talk quietly', 'Read'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'At the museum', lines: [
      { who: 'Guard', en: 'Excuse me, you mustn’t touch the paintings.', fa: 'ببخشید، نباید به تابلوها دست بزنید.' },
      { who: 'Tom', en: 'Oh, sorry. Can I take photos?', fa: 'اوه، ببخشید. می‌تونم عکس بگیرم؟' },
      { who: 'Guard', en: 'Yes, but you mustn’t use a flash.', fa: 'بله، ولی نباید از فلاش استفاده کنید.' },
      { who: 'Tom', en: 'Understood. Thank you.', fa: 'متوجه شدم. ممنون.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'What are three rules at your school or workplace?', qFa: 'سه قانون مدرسه یا محل کارت چیست؟', model: 'We must arrive on time. We mustn’t use our phones in meetings. We must wear a uniform.', modelFa: 'باید سر وقت برسیم. نباید در جلسات از گوشی استفاده کنیم. باید یونیفرم بپوشیم.', skill: 'speaking' },
    { t: 'write', prompt: 'سه قانون برای یک مکان عمومی (کتابخانه، پارک یا بیمارستان) با must / mustn’t بنویس.', minWords: 15, keywords: ['must', 'mustn’t'], model: 'In the park you must keep your dog on a lead. You mustn’t throw rubbish on the grass. You mustn’t make a fire.', modelFa: 'در پارک باید سگت را با قلاده نگه داری. نباید زباله روی چمن بیندازی. نباید آتش روشن کنی.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a2-20 ─────────────────────────── */
  { id: 'b1-20', unit: 'b1-u5', steps: [
    { t: 'info', html: '<p><b>have to</b>: اجبار بیرونی 🕒</p><table><tr><th>فاعل</th><th>ساختار</th></tr><tr><td>I / you / we / they</td><td>have to + فعل</td></tr><tr><td>he / she / it</td><td>has to + فعل</td></tr></table><p><span class="say" data-say="I have to work on Saturday.">I have to work on Saturday.</span></p><p>منفی: don’t have to = لازم نیست (نه ممنوع).</p><div class="tip">must بیشتر تصمیم خودت است؛ have to قانون بیرونی (کار، مدرسه، خانواده).</div>' },
    { t: 'vocab', title: 'کار و اجبار', items: [
      { w: 'have to', fa: 'باید (اجبار بیرونی)', pr: 'hav too', prFa: 'هَو تو', ipa: 'hæv tuː', emoji: '🕒' },
      { w: 'has to', fa: 'باید (برای he/she)', pr: 'haz too', prFa: 'هَز تو', ipa: 'hæz tuː', emoji: '👤' },
      { w: 'overtime', fa: 'اضافه‌کاری', pr: 'OH-ver-time', prFa: 'اوورتایم', ipa: 'ˈəʊvətaɪm', emoji: '⏰' },
      { w: 'early', fa: 'زود', pr: 'UR-lee', prFa: 'ارلی', ipa: 'ˈɜːrli', emoji: '🌅' },
      { w: 'uniform', fa: 'یونیفرم', pr: 'YOO-ni-form', prFa: 'یونیفرم', ipa: 'ˈjuːnɪfɔːrm', emoji: '👔' },
      { w: 'deadline', fa: 'مهلت', pr: 'DED-line', prFa: 'ددلاین', ipa: 'ˈdedlaɪn', emoji: '📅' }
    ] },
    { t: 'listen', say: 'I have to work on Saturday.', q: 'شنبه چه کاری باید بکند؟', opts: ['کار کند', 'استراحت کند', 'سفر کند'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'She ___ wear a uniform at work.', q: 'کدوم درست است؟', opts: ['has to', 'have to', 'haves to'], a: 0, why: 'با she از has to استفاده می‌کنیم.', skill: 'reading' },
    { t: 'fill', text: 'We ___ finish the project by Friday.', a: 'have to', why: 'با we فعل have to می‌آید.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «او باید زود بیدار شود.»', a: 'He has to get up early.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['You', 'don’t', 'have', 'to', 'come', 'today'], a: 'You don’t have to come today', fa: 'لازم نیست امروز بیایی.', skill: 'writing' },
    { t: 'match', pairs: [['have to', 'باید (اجبار بیرونی)'], ['don’t have to', 'لازم نیست'], ['mustn’t', 'نباید'], ['deadline', 'مهلت'], ['overtime', 'اضافه‌کاری']], q: 'عبارت و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'A Busy Job', text: 'Reza works in a bank. He has to start at eight every morning. He has to wear a white shirt. On Mondays he has to stay until seven because there is a meeting. He doesn’t have to work on Fridays. He likes his job, but the deadline for the monthly report is always hard.', fa: 'رضا در بانک کار می‌کند. باید هر صبح ساعت هشت شروع کند. باید پیراهن سفید بپوشد. دوشنبه‌ها باید تا هفت بماند، چون جلسه هست. جمعه‌ها لازم نیست کار کند. شغلش را دوست دارد، ولی مهلت گزارش ماهانه همیشه سخت است.', questions: [
      { q: 'What time does Reza have to start?', opts: ['At eight', 'At seven', 'At nine'], a: 0 },
      { q: 'Does he have to work on Fridays?', opts: ['No, he doesn’t', 'Yes, he does', 'Only in the morning'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Can you come?', lines: [
      { who: 'Sara', en: 'Can you come to the party tonight?', fa: 'امشب می‌تونی به مهمانی بیای؟' },
      { who: 'Ali', en: 'I’m sorry, I have to finish a report.', fa: 'متأسفم، باید یک گزارش را تمام کنم.' },
      { who: 'Sara', en: 'Do you have to work tomorrow too?', fa: 'فردا هم باید کار کنی؟' },
      { who: 'Ali', en: 'No, I don’t. I’ll see you tomorrow.', fa: 'نه، لازم نیست. فردا می‌بینمت.' }
    ], role: 0, skill: 'speaking' },
    { t: 'speakq', q: 'What do you have to do this week?', qFa: 'این هفته چه کارهایی باید انجام بدهی؟', model: 'I have to study for my exam. I have to help my mother at home. I don’t have to work on Thursday.', modelFa: 'باید برای امتحانم درس بخوانم. باید در خانه به مادرم کمک کنم. پنجشنبه لازم نیست کار کنم.', skill: 'speaking' },
    { t: 'write', prompt: 'سه کاری که این هفته مجبور هستی انجام بدهی و یک کاری که لازم نیست، بنویس.', minWords: 16, keywords: ['have to', 'has to', 'don’t have to'], model: 'I have to finish my homework. My sister has to go to the dentist. We have to clean the house. I don’t have to work on Friday.', modelFa: 'باید تکالیفم را تمام کنم. خواهرم باید به دندان‌پزشک برود. باید خانه را تمیز کنیم. جمعه لازم نیست کار کنم.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a2-21 ─────────────────────────── */
  { id: 'b1-21', unit: 'b1-u5', steps: [
    { t: 'info', html: '<p><b>could</b>: توانایی در گذشته و درخواست مؤدبانه 🕰️</p><table><tr><th>کاربرد</th><th>مثال</th></tr><tr><td>توانایی گذشته</td><td>I <b>could</b> swim when I was five.</td></tr><tr><td>درخواست مؤدبانه</td><td><b>Could</b> you help me, please?</td></tr><tr><td>منفی گذشته</td><td>He <b>couldn’t</b> come yesterday.</td></tr></table><div class="tip">could شکل گذشته‌ی can است، ولی در درخواست مؤدبانه‌تر از can است.</div>' },
    { t: 'vocab', title: 'توانایی و درخواست', items: [
      { w: 'could', fa: 'می‌توانست / می‌شود', pr: 'kood', prFa: 'کود', ipa: 'kʊd', emoji: '🕰️' },
      { w: 'couldn’t', fa: 'نمی‌توانست', pr: 'KOOD-ənt', prFa: 'کودِنت', ipa: 'ˈkʊdnt', emoji: '🚫' },
      { w: 'swim', fa: 'شنا کردن', pr: 'swim', prFa: 'سویم', ipa: 'swɪm', emoji: '🏊' },
      { w: 'polite', fa: 'مؤدب', pr: 'pə-LAIT', prFa: 'پُلایت', ipa: 'pəˈlaɪt', emoji: '🙏' },
      { w: 'favour', fa: 'لطف', pr: 'FAY-ver', prFa: 'فيوِر', ipa: 'ˈfeɪvər', emoji: '🤝' },
      { w: 'borrow', fa: 'قرض گرفتن', pr: 'BOR-oh', prFa: 'بارو', ipa: 'ˈbɒrəʊ', emoji: '📚' }
    ] },
    { t: 'listen', say: 'Could you help me, please?', q: 'چه درخواستی می‌کند؟', opts: ['درخواست کمک مؤدبانه', 'پیشنهاد کمک', 'رد کردن کمک'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'I ___ read when I was four.', q: 'کدوم درست است؟', opts: ['could', 'can', 'could to'], a: 0, why: 'توانایی در گذشته با could بیان می‌شود.', skill: 'reading' },
    { t: 'fill', text: '___ you open the window, please?', a: 'Could', why: 'درخواست مؤدبانه با Could you…?', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «می‌توانی کمی آب به من بدهی؟»', a: 'Could you give me some water?', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['He', 'couldn’t', 'come', 'to', 'the', 'party'], a: 'He couldn’t come to the party', fa: 'او نمی‌توانست به مهمانی بیاید.', skill: 'writing' },
    { t: 'match', pairs: [['could', 'می‌توانست'], ['couldn’t', 'نمی‌توانست'], ['borrow', 'قرض گرفتن'], ['favour', 'لطف'], ['polite', 'مؤدب']], q: 'کلمه و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'When I Was a Child', text: 'When I was a child, I could ride a bike but I couldn’t swim. My sister could swim very well. She could also speak two languages. We didn’t have a computer, so we played outside every day. Now I can swim, but I still can’t ride a bike very well.', fa: 'وقتی بچه بودم می‌توانستم دوچرخه سواری کنم، ولی نمی‌توانستم شنا کنم. خواهرم خیلی خوب شنا می‌کرد. می‌توانست دو زبان هم صحبت کند. کامپیوتر نداشتیم، برای همین هر روز بیرون بازی می‌کردیم. حالا می‌توانم شنا کنم، ولی هنوز خوب دوچرخه سواری نمی‌کنم.', questions: [
      { q: 'What could the writer do as a child?', opts: ['Ride a bike', 'Swim', 'Speak two languages'], a: 0 },
      { q: 'What couldn’t the writer do?', opts: ['Swim', 'Ride a bike', 'Play outside'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Asking a favour', lines: [
      { who: 'Nina', en: 'Could I borrow your pen, please?', fa: 'می‌تونم خودکارت را قرض بگیرم؟' },
      { who: 'Omid', en: 'Of course. Here you are.', fa: 'البته. بفرمایید.' },
      { who: 'Nina', en: 'Could you also close the door?', fa: 'می‌شه در را هم ببندی؟' },
      { who: 'Omid', en: 'Sure, no problem.', fa: 'حتماً، مشکلی نیست.' }
    ], role: 0, skill: 'speaking' },
    { t: 'speakq', q: 'What could you do when you were ten?', qFa: 'وقتی ده ساله بودی چه کارهایی می‌توانستی بکنی؟', model: 'I could ride a bike and play football. I couldn’t cook, but I could make a sandwich. I could also sing English songs.', modelFa: 'می‌توانستم دوچرخه سواری کنم و فوتبال بازی کنم. نمی‌توانستم آشپزی کنم، ولی می‌توانستم ساندویچ درست کنم. می‌توانستم آهنگ‌های انگلیسی هم بخوانم.', skill: 'speaking' },
    { t: 'write', prompt: 'سه توانایی و یک ناتوانی خودت در کودکی را با could / couldn’t بنویس.', minWords: 15, keywords: ['could', 'couldn’t'], model: 'I could run very fast when I was young. I could draw animals. I couldn’t speak English at all. Now I can speak a little.', modelFa: 'وقتی جوان بودم می‌توانستم خیلی سریع بدوم. می‌توانستم حیوانات بکشم. اصلاً نمی‌توانستم انگلیسی صحبت کنم. حالا کمی می‌توانم.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a2-22 ─────────────────────────── */
  { id: 'b1-22', unit: 'b1-u6', steps: [
    { t: 'info', html: '<p>gerund یا infinitive؟ 🧩</p><table><tr><th>ساختار</th><th>فعل‌ها</th></tr><tr><td>فعل + ing</td><td>enjoy, like, love, hate, finish, stop</td></tr><tr><td>فعل + to</td><td>want, need, decide, hope, plan, try</td></tr></table><p><span class="say" data-say="I enjoy reading books, but I want to watch a film tonight.">I enjoy reading books, but I want to watch a film tonight.</span></p><div class="tip">بعد از حرف اضافه هم ing می‌آید: I’m good at cooking.</div>' },
    { t: 'vocab', title: 'فعل‌های دوست‌داشتن و تصمیم', items: [
      { w: 'enjoy', fa: 'لذت بردن', pr: 'in-JOI', prFa: 'اینجوی', ipa: 'ɪnˈdʒɔɪ', emoji: '😊' },
      { w: 'finish', fa: 'تمام کردن', pr: 'FIN-ish', prFa: 'فینیش', ipa: 'ˈfɪnɪʃ', emoji: '🏁' },
      { w: 'decide', fa: 'تصمیم گرفتن', pr: 'di-SAID', prFa: 'دیساید', ipa: 'dɪˈsaɪd', emoji: '🤔' },
      { w: 'hope', fa: 'امیدوار بودن', pr: 'hohp', prFa: 'هوپ', ipa: 'həʊp', emoji: '🌟' },
      { w: 'plan', fa: 'برنامه‌ریزی کردن', pr: 'plan', prFa: 'پلَن', ipa: 'plæn', emoji: '🗒️' },
      { w: 'hate', fa: 'متنفر بودن', pr: 'hayt', prFa: 'هِیت', ipa: 'heɪt', emoji: '😖' }
    ] },
    { t: 'listen', say: 'I enjoy reading books, but I want to watch a film tonight.', q: 'چه چیزی را دوست دارد؟', opts: ['کتاب خواندن', 'فیلم دیدن', 'بازی کردن'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'She wants ___ a new phone.', q: 'کدوم درست است؟', opts: ['to buy', 'buying', 'buy'], a: 0, why: 'بعد از want فعل با to می‌آید.', skill: 'reading' },
    { t: 'fill', text: 'I enjoy ___ (cook) with my mother.', a: 'cooking', why: 'بعد از enjoy فعل + ing می‌آید.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «او تصمیم گرفت انگلیسی بخواند.»', a: 'She decided to study English.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['They', 'hope', 'to', 'visit', 'us', 'soon'], a: 'They hope to visit us soon', fa: 'آن‌ها امیدوارند به‌زودی ما را ببینند.', skill: 'writing' },
    { t: 'match', pairs: [['enjoy', 'لذت بردن'], ['decide', 'تصمیم گرفتن'], ['finish', 'تمام کردن'], ['hope', 'امیدوار بودن'], ['hate', 'متنفر بودن']], q: 'کلمه و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'My Free Time', text: 'In my free time I enjoy listening to music and cooking. I don’t like watching TV, but I love reading. Last week I decided to learn the guitar. I hope to play a song for my family next month. I hate being late, so I always start my practice early.', fa: 'در وقت آزادم از گوش دادن به موسیقی و آشپزی لذت می‌برم. تلویزیون تماشا کردن را دوست ندارم، ولی عاشق خواندنم. هفته‌ی پیش تصمیم گرفتم گیتار یاد بگیرم. امیدوارم ماه آینده آهنگی برای خانواده‌ام بنوازم. از دیر رسیدن متنفرم، برای همین همیشه تمرینم را زود شروع می‌کنم.', questions: [
      { q: 'What does the writer enjoy?', opts: ['Music and cooking', 'TV and games', 'Running'], a: 0 },
      { q: 'What did the writer decide to do?', opts: ['Learn the guitar', 'Buy a TV', 'Write a book'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Weekend ideas', lines: [
      { who: 'Sara', en: 'What do you want to do this weekend?', fa: 'این آخر هفته چی‌کار می‌خواهی بکنی؟' },
      { who: 'Ali', en: 'I’d like to go hiking. I enjoy being outside.', fa: 'دوست دارم بروم کوه‌پیمایی. از بیرون بودن لذت می‌برم.' },
      { who: 'Sara', en: 'I hate walking in the heat. Can we go swimming?', fa: 'از راه رفتن در گرما متنفرم. می‌تونیم بریم شنا؟' },
      { who: 'Ali', en: 'Sure. I hope to be at the pool by nine.', fa: 'حتماً. امیدوارم ساعت نه در استخر باشم.' }
    ], role: 0, skill: 'speaking' },
    { t: 'speakq', q: 'What do you enjoy doing in your free time?', qFa: 'در وقت آزادت از چه کاری لذت می‌بری؟', model: 'I enjoy watching films and walking in the park. I want to learn photography this year. I don’t like cooking very much.', modelFa: 'از دیدن فیلم و قدم زدن در پارک لذت می‌برم. امسال می‌خواهم عکاسی یاد بگیرم. زیاد آشپزی را دوست ندارم.', skill: 'speaking' },
    { t: 'write', prompt: 'سه چیز که از آن لذت می‌بری و دو کار که می‌خواهی انجام بدهی بنویس (ing و to).', minWords: 18, keywords: ['enjoy', 'want', 'to'], model: 'I enjoy playing football with my friends. I love listening to music. I want to travel to Japan one day. I hope to learn Japanese.', modelFa: 'از فوتبال بازی کردن با دوستانم لذت می‌برم. عاشق گوش دادن به موسیقی هستم. می‌خواهم روزی به ژاپن سفر کنم. امیدوارم ژاپنی یاد بگیرم.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a2-23 ─────────────────────────── */
  { id: 'b1-23', unit: 'b1-u6', steps: [
    { t: 'info', html: '<p>افعال عبارتی ۱: فعل + حرف اضافه = معنی جدید 🔗</p><table><tr><th>عبارت</th><th>معنی</th></tr><tr><td>get up</td><td>بیدار شدن از خواب</td></tr><tr><td>turn on / off</td><td>روشن / خاموش کردن</td></tr><tr><td>look for</td><td>جست‌وجو کردن</td></tr><tr><td>give up</td><td>رها کردن، تسلیم شدن</td></tr><tr><td>look after</td><td>مراقبت کردن</td></tr></table><p><span class="say" data-say="I get up at seven and turn on the radio.">I get up at seven and turn on the radio.</span></p><div class="tip">معنی فعل عبارتی را نمی‌شود از کلمه‌هایش حدس زد؛ آن را کامل حفظ کن.</div>' },
    { t: 'vocab', title: 'افعال عبارتی روزمره', items: [
      { w: 'get up', fa: 'از خواب بیدار شدن', pr: 'get up', prFa: 'گت آپ', ipa: 'ɡet ʌp', emoji: '⏰' },
      { w: 'turn on', fa: 'روشن کردن', pr: 'turn on', prFa: 'تُرن آن', ipa: 'tɜːrn ɒn', emoji: '💡' },
      { w: 'turn off', fa: 'خاموش کردن', pr: 'turn off', prFa: 'تُرن آف', ipa: 'tɜːrn ɒf', emoji: '🌑' },
      { w: 'look for', fa: 'دنبال چیزی گشتن', pr: 'look for', prFa: 'لوک فور', ipa: 'lʊk fɔːr', emoji: '🔍' },
      { w: 'give up', fa: 'تسلیم شدن', pr: 'giv up', prFa: 'گیو آپ', ipa: 'ɡɪv ʌp', emoji: '🏳️' },
      { w: 'look after', fa: 'مراقبت کردن', pr: 'look AF-ter', prFa: 'لوک افتر', ipa: 'lʊk ˈɑːftər', emoji: '🧑‍🍼' }
    ] },
    { t: 'listen', say: 'I get up at seven and turn on the radio.', q: 'اول چه کاری می‌کند؟', opts: ['بیدار می‌شود', 'رادیو را خاموش می‌کند', 'دنبال چیزی می‌گردد'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'Can you ___ the light? It’s dark.', q: 'کدوم درست است؟', opts: ['turn on', 'turn off', 'give up'], a: 0, why: 'وقتی تاریک است چراغ را روشن می‌کنیم: turn on.', skill: 'reading' },
    { t: 'fill', text: 'I’m ___ for my keys. Have you seen them?', a: 'looking', why: 'look for یعنی جست‌وجو کردن؛ حال استمراری: looking.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «او از سگش مراقبت می‌کند.»', a: 'She looks after her dog.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['Don’t', 'give', 'up', 'so', 'easily'], a: 'Don’t give up so easily', fa: 'این‌قدر راحت تسلیم نشو.', skill: 'writing' },
    { t: 'match', pairs: [['get up', 'بیدار شدن'], ['turn on', 'روشن کردن'], ['turn off', 'خاموش کردن'], ['look for', 'جست‌وجو کردن'], ['give up', 'تسلیم شدن']], q: 'عبارت و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'A Normal Morning', text: 'I get up at seven every day. First I turn on the kettle and make tea. Then I look for my keys, because I always lose them. My sister looks after our cat while I make breakfast. Sometimes I want to give up my early run, but I never do. It is a good start to the day.', fa: 'هر روز ساعت هفت بیدار می‌شوم. اول کتری را روشن می‌کنم و چای درست می‌کنم. بعد دنبال کلیدهایم می‌گردم، چون همیشه گمشان می‌کنم. خواهرم وقتی صبحانه درست می‌کنم از گربه‌مان مراقبت می‌کند. گاهی می‌خواهم دویدن صبحگاهی‌ام را رها کنم، ولی هرگز این کار را نمی‌کنم. شروع خوبی برای روز است.', questions: [
      { q: 'What does the writer do first?', opts: ['Makes tea', 'Looks for keys', 'Goes running'], a: 0 },
      { q: 'Who looks after the cat?', opts: ['The sister', 'The writer', 'The mother'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Before going out', lines: [
      { who: 'Mina', en: 'Are you ready? The taxi is here.', fa: 'آماده‌ای؟ تاکسی رسیده.' },
      { who: 'Omid', en: 'Wait, I’m looking for my phone.', fa: 'صبر کن، دنبال گوشی‌ام می‌گردم.' },
      { who: 'Mina', en: 'It’s on the table. Turn off the TV, please.', fa: 'روی میز است. لطفاً تلویزیون را خاموش کن.' },
      { who: 'Omid', en: 'OK, I’m coming. Don’t give up on me!', fa: 'باشه، دارم می‌آیم. از من ناامید نشو!' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'Describe your morning routine with three phrasal verbs.', qFa: 'روتین صبحگاهی‌ات را با سه فعل عبارتی توصیف کن.', model: 'I get up at six. I turn on the news and look after my little brother. I never give up my morning walk.', modelFa: 'ساعت شش بیدار می‌شوم. اخبار را روشن می‌کنم و از برادر کوچکم مراقبت می‌کنم. هرگز قدم زدن صبحگاهی‌ام را رها نمی‌کنم.', skill: 'speaking' },
    { t: 'write', prompt: 'با سه فعل عبارتی (get up, turn on/off, look for) سه جمله درباره‌ی روزت بنویس.', minWords: 15, keywords: ['get up', 'turn', 'look'], model: 'I get up at seven and turn on my computer. I look for my glasses every morning. I turn off the lights before I leave.', modelFa: 'ساعت هفت بیدار می‌شوم و کامپیوترم را روشن می‌کنم. هر صبح دنبال عینکم می‌گردم. قبل از رفتن چراغ‌ها را خاموش می‌کنم.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a2-24 ─────────────────────────── */
  { id: 'b1-24', unit: 'b1-u6', steps: [
    { t: 'info', html: '<p>افعال عبارتی ۲: کشف، پوشیدن و ادامه دادن 🧭</p><table><tr><th>عبارت</th><th>معنی</th></tr><tr><td>find out</td><td>کشف کردن، فهمیدن</td></tr><tr><td>put on</td><td>پوشیدن</td></tr><tr><td>take off</td><td>درآوردن</td></tr><tr><td>come back</td><td>برگشتن</td></tr><tr><td>go on</td><td>ادامه دادن</td></tr></table><p><span class="say" data-say="I found out the truth and decided to go on.">I found out the truth and decided to go on.</span></p><div class="tip">در جمله‌های با ضمیر، مفعول وسط می‌آید: put it on / take them off.</div>' },
    { t: 'vocab', title: 'افعال عبارتی ۲', items: [
      { w: 'find out', fa: 'فهمیدن، کشف کردن', pr: 'faind owt', prFa: 'فایند اوت', ipa: 'faɪnd aʊt', emoji: '🔎' },
      { w: 'put on', fa: 'پوشیدن', pr: 'put on', prFa: 'پوت آن', ipa: 'pʊt ɒn', emoji: '🧥' },
      { w: 'take off', fa: 'درآوردن', pr: 'tayk off', prFa: 'تِیک آف', ipa: 'teɪk ɒf', emoji: '👟' },
      { w: 'come back', fa: 'برگشتن', pr: 'kum bak', prFa: 'کام بَک', ipa: 'kʌm bæk', emoji: '↩️' },
      { w: 'go on', fa: 'ادامه دادن', pr: 'goh on', prFa: 'گو آن', ipa: 'ɡəʊ ɒn', emoji: '➡️' },
      { w: 'truth', fa: 'حقیقت', pr: 'trooth', prFa: 'تروث', ipa: 'truːθ', emoji: '💡' }
    ] },
    { t: 'listen', say: 'I found out the truth and decided to go on.', q: 'بعد از فهمیدن حقیقت چه کرد؟', opts: ['ادامه داد', 'تسلیم شد', 'برگشت'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'It’s cold. ___ your coat.', q: 'کدوم درست است؟', opts: ['Put on', 'Take off', 'Find out'], a: 0, why: 'هوا سرد است، پس کت را می‌پوشیم: put on.', skill: 'reading' },
    { t: 'fill', text: 'Please ___ off your shoes before entering.', a: 'take', why: 'take off یعنی درآوردن.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «او دیروز حقیقت را فهمید.»', a: 'She found out the truth yesterday.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['We', 'must', 'go', 'on', 'with', 'the', 'plan'], a: 'We must go on with the plan', fa: 'باید برنامه را ادامه بدهیم.', skill: 'writing' },
    { t: 'match', pairs: [['find out', 'فهمیدن'], ['put on', 'پوشیدن'], ['take off', 'درآوردن'], ['come back', 'برگشتن'], ['go on', 'ادامه دادن']], q: 'عبارت و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'The Missing Bicycle', text: 'Last week my bicycle was not in the garage. I looked everywhere and finally found out that my brother took it to the park. He came back late and said sorry. I put on my jacket and went to get it. The tyre was flat, but I didn’t give up. I fixed it and went on with my day.', fa: 'هفته‌ی پیش دوچرخه‌ام در پارکینگ نبود. همه‌جا را گشتم و در نهایت فهمیدم برادرم آن را به پارک برده است. دیر برگشت و عذرخواهی کرد. کاپشنم را پوشیدم و رفتم آن را بیاورم. لاستیک پنچر بود، ولی تسلیم نشدم. تعمیرش کردم و روزم را ادامه دادم.', questions: [
      { q: 'Where was the bicycle?', opts: ['At the park', 'In the garage', 'At school'], a: 0 },
      { q: 'What was wrong with the bicycle?', opts: ['A flat tyre', 'A broken seat', 'No light'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Getting ready', lines: [
      { who: 'Nina', en: 'Hurry up! We’re late.', fa: 'عجله کن! دیر شده.' },
      { who: 'Reza', en: 'I’m putting on my shoes. Where is my bag?', fa: 'دارم کفش‌هایم را می‌پوشم. کیفم کجاست؟' },
      { who: 'Nina', en: 'I found it under the chair. Come back soon!', fa: 'زیر صندلی پیدایش کردم. زود برگرد!' },
      { who: 'Reza', en: 'OK. Take off your coat, it’s warm outside.', fa: 'باشه. کاپشنت را دربیاور، بیرون گرم است.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'Tell a short story using three phrasal verbs.', qFa: 'یک داستان کوتاه با سه فعل عبارتی تعریف کن.', model: 'Yesterday I found out that my friend was sick. I put on my coat, took off my slippers and went to his house. I came back home at night and went on with my work.', modelFa: 'دیروز فهمیدم دوستم مریض است. کتم را پوشیدم، دمپایی‌هایم را درآوردم و به خانه‌اش رفتم. شب به خانه برگشتم و کارم را ادامه دادم.', skill: 'speaking' },
    { t: 'write', prompt: 'یک داستان کوتاه چهار جمله‌ای با find out, put on, take off و come back بنویس.', minWords: 20, keywords: ['found out', 'put on', 'came back'], model: 'Yesterday I found out it was my mother’s birthday. I put on my jacket and went to a shop. I took off my wet shoes at the door. I came back home with a cake.', modelFa: 'دیروز فهمیدم تولد مادرم است. کاپشنم را پوشیدم و به مغازه رفتم. کفش‌های خیسم را دم در درآوردم. با یک کیک به خانه برگشتم.', skill: 'writing' }
  ] }

  ]);
})();

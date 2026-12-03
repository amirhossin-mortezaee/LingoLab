/* LingoLab — B1: conditionals & wishes (b1-10 … b1-14) */
(function () {
  'use strict';
  const D = window.LL.Data;
  D.addLessons([

  /* ─────────────────────────── b1-10 ─────────────────────────── */
  { id: 'b2-10', unit: 'b2-u4', steps: [
    { t: 'info', html: '<p>شرطی نوع ۰ و ۱: واقعیت و آینده‌ی ممکن ⚖️</p><table><tr><th>نوع</th><th>ساختار</th><th>معنی</th></tr><tr><td>۰</td><td>If + present, present</td><td>همیشه درست است</td></tr><tr><td>۱</td><td>If + present, will + فعل</td><td>اگر… بشود، … خواهد شد</td></tr></table><p><span class="say" data-say="If you heat water, it boils.">If you heat water, it boils.</span> · <span class="say" data-say="If it rains, we will stay at home.">If it rains, we will stay at home.</span></p><div class="tip">بعد از if هرگز will نمی‌آید؛ در جمله‌ی شرط فقط حال ساده.</div>' },
    { t: 'vocab', title: 'شرط و نتیجه', items: [
      { w: 'if', fa: 'اگر', pr: 'if', prFa: 'ایف', ipa: 'ɪf', emoji: '🔀' },
      { w: 'unless', fa: 'مگر اینکه', pr: 'ən-LES', prFa: 'انلس', ipa: 'ənˈles', emoji: '🚫' },
      { w: 'rain', fa: 'باران آمدن', pr: 'rayn', prFa: 'رین', ipa: 'reɪn', emoji: '🌧️' },
      { w: 'heat', fa: 'گرم کردن', pr: 'heet', prFa: 'هیت', ipa: 'hiːt', emoji: '🔥' },
      { w: 'boil', fa: 'جوشیدن', pr: 'boil', prFa: 'بویل', ipa: 'bɔɪl', emoji: '♨️' },
      { w: 'result', fa: 'نتیجه', pr: 'ri-ZULT', prFa: 'ریزالت', ipa: 'rɪˈzʌlt', emoji: '📊' }
    ] },
    { t: 'listen', say: 'If it rains, we will stay at home.', q: 'اگر باران بیاید چه می‌کنند؟', opts: ['خانه می‌مانند', 'بیرون می‌روند', 'به سفر می‌روند'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'If you ___ ice, it melts.', q: 'کدوم درست است؟', opts: ['heat', 'will heat', 'heated'], a: 0, why: 'شرطی نوع ۰: هر دو قسمت حال ساده.', skill: 'reading' },
    { t: 'fill', text: 'If I ___ (have) time, I will call you.', a: 'have', why: 'بعد از if حال ساده می‌آید، نه will.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «اگر باران بیاید، بیرون نمی‌رویم.»', a: 'If it rains, we won’t go out.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['If', 'you', 'study', 'hard', 'you', 'will', 'pass'], a: 'If you study hard you will pass', fa: 'اگر سخت درس بخوانی قبول می‌شوی.', skill: 'writing' },
    { t: 'match', pairs: [['If you heat ice', 'it melts'], ['If it rains', 'we will stay home'], ['If I see him', 'I will tell him'], ['If you don’t hurry', 'you will be late']], q: 'دو نیمه‌ی جمله را وصل کن', skill: 'reading' },
    { t: 'read', title: 'Study Tips', text: 'If you want to learn English, you need a plan. If you study for twenty minutes every day, you will remember more words. If you listen to English every morning, your listening will improve. If you make mistakes, don’t worry. If you practise with a friend, speaking becomes easier.', fa: 'اگر می‌خواهی انگلیسی یاد بگیری، به برنامه نیاز داری. اگر هر روز بیست دقیقه درس بخوانی، کلمه‌های بیشتری یادت می‌ماند. اگر هر صبح به انگلیسی گوش بدهی، شنیدنت بهتر می‌شود. اگر اشتباه کنی، نگران نشو. اگر با دوستی تمرین کنی، صحبت کردن آسان‌تر می‌شود.', questions: [
      { q: 'What will happen if you study twenty minutes a day?', opts: ['You will remember more words', 'You will forget words', 'You will be tired'], a: 0 },
      { q: 'What should you do if you make mistakes?', opts: ['Not worry', 'Stop studying', 'Study only grammar'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Weekend plan', lines: [
      { who: 'Sara', en: 'What will we do if it rains tomorrow?', fa: 'اگر فردا باران بیاید چیکار کنیم؟' },
      { who: 'Ali', en: 'If it rains, we will watch a film at home.', fa: 'اگر باران بیاید، خانه فیلم می‌بینیم.' },
      { who: 'Sara', en: 'And if the weather is good?', fa: 'و اگر هوا خوب باشد؟' },
      { who: 'Ali', en: 'If it is sunny, we will go to the park.', fa: 'اگر آفتابی باشد، به پارک می‌رویم.' }
    ], role: 0, skill: 'speaking' },
    { t: 'speakq', q: 'What will you do if you have a free day tomorrow?', qFa: 'اگر فردا یک روز آزاد داشته باشی چیکار می‌کنی؟', model: 'If I have a free day, I will go to the gym in the morning. If the weather is nice, I will meet my friends in the afternoon.', modelFa: 'اگر روز آزاد داشته باشم، صبح به باشگاه می‌روم. اگر هوا خوب باشد، بعدازظهر دوستانم را می‌بینم.', skill: 'speaking' },
    { t: 'write', prompt: 'دو جمله‌ی شرطی نوع ۰ و دو جمله‌ی نوع ۱ بنویس.', minWords: 20, keywords: ['if', 'will'], model: 'If you mix red and blue, you get purple. If you don’t water plants, they die. If I finish work early, I will call you. If it snows, we will stay inside.', modelFa: 'اگر قرمز و آبی را مخلوط کنی، بنفش می‌شود. اگر به گیاهان آب ندهی، می‌میرند. اگر کارم را زود تمام کنم، به تو زنگ می‌زنم. اگر برف بیاید، داخل می‌مانیم.', skill: 'writing' }
  ] },

  /* ─────────────────────────── b1-11 ─────────────────────────── */
  { id: 'b2-11', unit: 'b2-u4', steps: [
    { t: 'info', html: '<p>شرطی نوع ۲: 상황 خیالی در حال یا آینده 🌈</p><p>If + past simple, would + فعل</p><p><span class="say" data-say="If I had more money, I would travel around the world.">If I had more money, I would travel around the world.</span></p><table><tr><th>جمله</th><th>معنی</th></tr><tr><td>If I were you, I would apologise.</td><td>اگر جای تو بودم، عذرخواهی می‌کردم.</td></tr><tr><td>She would come if you invited her.</td><td>اگر دعوتش می‌کردی، می‌آمد.</td></tr></table><div class="tip">در شرطی نوع ۲ با be برای همه‌ی فاعل‌ها were رایج است: If I were…</div>' },
    { t: 'vocab', title: 'خیال و آرزو', items: [
      { w: 'would', fa: 'می‌خواستم / می‌کردم', pr: 'wood', prFa: 'وود', ipa: 'wʊd', emoji: '🌈' },
      { w: 'imagine', fa: 'تصور کردن', pr: 'i-MAJ-in', prFa: 'ایمجین', ipa: 'ɪˈmædʒɪn', emoji: '💭' },
      { w: 'millionaire', fa: 'میلیونر', pr: 'mil-yə-NAIR', prFa: 'میلیونِر', ipa: 'ˌmɪljəˈneər', emoji: '💰' },
      { w: 'anywhere', fa: 'هر جایی', pr: 'EN-ee-wair', prFa: 'اِنی‌وِر', ipa: 'ˈeniweər', emoji: '🌍' },
      { w: 'apologise', fa: 'عذرخواهی کردن', pr: 'uh-POL-ə-jaiz', prFa: 'اپالاجایز', ipa: 'əˈpɒlədʒaɪz', emoji: '🙇' },
      { w: 'decision', fa: 'تصمیم', pr: 'di-SIZH-ən', prFa: 'دیسیژن', ipa: 'dɪˈsɪʒn', emoji: '🤔' }
    ] },
    { t: 'listen', say: 'If I had more money, I would travel around the world.', q: 'الان پول زیاد دارد؟', opts: ['نه، ولی آرزو دارد', 'بله، سفر می‌کند', 'پولش را از دست داده'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'If I ___ you, I would say sorry.', q: 'کدوم درست است؟', opts: ['were', 'am', 'will be'], a: 0, why: 'در شرطی نوع ۲: If I were you…', skill: 'reading' },
    { t: 'fill', text: 'If she ___ (know) the answer, she would tell us.', a: 'knew', why: 'شرطی نوع ۲: if + گذشته‌ی ساده.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «اگر جای تو بودم، آن ماشین را نمی‌خریدم.»', a: 'If I were you, I wouldn’t buy that car.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['What', 'would', 'you', 'do', 'if', 'you', 'won'], a: 'What would you do if you won', fa: 'اگر برنده می‌شدی چه می‌کردی؟', skill: 'writing' },
    { t: 'match', pairs: [['If I had time', 'I would help you'], ['If I were rich', 'I would travel'], ['If he studied', 'he would pass'], ['If they lived here', 'they would come']], q: 'دو نیمه‌ی جمله را وصل کن', skill: 'reading' },
    { t: 'read', title: 'If I Were a Bird', text: 'Mina often imagines a different life. If she had a year free, she would learn photography. If she lived near the sea, she would swim every morning. If she were a bird, she would fly over the mountains. But she also knows that if she wanted a change, she would have to work for it.', fa: 'مینا اغلب زندگی متفاوتی را تصور می‌کند. اگر یک سال آزاد داشت، عکاسی یاد می‌گرفت. اگر نزدیک دریا زندگی می‌کرد، هر صبح شنا می‌کرد. اگر پرنده بود، بالای کوه‌ها پرواز می‌کرد. ولی می‌داند اگر تغییری می‌خواست، باید برایش تلاش می‌کرد.', questions: [
      { q: 'What would Mina do if she lived near the sea?', opts: ['Swim every morning', 'Learn photography', 'Fly over mountains'], a: 0 },
      { q: 'Does Mina have a year free?', opts: ['No, she doesn’t', 'Yes, she does', 'We don’t know'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'What if?', lines: [
      { who: 'Nina', en: 'What would you do if you won the lottery?', fa: 'اگر در قرعه‌کشی برنده می‌شدی چیکار می‌کردی؟' },
      { who: 'Omid', en: 'I would buy a house and travel for a year.', fa: 'خانه می‌خریدم و یک سال سفر می‌کردم.' },
      { who: 'Nina', en: 'Would you stop working?', fa: 'کار را رها می‌کردی؟' },
      { who: 'Omid', en: 'No, I would open my own restaurant.', fa: 'نه، رستوران خودم را باز می‌کردم.' }
    ], role: 0, skill: 'speaking' },
    { t: 'speakq', q: 'What would you do if you had one free year?', qFa: 'اگر یک سال آزاد داشتی چیکار می‌کردی؟', model: 'If I had one free year, I would travel to different countries. I would learn a new language and I would write a book about my experiences.', modelFa: 'اگر یک سال آزاد داشتم، به کشورهای مختلف سفر می‌کردم. زبان جدیدی یاد می‌گرفتم و کتابی درباره‌ی تجربه‌هایم می‌نوشتم.', skill: 'speaking' },
    { t: 'write', prompt: 'سه جمله‌ی خیالی با شرطی نوع ۲ بنویس (If I had… / If I were…).', minWords: 20, keywords: ['if', 'would'], model: 'If I had a big house, I would invite all my friends. If I were a teacher, I would make my classes fun. If I spoke English perfectly, I would work abroad.', modelFa: 'اگر خانه‌ی بزرگی داشتم، همه‌ی دوستانم را دعوت می‌کردم. اگر معلم بودم، کلاس‌هایم را سرگرم‌کننده می‌کردم. اگر انگلیسی را بی‌عیب صحبت می‌کردم، خارج از کشور کار می‌کردم.', skill: 'writing' }
  ] },

  /* ─────────────────────────── b1-12 ─────────────────────────── */
  { id: 'b2-12', unit: 'b2-u4', steps: [
    { t: 'info', html: '<p>شرطی نوع ۳: پشیمانی درباره‌ی گذشته 🕰️</p><p>If + had + V3, would have + V3</p><p><span class="say" data-say="If I had studied harder, I would have passed the exam.">If I had studied harder, I would have passed the exam.</span></p><table><tr><th>جمله</th><th>معنی</th></tr><tr><td>If we had left earlier, we wouldn’t have missed the train.</td><td>اگر زودتر راه افتاده بودیم، قطار را از دست نمی‌دادیم.</td></tr></table><div class="tip">نوع ۳ درباره‌ی گذشته‌ی تغییرناپذیر است؛ نمی‌توانیم عوضش کنیم.</div>' },
    { t: 'vocab', title: 'پشیمانی', items: [
      { w: 'would have', fa: 'می‌کرد (در گذشته)', pr: 'wood hav', prFa: 'وود هَو', ipa: 'wʊd hæv', emoji: '🕰️' },
      { w: 'miss', fa: 'از دست دادن', pr: 'mis', prFa: 'میس', ipa: 'mɪs', emoji: '🚂' },
      { w: 'regret', fa: 'پشیمانی', pr: 'ri-GRET', prFa: 'ریگرت', ipa: 'rɪˈɡret', emoji: '😔' },
      { w: 'mistake', fa: 'اشتباه', pr: 'mi-STAYK', prFa: 'میستِیک', ipa: 'mɪˈsteɪk', emoji: '❌' },
      { w: 'earlier', fa: 'زودتر', pr: 'UR-lee-er', prFa: 'ارلی‌ر', ipa: 'ˈɜːrliər', emoji: '⏪' },
      { w: 'chance', fa: 'فرصت', pr: 'chans', prFa: 'چَنس', ipa: 'tʃɑːns', emoji: '🎲' }
    ] },
    { t: 'listen', say: 'If I had studied harder, I would have passed the exam.', q: 'نتیجه چه شد؟', opts: ['قبول نشد', 'قبول شد', 'امتحان نداد'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'If we had left earlier, we ___ the train.', q: 'کدوم درست است؟', opts: ['wouldn’t have missed', 'won’t miss', 'didn’t miss'], a: 0, why: 'نتیجه‌ی خیالی گذشته: would have + V3.', skill: 'reading' },
    { t: 'fill', text: 'If she ___ (call) me, I would have helped her.', a: 'had called', why: 'شرط نوع ۳: if + had + V3.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «اگر زودتر آمده بودی، او را می‌دیدی.»', a: 'If you had come earlier, you would have seen him.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['I', 'would', 'have', 'bought', 'it', 'if', 'I', 'had', 'known'], a: 'I would have bought it if I had known', fa: 'اگر می‌دانستم، آن را می‌خریدم.', skill: 'writing' },
    { t: 'match', pairs: [['If I had known', 'I would have told you'], ['If they had arrived', 'we would have started'], ['If he had asked', 'she would have helped'], ['If we had saved', 'we would have bought a car']], q: 'دو نیمه‌ی جمله را وصل کن', skill: 'reading' },
    { t: 'read', title: 'The Road Not Taken', text: 'Last year Ali had a chance to study in Canada. He didn’t apply because he was afraid of moving. Now he says, “If I had applied, I would have studied at a great university. If I had gone, I would have learned a lot. But if I had left, I wouldn’t have met my wife.” He smiles and says every choice has a price.', fa: 'سال پیش علی فرصت داشت در کانادا درس بخواند. درخواست نداد، چون از نقل مکان می‌ترسید. حالا می‌گوید: «اگر درخواست داده بودم، در دانشگاه بزرگی درس می‌خواندم. اگر رفته بودم، چیزهای زیادی یاد می‌گرفتم. ولی اگر رفته بودم، همسرم را نمی‌دیدم.» لبخند می‌زند و می‌گوید هر انتخابی بهایی دارد.', questions: [
      { q: 'Why didn’t Ali apply?', opts: ['He was afraid of moving', 'He had no money', 'He didn’t like the university'], a: 0 },
      { q: 'What does Ali think about his choice now?', opts: ['Every choice has a price', 'He made no mistakes', 'He will apply next year'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'After the trip', lines: [
      { who: 'Sara', en: 'The trip was terrible. We missed our flight.', fa: 'سفر وحشتناک بود. پروازمون را از دست دادیم.' },
      { who: 'Ali', en: 'If you had left home earlier, you wouldn’t have missed it.', fa: 'اگر زودتر از خانه راه افتاده بودی، از دستش نمی‌دادی.' },
      { who: 'Sara', en: 'I know. If I had checked the traffic, I would have taken the metro.', fa: 'می‌دانم. اگر ترافیک را چک کرده بودم، مترو می‌گرفتم.' },
      { who: 'Ali', en: 'Well, at least you have a story now!', fa: 'خب، حداقل حالا یک داستان داری!' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'Tell me about a decision you regret and what would have happened differently.', qFa: 'از تصمیمی که پشیمانی بگو و اینکه اگر طور دیگری می‌شد چه می‌شد.', model: 'I didn’t study for my final exam. If I had studied, I would have got a better result. If I had got a better result, I would have chosen a different university.', modelFa: 'برای امتحان نهایی درس نخواندم. اگر خوانده بودم، نتیجه‌ی بهتری می‌گرفتم. اگر نتیجه‌ی بهتری گرفته بودم، دانشگاه دیگری انتخاب می‌کردم.', skill: 'speaking' },
    { t: 'write', prompt: 'یک تصمیم گذشته را بنویس و با شرطی نوع ۳ بگو نتیجه‌اش چه می‌شد.', minWords: 20, keywords: ['had', 'would have'], model: 'I didn’t buy a ticket for the concert. If I had bought one, I would have seen my favourite singer. If I had gone, I would have met my friends there.', modelFa: 'برای کنسرت بلیت نخریدم. اگر خریده بودم، خواننده‌ی محبوبم را دیده بودم. اگر رفته بودم، دوستانم را آنجا ملاقات کرده بودم.', skill: 'writing' }
  ] },

  /* ─────────────────────────── b1-13 ─────────────────────────── */
  { id: 'b2-13', unit: 'b2-u4', steps: [
    { t: 'info', html: '<p><b>I wish</b> و <b>If only</b>: آرزو و پشیمانی 🌠</p><table><tr><th>ساختار</th><th>معنی</th><th>مثال</th></tr><tr><td>wish + past simple</td><td>آرزو در حال</td><td>I wish I <b>had</b> more time.</td></tr><tr><td>wish + past perfect</td><td>پشیمانی از گذشته</td><td>I wish I <b>had studied</b>.</td></tr><tr><td>wish + would</td><td>نارضایتی از رفتار</td><td>I wish he <b>would stop</b> shouting.</td></tr></table><p><span class="say" data-say="I wish I could speak English fluently.">I wish I could speak English fluently.</span></p><div class="tip">If only همان معنی wish را با تأکید بیشتر دارد: If only I had listened!</div>' },
    { t: 'vocab', title: 'آرزو', items: [
      { w: 'wish', fa: 'آرزو کردن', pr: 'wish', prFa: 'ویش', ipa: 'wɪʃ', emoji: '🌠' },
      { w: 'if only', fa: 'ای کاش', pr: 'if OHN-lee', prFa: 'ایف اونلی', ipa: 'ɪf ˈəʊnli', emoji: '✨' },
      { w: 'fluently', fa: 'روان', pr: 'FLOO-ənt-lee', prFa: 'فلوئنتلی', ipa: 'ˈfluːəntli', emoji: '🗣️' },
      { w: 'instead', fa: 'به‌جایش', pr: 'in-STED', prFa: 'اینستد', ipa: 'ɪnˈsted', emoji: '🔄' },
      { w: 'shout', fa: 'فریاد زدن', pr: 'showt', prFa: 'شاوت', ipa: 'ʃaʊt', emoji: '📢' },
      { w: 'patience', fa: 'صبر', pr: 'PAY-shəns', prFa: 'پِیشِنس', ipa: 'ˈpeɪʃns', emoji: '🧘' }
    ] },
    { t: 'listen', say: 'I wish I could speak English fluently.', q: 'چه آرزویی دارد؟', opts: ['روان انگلیسی صحبت کند', 'به انگلیس برود', 'معلم شود'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'I wish I ___ more free time.', q: 'کدوم درست است؟', opts: ['had', 'have', 'will have'], a: 0, why: 'آرزو درباره‌ی حال: wish + گذشته‌ی ساده.', skill: 'reading' },
    { t: 'fill', text: 'I wish I ___ (not / eat) so much last night.', a: 'hadn’t eaten', why: 'پشیمانی از گذشته: wish + had + V3.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «ای کاش بیشتر تمرین می‌کردم.»', a: 'I wish I practised more.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['If', 'only', 'I', 'had', 'listened', 'to', 'you'], a: 'If only I had listened to you', fa: 'ای کاش به حرف تو گوش داده بودم.', skill: 'writing' },
    { t: 'match', pairs: [['I wish I had time', 'آرزوی حال'], ['I wish I had studied', 'پشیمانی گذشته'], ['I wish he would call', 'نارضایتی از رفتار'], ['If only I knew', 'ای کاش می‌دانستم']], q: 'جمله و نوع آرزو را وصل کن', skill: 'reading' },
    { t: 'read', title: 'If Only', text: 'Nina works in a small office and she is often tired. She wishes she had a job near her home. She wishes she didn’t have to take two buses every day. Sometimes she says, “If only I had studied design when I was younger.” But she also knows that wishing is not enough. She has started an online course and she hopes to change her job next year.', fa: 'نینا در دفتر کوچکی کار می‌کند و اغلب خسته است. آرزو دارد شغلی نزدیک خانه‌اش داشته باشد. آرزو دارد مجبور نباشد هر روز دو اتوبوس بگیرد. گاهی می‌گوید: «ای کاش وقتی جوان‌تر بودم طراحی خوانده بودم.» ولی می‌داند آرزو کافی نیست. یک دوره‌ی آنلاین شروع کرده و امیدوار است سال آینده شغلش را عوض کند.', questions: [
      { q: 'What does Nina wish about her job?', opts: ['It was near her home', 'It paid more', 'It was in another city'], a: 0 },
      { q: 'What has she started?', opts: ['An online course', 'A new job', 'A design company'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Wishes', lines: [
      { who: 'Ali', en: 'You look upset. What’s wrong?', fa: 'ناراحت به نظر می‌رسی. چی شده؟' },
      { who: 'Sara', en: 'I wish I hadn’t said that to my boss.', fa: 'ای کاش آن حرف را به رئیسم نزده بودم.' },
      { who: 'Ali', en: 'Can you talk to him?', fa: 'می‌تونی با او صحبت کنی؟' },
      { who: 'Sara', en: 'I will. I wish I were better at controlling my anger.', fa: 'صحبت می‌کنم. ای کاش در کنترل عصبانیت بهتر بودم.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'What do you wish you could do better?', qFa: 'آرزو داری در چه کاری بهتر باشی؟', model: 'I wish I could play the piano. I wish I had more time to practise. If only I had started when I was a child.', modelFa: 'ای کاش می‌توانستم پیانو بزنم. ای کاش وقت بیشتری برای تمرین داشتم. ای کاش وقتی بچه بودم شروع کرده بودم.', skill: 'speaking' },
    { t: 'write', prompt: 'دو آرزوی حال و یک پشیمانی گذشته با wish / if only بنویس.', minWords: 18, keywords: ['wish', 'if only'], model: 'I wish I lived near the sea. I wish I could travel more. If only I had learned English earlier.', modelFa: 'ای کاش نزدیک دریا زندگی می‌کردم. ای کاش بیشتر می‌توانستم سفر کنم. ای کاش زودتر انگلیسی یاد گرفته بودم.', skill: 'writing' }
  ] },

  /* ─────────────────────────── b1-14 ─────────────────────────── */
  { id: 'b2-14', unit: 'b2-u4', steps: [
    { t: 'info', html: '<p>unless, as long as, in case — شرط‌های دقیق‌تر 🔍</p><table><tr><th>عبارت</th><th>معنی</th><th>مثال</th></tr><tr><td>unless</td><td>مگر اینکه</td><td>I won’t go <b>unless</b> you come.</td></tr><tr><td>as long as</td><td>به شرطی که</td><td>You can stay <b>as long as</b> you are quiet.</td></tr><tr><td>in case</td><td>در صورتی که / محض احتیاط</td><td>Take an umbrella <b>in case</b> it rains.</td></tr></table><p><span class="say" data-say="I’ll take a jacket in case it gets cold.">I’ll take a jacket in case it gets cold.</span></p><div class="tip">unless = if not. بعد از unless هم حال ساده می‌آید، نه will.</div>' },
    { t: 'vocab', title: 'شرط‌های دقیق', items: [
      { w: 'unless', fa: 'مگر اینکه', pr: 'ən-LES', prFa: 'انلس', ipa: 'ənˈles', emoji: '🚫' },
      { w: 'as long as', fa: 'به شرطی که', pr: 'az long az', prFa: 'از لانگ از', ipa: 'əz lɒŋ əz', emoji: '📏' },
      { w: 'in case', fa: 'محض احتیاط', pr: 'in kays', prFa: 'این کِیس', ipa: 'ɪn keɪs', emoji: '☔' },
      { w: 'umbrella', fa: 'چتر', pr: 'um-BREL-ə', prFa: 'آمبرلا', ipa: 'ʌmˈbrelə', emoji: '🌂' },
      { w: 'quiet', fa: 'ساکت', pr: 'KWAI-ət', prFa: 'کوایِت', ipa: 'ˈkwaɪət', emoji: '🤫' },
      { w: 'otherwise', fa: 'وگرنه', pr: 'UTH-er-waiz', prFa: 'آدر‌وایز', ipa: 'ˈʌðəwaɪz', emoji: '↔️' }
    ] },
    { t: 'listen', say: 'I’ll take a jacket in case it gets cold.', q: 'چرا کاپشن برمی‌دارد؟', opts: ['محض احتیاط در صورت سرد شدن', 'چون الان سرد است', 'چون باران می‌بارد'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'You can’t enter ___ you have a ticket.', q: 'کدوم درست است؟', opts: ['unless', 'if', 'in case'], a: 0, why: 'unless یعنی «مگر اینکه بلیت داشته باشی».', skill: 'reading' },
    { t: 'fill', text: 'Take some money ___ case you need a taxi.', a: 'in', why: 'عبارت in case یعنی محض احتیاط.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «نمی‌روم مگر اینکه تو هم بیایی.»', a: 'I won’t go unless you come too.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['You', 'can', 'borrow', 'it', 'as', 'long', 'as', 'you', 'return'], a: 'You can borrow it as long as you return', fa: 'می‌توانی قرض بگیری به شرطی که برگردانی.', skill: 'writing' },
    { t: 'match', pairs: [['unless', 'مگر اینکه'], ['as long as', 'به شرطی که'], ['in case', 'محض احتیاط'], ['otherwise', 'وگرنه'], ['umbrella', 'چتر']], q: 'عبارت و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'A Trip to the Mountains', text: 'We are going to the mountains next week unless the weather gets worse. We will leave on Friday as long as my brother can borrow a car. I will pack some warm clothes in case it is cold at night. We will take a map, otherwise we might get lost. And we will take food in case the shops are closed.', fa: 'هفته‌ی آینده به کوه می‌رویم مگر اینکه هوا بدتر شود. جمعه راه می‌افتیم به شرطی که برادرم بتواند ماشین قرض بگیرد. کمی لباس گرم می‌بندم محض احتیاط که شب سرد باشد. نقشه می‌بریم، وگرنه ممکن است گم شویم. و غذا می‌بریم محض احتیاط که مغازه‌ها بسته باشند.', questions: [
      { q: 'When will they leave?', opts: ['On Friday', 'On Saturday', 'Next month'], a: 0 },
      { q: 'Why will they take food?', opts: ['In case the shops are closed', 'Because they are hungry', 'Because food is cheap'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Borrowing a camera', lines: [
      { who: 'Omid', en: 'Can I borrow your camera?', fa: 'می‌تونم دوربینت را قرض بگیرم؟' },
      { who: 'Nina', en: 'Sure, as long as you are careful with it.', fa: 'حتماً، به شرطی که مراقبش باشی.' },
      { who: 'Omid', en: 'I will. I’ll bring it back on Sunday.', fa: 'مراقبم. یکشنبه برش می‌گردانم.' },
      { who: 'Nina', en: 'OK. Take the bag too, in case it rains.', fa: 'باشه. کیف را هم ببر، محض احتیاط که باران بیاید.' }
    ], role: 0, skill: 'speaking' },
    { t: 'speakq', q: 'What will you do this weekend unless something changes?', qFa: 'این آخر هفته چه می‌کنی مگر اینکه چیزی عوض شود؟', model: 'I will go to the park on Saturday unless it rains. I will take a book in case I have to wait. I will stay until evening as long as my friends are there.', modelFa: 'شنبه به پارک می‌روم مگر اینکه باران بیاید. کتابی می‌برم محض احتیاط که مجبور شوم منتظر بمانم. تا عصر می‌مانم به شرطی که دوستانم آنجا باشند.', skill: 'speaking' },
    { t: 'write', prompt: 'سه جمله با unless، as long as و in case درباره‌ی برنامه‌هایت بنویس.', minWords: 20, keywords: ['unless', 'as long as', 'in case'], model: 'I will go running unless I feel tired. I will study outside as long as the weather is nice. I will take some water in case I get thirsty.', modelFa: 'می‌روم بدوم مگر اینکه خسته باشم. بیرون درس می‌خوانم به شرطی که هوا خوب باشد. کمی آب می‌برم محض احتیاط که تشنه شوم.', skill: 'writing' }
  ] }

  ]);
})();

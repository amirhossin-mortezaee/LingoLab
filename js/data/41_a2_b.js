/* LingoLab — A1 lessons: present continuous, past & review (a1-19 … a1-30) */
(function () {
  'use strict';
  const D = window.LL.Data;
  D.addLessons([

  /* ─────────────────────────── a1-19 ─────────────────────────── */
  { id: 'a2-19', unit: 'a2-u5', steps: [
    { t: 'info', html: '<p>حال استمراری برای کاری که <b>همین حالا</b> در جریانه 🎬</p><p>I <b>am</b> + فعل + <b>ing</b> · he/she/it <b>is</b> + ing · you/we/they <b>are</b> + ing</p><p><span class="say" data-say="She is cooking dinner.">She is cooking dinner.</span> · <span class="say" data-say="They are playing football.">They are playing football.</span></p><table><tr><th>فاعل</th><th>ساختار</th><th>مثال</th></tr><tr><td>I</td><td>am + ing</td><td>I am reading.</td></tr><tr><td>he / she / it</td><td>is + ing</td><td>She is reading.</td></tr><tr><td>you / we / they</td><td>are + ing</td><td>They are reading.</td></tr></table><div class="tip">فعل be یادت نره: «She cooking» غلط است؛ درست: <b>She is cooking</b>.</div>' },
    { t: 'vocab', title: 'کارهای همین حالا', items: [
      { w: 'cook', fa: 'آشپزی کردن', pr: 'kook', prFa: 'کوک', ipa: 'kʊk', emoji: '🍳' },
      { w: 'clean', fa: 'تمیز کردن', pr: 'kleen', prFa: 'کلین', ipa: 'kliːn', emoji: '🧹' },
      { w: 'run', fa: 'دویدن', pr: 'run', prFa: 'ران', ipa: 'rʌn', emoji: '🏃' },
      { w: 'swim', fa: 'شنا کردن', pr: 'swim', prFa: 'سویم', ipa: 'swɪm', emoji: '🏊' },
      { w: 'read', fa: 'خواندن', pr: 'reed', prFa: 'رید', ipa: 'riːd', emoji: '📖' },
      { w: 'wear', fa: 'پوشیدن', pr: 'wair', prFa: 'وِر', ipa: 'weər', emoji: '👕' }
    ] },
    { t: 'listen', say: 'She is cooking dinner.', q: 'کدوم جمله رو شنیدی؟', opts: ['She is cooking dinner.', 'She is cleaning dinner.', 'He is cooking dinner.'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'They are playing football in the park.', q: 'کجا فوتبال بازی می‌کنند؟', opts: ['در پارک', 'در خانه', 'در مدرسه'], a: 0, skill: 'listening' },
    { t: 'listenpair', pair: ['read', 'red'], a: 0, say: 'read', q: 'کدوم رو شنیدی؟', skill: 'listening' },
    { t: 'choice', show: 'I ___ TV now.', q: 'جای خالی چی می‌شه؟', opts: ['am watching', 'watch', 'watches'], a: 0, why: 'برای کاری که همین حالا انجام می‌شه: am + watching.', skill: 'reading' },
    { t: 'fill', text: 'They ___ playing football in the garden.', a: 'are', why: 'با they فعل کمکی are می‌گیرد.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «او دارد شام می‌پزد.»', a: 'She is cooking dinner.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['She', 'is', 'reading', 'a', 'book'], a: 'She is reading a book', fa: 'او دارد یک کتاب می‌خواند.', skill: 'writing' },
    { t: 'match', pairs: [['cook', 'آشپزی کردن'], ['clean', 'تمیز کردن'], ['run', 'دویدن'], ['swim', 'شنا کردن'], ['read', 'خواندن']], q: 'کلمه و معنی رو وصل کن', skill: 'reading' },
    { t: 'read', title: 'Saturday Morning', text: 'It is Saturday morning. Sara is in the kitchen. She is making breakfast. Her brother is cleaning his room. Their parents are drinking tea in the garden. The cat is sleeping under the table.', fa: 'صبح شنبه است. سارا در آشپزخانه است. او صبحانه درست می‌کند. برادرش اتاقش را تمیز می‌کند. والدینشان در باغ چای می‌نوشند. گربه زیر میز خوابیده است.', questions: [
      { q: 'What is Sara doing?', opts: ['Making breakfast', 'Cleaning her room', 'Drinking tea'], a: 0 },
      { q: 'Where are the parents?', opts: ['In the garden', 'In the kitchen', 'Under the table'], a: 0 },
      { q: 'Is the cat sleeping?', opts: ['Yes, it is.', 'No, it is not.', 'It is eating.'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'At home', lines: [
      { who: 'Mum', en: 'What are you doing, Omid?', fa: 'امید، چیکار می‌کنی؟' },
      { who: 'Omid', en: 'I am doing my homework. And Sara is cooking dinner.', fa: 'تکالیفم را انجام می‌دهم. و سارا دارد شام می‌پزد.' },
      { who: 'Mum', en: 'Great! Are you listening to music too?', fa: 'عالی! تو هم موسیقی گوش می‌دی؟' },
      { who: 'Omid', en: 'Yes, I am. It helps me study.', fa: 'بله. به درس خواندنم کمک می‌کند.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'What are you doing now?', qFa: 'الان چیکار می‌کنی؟', model: 'I am studying English and I am listening to music.', modelFa: 'دارم انگلیسی می‌خوانم و موسیقی گوش می‌دهم.', skill: 'speaking' },
    { t: 'write', prompt: 'سه جمله بنویس که الان در خانه‌ات چه چیزهایی در جریان است (I am… / She is…).', minWords: 15, keywords: ['am', 'is', 'ing'], model: 'I am sitting in my room. My mother is cooking lunch. My brother is playing a game.', modelFa: 'من در اتاقم نشسته‌ام. مادرم ناهار می‌پزد. برادرم بازی می‌کند.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a1-20 ─────────────────────────── */
  { id: 'a2-20', unit: 'a2-u5', steps: [
    { t: 'info', html: '<p>منفی و سؤال در حال استمراری ❓</p><table><tr><th>نوع</th><th>ساختار</th><th>مثال</th></tr><tr><td>منفی</td><td>am/is/are + not + ing</td><td>She isn’t working.</td></tr><tr><td>سؤال</td><td>Am/Is/Are + فاعل + ing؟</td><td>Are they playing?</td></tr></table><p>جواب کوتاه: Yes, I am. / No, I’m not. · Yes, she is. / No, she isn’t.</p><div class="tip">در سؤال، فعل be می‌آید اول جمله: <b>Is</b> he sleeping? (نه He is sleeping?)</div>' },
    { t: 'vocab', title: 'کارهای بیشتر', items: [
      { w: 'sleep', fa: 'خوابیدن', pr: 'sleep', prFa: 'اسلیپ', ipa: 'sliːp', emoji: '😴' },
      { w: 'wait', fa: 'منتظر ماندن', pr: 'wayt', prFa: 'ویت', ipa: 'weɪt', emoji: '⏳' },
      { w: 'listen', fa: 'گوش دادن', pr: 'LIS-ən', prFa: 'لیسِن', ipa: 'ˈlɪsən', emoji: '👂' },
      { w: 'talk', fa: 'صحبت کردن', pr: 'tok', prFa: 'تاک', ipa: 'tɔːk', emoji: '💬' },
      { w: 'work', fa: 'کار کردن', pr: 'wurk', prFa: 'وُرک', ipa: 'wɜːrk', emoji: '💼' },
      { w: 'study', fa: 'درس خواندن', pr: 'STUH-dee', prFa: 'استادی', ipa: 'ˈstʌdi', emoji: '📚' }
    ] },
    { t: 'listen', say: 'He isn’t sleeping. He is studying.', q: 'او چه کار می‌کند؟', opts: ['درس می‌خواند', 'می‌خوابد', 'کار می‌کند'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'Are they waiting for the bus?', q: 'کدوم سؤال رو شنیدی؟', opts: ['Are they waiting for the bus?', 'Are we waiting for the bus?', 'Is he waiting for the bus?'], a: 0, skill: 'listening' },
    { t: 'listenpair', pair: ['work', 'walk'], a: 0, say: 'work', q: 'کدوم رو شنیدی؟', skill: 'listening' },
    { t: 'choice', show: '___ they playing tennis?', q: 'کدوم کلمه درست است؟', opts: ['Are', 'Is', 'Do', 'Does'], a: 0, why: 'با they فعل be جمع می‌آید: Are they…?', skill: 'reading' },
    { t: 'fill', text: 'She ___ not working today.', a: 'is', why: 'با she فعل is + not: isn’t.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «آیا تو داری به من گوش می‌دهی؟»', a: 'Are you listening to me?', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['Are', 'you', 'watching', 'TV'], a: 'Are you watching TV', fa: 'داری تلویزیون تماشا می‌کنی؟', skill: 'writing' },
    { t: 'match', pairs: [['Is she working?', 'No, she isn’t.'], ['Are they playing?', 'Yes, they are.'], ['Are you listening?', 'Yes, I am.'], ['Is he sleeping?', 'No, he isn’t.']], q: 'سؤال و جواب رو وصل کن', skill: 'reading' },
    { t: 'read', title: 'A Quiet House', text: 'It is nine o’clock in the evening. The children aren’t watching TV. They are doing their homework. Their father is working on his computer. Their mother isn’t cooking; she is reading a book. The dog is sleeping on the sofa.', fa: 'ساعت نُه شب است. بچه‌ها تلویزیون تماشا نمی‌کنند. دارند تکالیفشان را انجام می‌دهند. پدرشان روی کامپیوترش کار می‌کند. مادرشان آشپزی نمی‌کند؛ کتاب می‌خواند. سگ روی مبل خوابیده است.', questions: [
      { q: 'Are the children watching TV?', opts: ['No, they aren’t.', 'Yes, they are.', 'No, they don’t.'], a: 0 },
      { q: 'What is the father doing?', opts: ['He is working on his computer.', 'He is cooking.', 'He is sleeping.'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'On the phone', lines: [
      { who: 'Ali', en: 'Hi Sara! Are you busy?', fa: 'سلام سارا! سرت شلوغه؟' },
      { who: 'Sara', en: 'Yes, I am. I am cooking dinner right now.', fa: 'بله. همین حالا دارم شام می‌پزم.' },
      { who: 'Ali', en: 'Is your brother at home?', fa: 'برادرت خونه‌ست؟' },
      { who: 'Sara', en: 'No, he isn’t. He is playing football with his friends.', fa: 'نه، نیست. با دوستانش فوتبال بازی می‌کند.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'Are you busy right now?', qFa: 'الان سرت شلوغه؟', model: 'Yes, I am. I am studying English and my sister is cooking dinner.', modelFa: 'بله. دارم انگلیسی می‌خوانم و خواهرم دارد شام می‌پزد.', skill: 'speaking' },
    { t: 'write', prompt: 'دو سؤال و دو جواب کوتاه درباره‌ی کاری که الان در خانه در جریان است بنویس (Are/Is).', minWords: 12, keywords: ['Are', 'Is', 'isn’t', 'aren’t'], model: 'Is your mother cooking? Yes, she is. Are your friends playing outside? No, they aren’t.', modelFa: 'مادرت دارد آشپزی می‌کند؟ بله. دوستانت بیرون بازی می‌کنند؟ نه.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a1-21 ─────────────────────────── */
  { id: 'a2-21', unit: 'a2-u5', steps: [
    { t: 'info', html: '<p>حال ساده برای <b>عادت</b>، حال استمراری برای <b>همین حالا</b> ⏰</p><table><tr><th>حال ساده</th><th>حال استمراری</th></tr><tr><td>I walk to school every day.</td><td>I am walking to school now.</td></tr><tr><td>She drinks tea.</td><td>She is drinking tea at the moment.</td></tr></table><p>نشانه‌ها: every day, usually, always → ساده · now, right now, at the moment, today → استمراری.</p><div class="tip">فعل‌های حالتی مثل like, want, need, know معمولاً ing نمی‌گیرند: I want tea (نه I am wanting).</div>' },
    { t: 'vocab', title: 'قیدهای زمان', items: [
      { w: 'every day', fa: 'هر روز', pr: 'EV-ree day', prFa: 'اِوری دِی', ipa: 'ˈevri deɪ', emoji: '📆' },
      { w: 'usually', fa: 'معمولاً', pr: 'YOO-zhoo-uh-lee', prFa: 'یوژوئلی', ipa: 'ˈjuːʒuəli', emoji: '🔹' },
      { w: 'now', fa: 'الان', pr: 'now', prFa: 'نَو', ipa: 'naʊ', emoji: '⏱️' },
      { w: 'right now', fa: 'همین حالا', pr: 'rait now', prFa: 'رایت نَو', ipa: 'raɪt naʊ', emoji: '⌛' },
      { w: 'at the moment', fa: 'در این لحظه', pr: 'at the MOH-ment', prFa: 'اَت دِ مووِمِنت', ipa: 'æt ðə ˈmoʊmənt', emoji: '📍' },
      { w: 'today', fa: 'امروز', pr: 'tuh-DAY', prFa: 'تودِی', ipa: 'təˈdeɪ', emoji: '📅' }
    ] },
    { t: 'listen', say: 'I usually walk to school, but today I am taking the bus.', q: 'امروز چطور به مدرسه می‌رود؟', opts: ['با اتوبوس', 'پیاده', 'با ماشین'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'She is drinking tea at the moment.', q: 'کدوم جمله رو شنیدی؟', opts: ['She is drinking tea at the moment.', 'She drinks tea every day.', 'She is eating tea at the moment.'], a: 0, skill: 'listening' },
    { t: 'listenpair', pair: ['now', 'no'], a: 0, say: 'now', q: 'کدوم رو شنیدی؟', skill: 'listening' },
    { t: 'choice', show: 'She ___ coffee every morning.', q: 'کدوم درست است؟', opts: ['drinks', 'is drinking', 'drink'], a: 0, why: 'every morning نشانه‌ی عادت است، پس حال ساده: drinks.', skill: 'reading' },
    { t: 'choice', show: 'Look! It ___ raining.', q: 'کدوم درست است؟', opts: ['is', 'are', 'be'], a: 0, why: 'Look! یعنی همین حالا؛ it is raining.', skill: 'reading' },
    { t: 'fill', text: 'We ___ playing chess right now.', a: 'are', why: 'right now → حال استمراری: are playing.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «من معمولاً ساعت هفت بیدار می‌شوم.»', a: 'I usually get up at seven.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['He', 'is', 'working', 'today'], a: 'He is working today', fa: 'او امروز کار می‌کند.', skill: 'writing' },
    { t: 'match', pairs: [['every day', 'حال ساده'], ['usually', 'حال ساده'], ['right now', 'حال استمراری'], ['at the moment', 'حال استمراری'], ['today', 'حال استمراری']], q: 'هر عبارت با کدوم زمان می‌آید؟', skill: 'reading' },
    { t: 'read', title: 'A Different Day', text: 'Tom usually gets up at seven. He walks to school every day. But today is different. He is getting up at eight because it is a holiday. He is not walking to school. He is helping his father in the garden.', fa: 'تام معمولاً ساعت هفت بیدار می‌شود. هر روز پیاده به مدرسه می‌رود. ولی امروز فرق دارد. ساعت هشت بیدار می‌شود چون تعطیل است. پیاده به مدرسه نمی‌رود. در باغ به پدرش کمک می‌کند.', questions: [
      { q: 'What does Tom usually do at seven?', opts: ['He gets up.', 'He goes to school.', 'He helps his father.'], a: 0 },
      { q: 'What is Tom doing today?', opts: ['He is helping his father.', 'He is walking to school.', 'He is sleeping.'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'What are you doing?', lines: [
      { who: 'Nina', en: 'What are you doing?', fa: 'چیکار می‌کنی؟' },
      { who: 'Reza', en: 'I am making tea. I drink tea every afternoon.', fa: 'چای درست می‌کنم. هر بعدازظهر چای می‌نوشم.' },
      { who: 'Nina', en: 'Do you usually drink it with sugar?', fa: 'معمولاً با شکر می‌نوشی؟' },
      { who: 'Reza', en: 'No, I don’t. But today I am trying it with honey.', fa: 'نه. ولی امروز با عسل امتحان می‌کنم.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'What do you usually do in the evening?', qFa: 'معمولاً عصرها چیکار می‌کنی؟', model: 'I usually study English and watch a film. But today I am going to a friend’s house.', modelFa: 'معمولاً انگلیسی می‌خوانم و فیلم می‌بینم. ولی امروز به خانه‌ی دوستم می‌روم.', skill: 'speaking' },
    { t: 'write', prompt: 'دو جمله درباره‌ی عادتت و دو جمله درباره‌ی کاری که امروز فرق دارد بنویس.', minWords: 18, keywords: ['usually', 'every', 'now', 'today'], model: 'I usually walk to work. I start at eight every day. But today I am taking the bus. I am starting late today.', modelFa: 'معمولاً پیاده به سر کار می‌روم. هر روز ساعت هشت شروع می‌کنم. ولی امروز با اتوبوس می‌روم. امروز دیر شروع می‌کنم.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a1-22 ─────────────────────────── */
  { id: 'a2-22', unit: 'a2-u5', steps: [
    { t: 'info', html: '<p>آب‌وهوا و لباس 🌦️</p><p>سؤال: <span class="say" data-say="What is the weather like today?">What is the weather like today?</span></p><p>جواب: It is sunny / rainy / cold / hot.</p><p>لباس: <span class="say" data-say="I am wearing a blue jacket.">I am wearing a blue jacket.</span></p><table><tr><th>آب‌وهوا</th><th>معنی</th></tr><tr><td>sunny</td><td>آفتابی</td></tr><tr><td>rainy</td><td>بارانی</td></tr><tr><td>cold</td><td>سرد</td></tr><tr><td>hot</td><td>گرم</td></tr></table><div class="tip">برای آب‌وهوا از <b>It is</b> استفاده می‌کنیم: It is cold. (نه She is cold برای هوا.)</div>' },
    { t: 'vocab', title: 'آب‌وهوا و لباس', items: [
      { w: 'sunny', fa: 'آفتابی', pr: 'SUN-ee', prFa: 'سانی', ipa: 'ˈsʌni', emoji: '☀️' },
      { w: 'rainy', fa: 'بارانی', pr: 'RAY-nee', prFa: 'رینی', ipa: 'ˈreɪni', emoji: '🌧️' },
      { w: 'cold', fa: 'سرد', pr: 'kohld', prFa: 'کُلد', ipa: 'koʊld', emoji: '🥶' },
      { w: 'hot', fa: 'گرم', pr: 'hot', prFa: 'هات', ipa: 'hɒt', emoji: '🥵' },
      { w: 'jacket', fa: 'کاپشن، ژاکت', pr: 'JAK-it', prFa: 'جَکِت', ipa: 'ˈdʒækɪt', emoji: '🧥' },
      { w: 'shoes', fa: 'کفش‌ها', pr: 'shooz', prFa: 'شوز', ipa: 'ʃuːz', emoji: '👟' },
      { w: 'dress', fa: 'پیراهن زنانه', pr: 'dres', prFa: 'درِس', ipa: 'dres', emoji: '👗' },
      { w: 'hat', fa: 'کلاه', pr: 'hat', prFa: 'هَت', ipa: 'hæt', emoji: '🎩' }
    ] },
    { t: 'listen', say: 'It is cold and rainy today.', q: 'هوا چطوره؟', opts: ['سرد و بارانی', 'گرم و آفتابی', 'سرد و آفتابی'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'She is wearing a red dress and white shoes.', q: 'چه رنگی پیراهن پوشیده؟', opts: ['قرمز', 'سفید', 'آبی'], a: 0, skill: 'listening' },
    { t: 'listenpair', pair: ['cold', 'coat'], a: 0, say: 'cold', q: 'کدوم رو شنیدی؟', skill: 'listening' },
    { t: 'choice', show: 'It ___ snowing outside.', q: 'کدوم درست است؟', opts: ['is', 'are', 'be'], a: 0, why: 'برای آب‌وهوا: It is snowing.', skill: 'reading' },
    { t: 'fill', text: 'I am ___ a warm jacket.', a: 'wearing', why: 'حال استمراری پوشیدن: wearing.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «هوا آفتابی است.»', a: 'It is sunny.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['She', 'is', 'wearing', 'a', 'red', 'dress'], a: 'She is wearing a red dress', fa: 'او یک پیراهن قرمز پوشیده است.', skill: 'writing' },
    { t: 'match', pairs: [['sunny', 'آفتابی'], ['rainy', 'بارانی'], ['cold', 'سرد'], ['hot', 'گرم'], ['jacket', 'کاپشن']], q: 'کلمه و معنی رو وصل کن', skill: 'reading' },
    { t: 'read', title: 'Four Seasons', text: 'In spring it is warm and sunny. People wear light jackets. In summer it is very hot. Children wear T-shirts and shorts. In autumn it is cool and rainy. We need umbrellas. In winter it is cold and sometimes snowy. We wear warm coats and hats.', fa: 'در بهار هوا گرم و آفتابی است. مردم کاپشن‌های سبک می‌پوشند. در تابستان خیلی گرم است. بچه‌ها تی‌شرت و شورت می‌پوشند. در پاییز خنک و بارانی است. به چتر نیاز داریم. در زمستان سرد است و گاهی برفی. کاپشن و کلاه گرم می‌پوشیم.', questions: [
      { q: 'What is the weather like in summer?', opts: ['Very hot', 'Cold and snowy', 'Cool and rainy'], a: 0 },
      { q: 'What do we need in autumn?', opts: ['Umbrellas', 'Hats', 'Shorts'], a: 0 },
      { q: 'When do people wear warm coats?', opts: ['In winter', 'In summer', 'In spring'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Before going out', lines: [
      { who: 'Mum', en: 'What is the weather like today?', fa: 'هوا امروز چطوره؟' },
      { who: 'Ali', en: 'It is cold and rainy. I am wearing my jacket.', fa: 'سرد و بارانی است. کاپشنم را پوشیده‌ام.' },
      { who: 'Mum', en: 'Good. Take an umbrella too.', fa: 'خوبه. چتر هم ببر.' },
      { who: 'Ali', en: 'OK. See you in the evening!', fa: 'باشه. عصر می‌بینمت!' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'What is the weather like today?', qFa: 'هوا امروز چطوره؟', model: 'It is sunny and warm today. I am wearing a T-shirt and light shoes.', modelFa: 'امروز آفتابی و گرم است. تی‌شرت و کفش سبک پوشیده‌ام.', skill: 'speaking' },
    { t: 'write', prompt: 'درباره‌ی هوای امروز و لباسی که پوشیده‌ای سه جمله بنویس.', minWords: 15, keywords: ['weather', 'wearing', 'today'], model: 'Today it is cold and windy. I am wearing a warm jacket and black shoes. My sister is wearing a red hat.', modelFa: 'امروز سرد و بادی است. کاپشن گرم و کفش مشکی پوشیده‌ام. خواهرم کلاه قرمز پوشیده است.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a1-23 ─────────────────────────── */
  { id: 'a2-23', unit: 'a2-u6', steps: [
    { t: 'info', html: '<p>گذشته‌ی فعل be: <b>was / were</b> 🕰️</p><table><tr><th>فاعل</th><th>گذشته</th></tr><tr><td>I / he / she / it</td><td>was</td></tr><tr><td>you / we / they</td><td>were</td></tr></table><p><span class="say" data-say="I was at home yesterday.">I was at home yesterday.</span> · <span class="say" data-say="They were at the park.">They were at the park.</span></p><p>منفی: wasn’t / weren’t · سؤال: Was he…? Were they…?</p><div class="tip">wasn’t = was not و weren’t = were not.</div>' },
    { t: 'vocab', title: 'کلمه‌های گذشته‌ی be', items: [
      { w: 'was', fa: 'بود (مفرد)', pr: 'woz', prFa: 'واز', ipa: 'wɒz', emoji: '1️⃣' },
      { w: 'were', fa: 'بودند (جمع)', pr: 'wur', prFa: 'وِر', ipa: 'wɜːr', emoji: '👥' },
      { w: 'yesterday', fa: 'دیروز', pr: 'YES-ter-day', prFa: 'یستِردِی', ipa: 'ˈjestərdeɪ', emoji: '📅' },
      { w: 'last night', fa: 'دیشب', pr: 'last nait', prFa: 'لَست نایت', ipa: 'læst naɪt', emoji: '🌙' },
      { w: 'tired', fa: 'خسته', pr: 'taird', prFa: 'تایرد', ipa: 'taɪərd', emoji: '😴' },
      { w: 'happy', fa: 'خوشحال', pr: 'HAP-ee', prFa: 'هَپی', ipa: 'ˈhæpi', emoji: '😊' },
      { w: 'hungry', fa: 'گرسنه', pr: 'HUN-gree', prFa: 'هَنگری', ipa: 'ˈhʌŋɡri', emoji: '🍽️' },
      { w: 'busy', fa: 'شلوغ، پرمشغله', pr: 'BIZ-ee', prFa: 'بیزی', ipa: 'ˈbɪzi', emoji: '📋' }
    ] },
    { t: 'listen', say: 'I was at home yesterday.', q: 'دیروز کجا بود؟', opts: ['خانه', 'مدرسه', 'پارک'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'They were very tired last night.', q: 'دیشب چطور بودند؟', opts: ['خیلی خسته', 'خیلی خوشحال', 'خیلی گرسنه'], a: 0, skill: 'listening' },
    { t: 'listenpair', pair: ['was', 'were'], a: 0, say: 'was', q: 'کدوم رو شنیدی؟', skill: 'listening' },
    { t: 'choice', show: 'They ___ at the park yesterday.', q: 'کدوم درست است؟', opts: ['were', 'was', 'are'], a: 0, why: 'با they در گذشته were می‌آید.', skill: 'reading' },
    { t: 'fill', text: 'She ___ tired last night.', a: 'was', why: 'با she در گذشته was می‌آید.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «دیروز ما در مدرسه بودیم.»', a: 'We were at school yesterday.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['Was', 'he', 'at', 'home', 'last', 'night'], a: 'Was he at home last night', fa: 'دیشب خانه بود؟', skill: 'writing' },
    { t: 'match', pairs: [['I', 'was'], ['he', 'was'], ['they', 'were'], ['we', 'were'], ['she', 'was']], q: 'فاعل و فعل گذشته‌اش را وصل کن', skill: 'reading' },
    { t: 'read', title: 'Yesterday', text: 'Yesterday was Sunday. I was at home with my family. My father was in the garden and my mother was in the kitchen. My brothers were at the park. In the evening we were all tired but happy.', fa: 'دیروز یکشنبه بود. من با خانواده‌ام در خانه بودم. پدرم در باغ بود و مادرم در آشپزخانه. برادرانم در پارک بودند. عصر همه خسته ولی خوشحال بودیم.', questions: [
      { q: 'Where was the father?', opts: ['In the garden', 'In the kitchen', 'At the park'], a: 0 },
      { q: 'Were the brothers at home?', opts: ['No, they weren’t.', 'Yes, they were.', 'No, he wasn’t.'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Monday morning', lines: [
      { who: 'Sara', en: 'Where were you yesterday?', fa: 'دیروز کجا بودی؟' },
      { who: 'Ali', en: 'I was at my grandmother’s house.', fa: 'خانه‌ی مادربزرگم بودم.' },
      { who: 'Sara', en: 'Was it fun?', fa: 'خوش گذشت؟' },
      { who: 'Ali', en: 'Yes, it was. We were there all day.', fa: 'بله. تمام روز آنجا بودیم.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'Where were you yesterday?', qFa: 'دیروز کجا بودی؟', model: 'I was at school in the morning and at home in the evening. My family was with me.', modelFa: 'صبح در مدرسه بودم و عصر در خانه. خانواده‌ام با من بودند.', skill: 'speaking' },
    { t: 'write', prompt: 'سه جمله درباره‌ی دیروزت بنویس و از was / were استفاده کن.', minWords: 15, keywords: ['was', 'were', 'yesterday'], model: 'Yesterday I was at home. My mother was in the kitchen and my father was at work. My friends were at the park in the afternoon.', modelFa: 'دیروز در خانه بودم. مادرم در آشپزخانه بود و پدرم سر کار. دوستانم بعدازظهر در پارک بودند.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a1-24 ─────────────────────────── */
  { id: 'a2-24', unit: 'a2-u6', steps: [
    { t: 'info', html: '<p>گذشته‌ی ساده با فعل‌های باقاعده: <b>+ ed</b> 🧾</p><table><tr><th>فعل</th><th>گذشته</th></tr><tr><td>walk</td><td>walked</td></tr><tr><td>play</td><td>played</td></tr><tr><td>watch</td><td>watched</td></tr><tr><td>study</td><td>studied</td></tr></table><p><span class="say" data-say="I visited my grandmother last week.">I visited my grandmother last week.</span></p><div class="tip">قاعده‌ی املا: حرف آخر y بعد از بی‌صدا → ied (study → studied) · فعل‌های کوتاه با یک صدادار + بی‌صدا → تکرار (stop → stopped).</div>' },
    { t: 'vocab', title: 'فعل‌های باقاعده در گذشته', items: [
      { w: 'walked', fa: 'راه رفت', pr: 'wokt', prFa: 'واکت', ipa: 'wɔːkt', emoji: '🚶' },
      { w: 'played', fa: 'بازی کرد', pr: 'playd', prFa: 'پلید', ipa: 'pleɪd', emoji: '⚽' },
      { w: 'watched', fa: 'تماشا کرد', pr: 'wocht', prFa: 'واچت', ipa: 'wɒtʃt', emoji: '📺' },
      { w: 'studied', fa: 'درس خواند', pr: 'STUH-deed', prFa: 'استادید', ipa: 'ˈstʌdid', emoji: '📚' },
      { w: 'visited', fa: 'دیدار کرد', pr: 'VIZ-it-id', prFa: 'ویزیتید', ipa: 'ˈvɪzɪtɪd', emoji: '🏠' },
      { w: 'cooked', fa: 'آشپزی کرد', pr: 'kookt', prFa: 'کوکت', ipa: 'kʊkt', emoji: '🍳' },
      { w: 'cleaned', fa: 'تمیز کرد', pr: 'kleend', prFa: 'کلینْد', ipa: 'kliːnd', emoji: '🧹' },
      { w: 'helped', fa: 'کمک کرد', pr: 'helpt', prFa: 'هلپت', ipa: 'helpt', emoji: '🤝' }
    ] },
    { t: 'listen', say: 'I visited my grandmother last week.', q: 'هفته‌ی پیش چه کاری کرد؟', opts: ['مادربزرگش را دید', 'به مادربزرگش زنگ زد', 'با مادربزرگش بازی کرد'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'We played football in the park yesterday.', q: 'دیروز کجا فوتبال بازی کردند؟', opts: ['در پارک', 'در مدرسه', 'در خانه'], a: 0, skill: 'listening' },
    { t: 'listenpair', pair: ['walked', 'worked'], a: 0, say: 'walked', q: 'کدوم رو شنیدی؟', skill: 'listening' },
    { t: 'choice', show: 'She ___ TV last night.', q: 'کدوم درست است؟', opts: ['watched', 'watch', 'watches'], a: 0, why: 'last night نشانه‌ی گذشته است: watched.', skill: 'reading' },
    { t: 'fill', text: 'We ___ football yesterday.', a: 'played', why: 'گذشته‌ی play می‌شود played.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «دیروز به پارک رفتم.»', a: 'I walked to the park yesterday.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['They', 'visited', 'their', 'friends'], a: 'They visited their friends', fa: 'آن‌ها به دوستانشان سر زدند.', skill: 'writing' },
    { t: 'match', pairs: [['walk', 'walked'], ['play', 'played'], ['watch', 'watched'], ['study', 'studied'], ['clean', 'cleaned']], q: 'حال و گذشته رو وصل کن', skill: 'reading' },
    { t: 'read', title: 'Last Weekend', text: 'Last weekend I visited my aunt. We cooked lunch together and then we watched a film. In the afternoon, my cousins played in the garden. I helped my aunt clean the kitchen. We were tired but very happy.', fa: 'آخر هفته‌ی پیش به خانه‌ی خاله‌ام رفتم. با هم ناهار پختیم و بعد فیلم تماشا کردیم. بعدازظهر پسرخاله‌هایم در باغ بازی کردند. به خاله‌ام کمک کردم آشپزخانه را تمیز کند. خسته بودیم ولی خیلی خوشحال.', questions: [
      { q: 'What did they cook?', opts: ['Lunch', 'Breakfast', 'Dinner'], a: 0 },
      { q: 'What did they watch?', opts: ['A film', 'A football match', 'The news'], a: 0 },
      { q: 'Who cleaned the kitchen?', opts: ['The writer and the aunt', 'The cousins', 'Nobody'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'After the weekend', lines: [
      { who: 'Nina', en: 'What did you do last weekend?', fa: 'آخر هفته چیکار کردی؟' },
      { who: 'Reza', en: 'I visited my grandparents. We cooked and talked.', fa: 'به دیدن پدربزرگ و مادربزرگم رفتم. آشپزی کردیم و صحبت کردیم.' },
      { who: 'Nina', en: 'Did you play any games?', fa: 'بازی هم کردید؟' },
      { who: 'Reza', en: 'Yes, we played chess in the evening.', fa: 'بله، عصر شطرنج بازی کردیم.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'What did you do last weekend?', qFa: 'آخر هفته چیکار کردی؟', model: 'I visited my friends and we played football. Then I studied English at home.', modelFa: 'به دیدن دوستانم رفتم و فوتبال بازی کردیم. بعد در خانه انگلیسی خواندم.', skill: 'speaking' },
    { t: 'write', prompt: 'سه جمله درباره‌ی آخر هفته‌ات با فعل‌های باقاعده‌ی گذشته بنویس.', minWords: 15, keywords: ['visited', 'played', 'watched', 'cooked'], model: 'Last weekend I visited my cousin. We cooked dinner and watched a film. I cleaned my room on Sunday.', modelFa: 'آخر هفته به دیدن پسرخاله‌ام رفتم. شام پختیم و فیلم دیدیم. یکشنبه اتاقم را تمیز کردم.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a1-25 ─────────────────────────── */
  { id: 'a2-25', unit: 'a2-u6', steps: [
    { t: 'info', html: '<p>منفی و سؤال در گذشته‌ی ساده ❓</p><table><tr><th>نوع</th><th>ساختار</th><th>مثال</th></tr><tr><td>منفی</td><td>didn’t + فعل ساده</td><td>I didn’t watch TV.</td></tr><tr><td>سؤال</td><td>Did + فاعل + فعل ساده؟</td><td>Did you go?</td></tr></table><p>جواب کوتاه: Yes, I did. / No, I didn’t.</p><div class="tip">در منفی و سؤال، فعل به حالت ساده برمی‌گردد: Did you <b>go</b>? (نه went).</div>' },
    { t: 'vocab', title: 'کلمه‌های گذشته', items: [
      { w: 'did', fa: 'انجام داد (کمکی)', pr: 'did', prFa: 'دید', ipa: 'dɪd', emoji: '✅' },
      { w: 'didn’t', fa: 'انجام نداد', pr: 'DID-ənt', prFa: 'دیدِنت', ipa: 'ˈdɪdənt', emoji: '❌' },
      { w: 'last week', fa: 'هفته‌ی پیش', pr: 'last week', prFa: 'لَست ویک', ipa: 'læst wiːk', emoji: '📅' },
      { w: 'ago', fa: 'پیش', pr: 'ə-GOH', prFa: 'اِگو', ipa: 'əˈɡoʊ', emoji: '⏪' },
      { w: 'weekend', fa: 'آخر هفته', pr: 'WEEK-end', prFa: 'ویکِند', ipa: 'ˈwiːkend', emoji: '🗓️' },
      { w: 'film', fa: 'فیلم', pr: 'film', prFa: 'فیلم', ipa: 'fɪlm', emoji: '🎬' }
    ] },
    { t: 'listen', say: 'I didn’t watch TV last night.', q: 'دیشب چه کاری نکرد؟', opts: ['تلویزیون تماشا نکرد', 'فیلم ندید', 'بازی نکرد'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'Did you go to school yesterday?', q: 'کدوم سؤال رو شنیدی؟', opts: ['Did you go to school yesterday?', 'Do you go to school yesterday?', 'Did you went to school yesterday?'], a: 0, skill: 'listening' },
    { t: 'listenpair', pair: ['did', 'deed'], a: 0, say: 'did', q: 'کدوم رو شنیدی؟', skill: 'listening' },
    { t: 'choice', show: '___ you see the film last night?', q: 'کدوم درست است؟', opts: ['Did', 'Do', 'Was'], a: 0, why: 'برای سؤال گذشته: Did + فاعل + فعل ساده.', skill: 'reading' },
    { t: 'fill', text: 'She ___ not call me yesterday.', a: 'did', why: 'منفی گذشته: did not (didn’t) + فعل ساده.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «دیروز فوتبال بازی نکردم.»', a: 'I didn’t play football yesterday.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['Did', 'you', 'see', 'the', 'film'], a: 'Did you see the film', fa: 'فیلم را دیدی؟', skill: 'writing' },
    { t: 'match', pairs: [['Did you go?', 'Yes, I did.'], ['Did she call?', 'No, she didn’t.'], ['Did they play?', 'Yes, they did.'], ['Did he study?', 'No, he didn’t.']], q: 'سؤال و جواب رو وصل کن', skill: 'reading' },
    { t: 'read', title: 'A Busy Sunday', text: 'Last Sunday I didn’t go to work. I stayed at home. In the morning I cleaned the house. I didn’t cook lunch because my wife cooked. In the afternoon we didn’t watch TV; we went for a walk. Did you have a good Sunday?', fa: 'یکشنبه‌ی پیش سر کار نرفتم. خانه ماندم. صبح خانه را تمیز کردم. ناهار نپختم چون همسرم پخت. بعدازظهر تلویزیون تماشا نکردیم؛ قدم زدیم. یکشنبه‌ی خوبی داشتی؟', questions: [
      { q: 'Did the writer go to work?', opts: ['No, he didn’t.', 'Yes, he did.', 'Yes, he was.'], a: 0 },
      { q: 'Who cooked lunch?', opts: ['His wife', 'He did', 'Nobody'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Monday chat', lines: [
      { who: 'Sara', en: 'Did you watch the match yesterday?', fa: 'دیروز مسابقه را دیدی؟' },
      { who: 'Ali', en: 'No, I didn’t. I was very busy.', fa: 'نه، ندیدم. خیلی سرم شلوغ بود.' },
      { who: 'Sara', en: 'Did you finish your work?', fa: 'کارت را تمام کردی؟' },
      { who: 'Ali', en: 'Yes, I did. I worked until nine.', fa: 'بله. تا نُه کار کردم.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'Did you do anything interesting last weekend?', qFa: 'آخر هفته کار جالبی کردی؟', model: 'Yes, I did. I visited my friends and we played football. I didn’t study on Sunday.', modelFa: 'بله. به دیدن دوستانم رفتم و فوتبال بازی کردیم. یکشنبه درس نخواندم.', skill: 'speaking' },
    { t: 'write', prompt: 'دو جمله درباره‌ی کاری که دیروز انجام دادی و دو جمله درباره‌ی کاری که انجام ندادی بنویس.', minWords: 16, keywords: ['did', 'didn’t', 'yesterday'], model: 'Yesterday I studied English and I helped my mother. I didn’t watch TV and I didn’t play games.', modelFa: 'دیروز انگلیسی خواندم و به مادرم کمک کردم. تلویزیون تماشا نکردم و بازی نکردم.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a1-26 ─────────────────────────── */
  { id: 'a2-26', unit: 'a2-u6', steps: [
    { t: 'info', html: '<p>آخر هفته‌ات چطور بود؟ 🗓️</p><p>برای گفتن اتفاقات گذشته از گذشته‌ی ساده استفاده کن: <span class="say" data-say="On Saturday morning I visited my friends.">On Saturday morning I visited my friends.</span></p><p>ترتیب کارها: first، then، after that، finally.</p><table><tr><th>کلمه</th><th>معنی</th></tr><tr><td>first</td><td>اول</td></tr><tr><td>then</td><td>بعد</td></tr><tr><td>after that</td><td>بعد از آن</td></tr><tr><td>finally</td><td>در آخر</td></tr></table><div class="tip">برای روزها از on استفاده کن: on Saturday، on Friday evening.</div>' },
    { t: 'vocab', title: 'برنامه‌ی آخر هفته', items: [
      { w: 'morning', fa: 'صبح', pr: 'MOR-ning', prFa: 'مورنینگ', ipa: 'ˈmɔːrnɪŋ', emoji: '🌅' },
      { w: 'afternoon', fa: 'بعدازظهر', pr: 'af-ter-NOON', prFa: 'افترنون', ipa: 'ˌæftərˈnuːn', emoji: '🌤️' },
      { w: 'evening', fa: 'عصر', pr: 'EEV-ning', prFa: 'ایونینگ', ipa: 'ˈiːvnɪŋ', emoji: '🌆' },
      { w: 'friend', fa: 'دوست', pr: 'frend', prFa: 'فرِند', ipa: 'frend', emoji: '🤝' },
      { w: 'restaurant', fa: 'رستوران', pr: 'RES-tuh-rant', prFa: 'رستورانت', ipa: 'ˈrestərɑːnt', emoji: '🍽️' },
      { w: 'park', fa: 'پارک', pr: 'park', prFa: 'پارک', ipa: 'pɑːrk', emoji: '🌳' },
      { w: 'first', fa: 'اول', pr: 'furst', prFa: 'فِرست', ipa: 'fɜːrst', emoji: '1️⃣' },
      { w: 'finally', fa: 'در آخر', pr: 'FAI-nə-lee', prFa: 'فاینِلی', ipa: 'ˈfaɪnəli', emoji: '🏁' }
    ] },
    { t: 'listen', say: 'On Saturday morning I visited my friends.', q: 'صبح شنبه چه کاری کرد؟', opts: ['به دیدن دوستانش رفت', 'در خانه ماند', 'به رستوران رفت'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'We ate dinner at a restaurant and then we walked in the park.', q: 'بعد از شام چه کاری کردند؟', opts: ['در پارک قدم زدند', 'به خانه رفتند', 'فیلم دیدند'], a: 0, skill: 'listening' },
    { t: 'listenpair', pair: ['ate', 'eight'], a: 0, say: 'ate', q: 'کدوم رو شنیدی؟', skill: 'listening' },
    { t: 'choice', show: 'On Sunday I ___ at home.', q: 'کدوم درست است؟', opts: ['stayed', 'stay', 'stays'], a: 0, why: 'گذشته‌ی stay می‌شود stayed.', skill: 'reading' },
    { t: 'fill', text: 'We ___ dinner at a restaurant last night.', a: 'ate', why: 'گذشته‌ی eat می‌شود ate.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «آخر هفته به پارک رفتم.»', a: 'I went to the park last weekend.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['I', 'visited', 'my', 'friends', 'on', 'Friday'], a: 'I visited my friends on Friday', fa: 'جمعه به دیدن دوستانم رفتم.', skill: 'writing' },
    { t: 'match', pairs: [['first', 'اول'], ['then', 'بعد'], ['after that', 'بعد از آن'], ['finally', 'در آخر']], q: 'کلمه‌های ترتیب را وصل کن', skill: 'reading' },
    { t: 'read', title: 'My Weekend', text: 'Last weekend was great. On Saturday morning I visited my friends. We played football in the park. Then we ate lunch at a small restaurant. In the evening I watched a film at home. On Sunday I stayed with my family and we cooked dinner together.', fa: 'آخر هفته‌ی پیش عالی بود. صبح شنبه به دیدن دوستانم رفتم. در پارک فوتبال بازی کردیم. بعد در یک رستوران کوچک ناهار خوردیم. عصر در خانه فیلم دیدم. یکشنبه با خانواده‌ام ماندم و با هم شام پختیم.', questions: [
      { q: 'What did they do on Saturday morning?', opts: ['Played football', 'Watched a film', 'Cooked dinner'], a: 0 },
      { q: 'Where did they eat lunch?', opts: ['At a small restaurant', 'At home', 'In the park'], a: 0 },
      { q: 'What did the writer do on Sunday?', opts: ['Stayed with family', 'Visited friends', 'Went to work'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Talking about the weekend', lines: [
      { who: 'Mina', en: 'How was your weekend?', fa: 'آخر هفته‌ات چطور بود؟' },
      { who: 'Omid', en: 'It was great. On Saturday I visited my cousin.', fa: 'عالی بود. شنبه به دیدن پسرخاله‌ام رفتم.' },
      { who: 'Mina', en: 'What did you do there?', fa: 'آنجا چیکار کردید؟' },
      { who: 'Omid', en: 'We cooked lunch and then we played chess.', fa: 'ناهار پختیم و بعد شطرنج بازی کردیم.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'Tell me about your weekend.', qFa: 'درباره‌ی آخر هفته‌ات بگو.', model: 'On Saturday I visited my grandparents. We cooked lunch and talked. On Sunday I studied English and watched a film.', modelFa: 'شنبه به دیدن پدربزرگ و مادربزرگم رفتم. ناهار پختیم و صحبت کردیم. یکشنبه انگلیسی خواندم و فیلم دیدم.', skill: 'speaking' },
    { t: 'write', prompt: 'یک پاراگراف کوتاه درباره‌ی آخر هفته‌ات بنویس و از first، then و finally استفاده کن.', minWords: 20, keywords: ['first', 'then', 'finally', 'visited'], model: 'First, on Saturday morning I visited my friends. We played football and ate lunch together. Then I went home and watched a film. Finally, on Sunday I stayed with my family.', modelFa: 'اول، صبح شنبه به دیدن دوستانم رفتم. فوتبال بازی کردیم و با هم ناهار خوردیم. بعد به خانه رفتم و فیلم دیدم. در آخر، یکشنبه با خانواده‌ام ماندم.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a1-27 ─────────────────────────── */
  { id: 'a2-27', unit: 'a2-u7', steps: [
    { t: 'info', html: '<p>جمله‌های امری برای دستور، راهنمایی و درخواست 🚦</p><p>مثبت: <b>فعل ساده</b> + بقیه‌ی جمله → <span class="say" data-say="Close the door.">Close the door.</span></p><p>منفی: <b>Don’t</b> + فعل ساده → <span class="say" data-say="Don’t be late.">Don’t be late.</span></p><p>مؤدبانه: <b>Please</b> + جمله → Please sit down.</p><div class="tip">در جمله‌ی امری فاعل نمی‌آید: «You close the door» دستور نیست، جمله‌ی خبری است.</div>' },
    { t: 'vocab', title: 'فعل‌های امری', items: [
      { w: 'open', fa: 'باز کردن', pr: 'OH-pən', prFa: 'اوپِن', ipa: 'ˈoʊpən', emoji: '🚪' },
      { w: 'close', fa: 'بستن', pr: 'klohz', prFa: 'کلوز', ipa: 'kloʊz', emoji: '🚪' },
      { w: 'sit', fa: 'نشستن', pr: 'sit', prFa: 'سیت', ipa: 'sɪt', emoji: '🪑' },
      { w: 'stand', fa: 'ایستادن', pr: 'stand', prFa: 'استَند', ipa: 'stænd', emoji: '🧍' },
      { w: 'turn', fa: 'پیچیدن، چرخاندن', pr: 'turn', prFa: 'تِرن', ipa: 'tɜːrn', emoji: '↩️' },
      { w: 'wait', fa: 'صبر کردن', pr: 'wayt', prFa: 'ویت', ipa: 'weɪt', emoji: '⏳' },
      { w: 'listen', fa: 'گوش دادن', pr: 'LIS-ən', prFa: 'لیسِن', ipa: 'ˈlɪsən', emoji: '👂' },
      { w: 'look', fa: 'نگاه کردن', pr: 'look', prFa: 'لوک', ipa: 'lʊk', emoji: '👀' }
    ] },
    { t: 'listen', say: 'Please close the door.', q: 'چه چیزی خواست؟', opts: ['در را ببند', 'پنجره را باز کن', 'بنشین'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'Don’t be late for school.', q: 'چه کاری را نباید بکند؟', opts: ['دیر به مدرسه برود', 'زود بخوابد', 'درس بخواند'], a: 0, skill: 'listening' },
    { t: 'listenpair', pair: ['sit', 'seat'], a: 0, say: 'sit', q: 'کدوم رو شنیدی؟', skill: 'listening' },
    { t: 'choice', show: '___ talk in the library.', q: 'کدوم درست است؟', opts: ['Don’t', 'Doesn’t', 'Not'], a: 0, why: 'منفی امری: Don’t + فعل ساده.', skill: 'reading' },
    { t: 'fill', text: '___ left at the corner.', a: 'Turn', why: 'جمله‌ی امری با فعل ساده شروع می‌شود: Turn left.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «لطفاً پنجره را باز کن.»', a: 'Please open the window.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['Don’t', 'be', 'late'], a: 'Don’t be late', fa: 'دیر نکن.', skill: 'writing' },
    { t: 'match', pairs: [['open', 'باز کن'], ['close', 'ببند'], ['sit down', 'بنشین'], ['stand up', 'بایست'], ['wait', 'صبر کن']], q: 'دستور و معنی رو وصل کن', skill: 'reading' },
    { t: 'read', title: 'Instructions', text: 'Welcome to our school. Please come in and close the door. Sit down and wait for the teacher. Don’t use your phone in class. Open your book and listen carefully. If you have a question, put up your hand. Don’t be afraid to ask.', fa: 'به مدرسه‌ی ما خوش آمدید. لطفاً داخل شوید و در را ببندید. بنشینید و منتظر معلم بمانید. در کلاس از گوشی استفاده نکنید. کتابتان را باز کنید و با دقت گوش دهید. اگر سؤالی دارید، دستتان را بالا ببرید. از پرسیدن نترسید.', questions: [
      { q: 'What should you do with your phone?', opts: ['Don’t use it in class.', 'Use it in class.', 'Give it to a friend.'], a: 0 },
      { q: 'What should you do if you have a question?', opts: ['Put up your hand', 'Leave the class', 'Close your book'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Asking for directions', lines: [
      { who: 'Tourist', en: 'Excuse me, how can I get to the museum?', fa: 'ببخشید، چطور به موزه بروم؟' },
      { who: 'Ali', en: 'Go straight and turn left at the bank.', fa: 'مستقیم برو و سر بانک به چپ بپیچ.' },
      { who: 'Tourist', en: 'Is it far?', fa: 'دور است؟' },
      { who: 'Ali', en: 'No, it isn’t. Don’t take a taxi. Walk for five minutes.', fa: 'نه. تاکسی نگیر. پنج دقیقه پیاده برو.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'Give me three instructions for using a phone.', qFa: 'سه دستور برای استفاده از گوشی بگو.', model: 'First, turn on the phone. Then open the app. Don’t forget to charge it at night.', modelFa: 'اول گوشی را روشن کن. بعد اپ را باز کن. فراموش نکن شب شارژش کنی.', skill: 'speaking' },
    { t: 'write', prompt: 'سه دستور برای کلاس یا محل کارت بنویس (مثبت و منفی).', minWords: 14, keywords: ['open', 'close', 'Don’t'], model: 'Please open your books. Listen carefully. Don’t talk in class.', modelFa: 'لطفاً کتاب‌هایتان را باز کنید. با دقت گوش دهید. در کلاس صحبت نکنید.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a1-28 ─────────────────────────── */
  { id: 'a2-28', unit: 'a2-u7', steps: [
    { t: 'info', html: '<p>حروف اضافه‌ی زمان: <b>in / on / at</b> ⏰</p><table><tr><th>حرف</th><th>کجا؟</th><th>مثال</th></tr><tr><td>in</td><td>ماه، سال، فصل، بخش روز</td><td>in May, in 2026, in the morning</td></tr><tr><td>on</td><td>روز، تاریخ</td><td>on Monday, on 5 May</td></tr><tr><td>at</td><td>ساعت، night، weekend</td><td>at seven, at night, at the weekend</td></tr></table><div class="tip">استثناها: at night، at noon، at the weekend. برای «آخر هفته» در انگلیسی آمریکایی on the weekend هم رایج است.</div>' },
    { t: 'vocab', title: 'زمان و قرار', items: [
      { w: 'in', fa: 'در (ماه/سال)', pr: 'in', prFa: 'این', ipa: 'ɪn', emoji: '📅' },
      { w: 'on', fa: 'در (روز)', pr: 'on', prFa: 'آن', ipa: 'ɒn', emoji: '📆' },
      { w: 'at', fa: 'در (ساعت)', pr: 'at', prFa: 'اَت', ipa: 'æt', emoji: '🕖' },
      { w: 'morning', fa: 'صبح', pr: 'MOR-ning', prFa: 'مورنینگ', ipa: 'ˈmɔːrnɪŋ', emoji: '🌅' },
      { w: 'night', fa: 'شب', pr: 'nait', prFa: 'نایت', ipa: 'naɪt', emoji: '🌙' },
      { w: 'weekend', fa: 'آخر هفته', pr: 'WEEK-end', prFa: 'ویکِند', ipa: 'ˈwiːkend', emoji: '🗓️' }
    ] },
    { t: 'listen', say: 'The class starts at nine on Monday.', q: 'کلاس کِی شروع می‌شود؟', opts: ['دوشنبه ساعت نُه', 'یکشنبه ساعت نُه', 'دوشنبه ساعت هشت'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'My birthday is in May.', q: 'تولدش چه ماهی است؟', opts: ['مه', 'مارس', 'ژوئن'], a: 0, skill: 'listening' },
    { t: 'listenpair', pair: ['in', 'on'], a: 0, say: 'in', q: 'کدوم رو شنیدی؟', skill: 'listening' },
    { t: 'choice', show: 'My birthday is ___ May.', q: 'کدوم درست است؟', opts: ['in', 'on', 'at'], a: 0, why: 'برای ماه از in استفاده می‌کنیم: in May.', skill: 'reading' },
    { t: 'fill', text: 'We have a party ___ Friday.', a: 'on', why: 'برای روز از on استفاده می‌کنیم: on Friday.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «من ساعت هفت بیدار می‌شوم.»', a: 'I get up at seven.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['The', 'film', 'starts', 'at', 'eight'], a: 'The film starts at eight', fa: 'فیلم ساعت هشت شروع می‌شود.', skill: 'writing' },
    { t: 'match', pairs: [['in May', 'در ماه مه'], ['on Monday', 'روز دوشنبه'], ['at seven', 'ساعت هفت'], ['at night', 'شب'], ['in the morning', 'صبح']], q: 'عبارت و معنی رو وصل کن', skill: 'reading' },
    { t: 'read', title: 'My Week', text: 'I work from Monday to Friday. On Monday morning I have a meeting at nine. In the afternoon I answer emails. At the weekend I don’t work. In summer I go to the beach, and in winter I stay at home. My birthday is on 12 March.', fa: 'دوشنبه تا جمعه کار می‌کنم. صبح دوشنبه ساعت نُه جلسه دارم. بعدازظهر به ایمیل‌ها جواب می‌دهم. آخر هفته کار نمی‌کنم. تابستان به ساحل می‌روم و زمستان خانه می‌مانم. تولدم ۱۲ مارس است.', questions: [
      { q: 'When is the meeting?', opts: ['On Monday at nine', 'On Friday at nine', 'On Monday at seven'], a: 0 },
      { q: 'What does he do in summer?', opts: ['He goes to the beach', 'He stays at home', 'He works'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Making a plan', lines: [
      { who: 'Nina', en: 'When is your English class?', fa: 'کلاس انگلیسی‌ات کِیه؟' },
      { who: 'Reza', en: 'It is on Tuesday and Thursday at six.', fa: 'سه‌شنبه و پنجشنبه ساعت شش.' },
      { who: 'Nina', en: 'Do you have class in the morning?', fa: 'صبح کلاس داری؟' },
      { who: 'Reza', en: 'No, only in the evening. At the weekend I study at home.', fa: 'نه، فقط عصر. آخر هفته خانه درس می‌خوانم.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'When is your birthday?', qFa: 'تولدت کِیه؟', model: 'My birthday is in March. It is on 15 March this year.', modelFa: 'تولدم در ماه مارس است. امسال ۱۵ مارس است.', skill: 'speaking' },
    { t: 'write', prompt: 'سه جمله درباره‌ی برنامه‌ی هفتگی‌ات بنویس و in/on/at را درست به‌کار ببر.', minWords: 16, keywords: ['in', 'on', 'at'], model: 'I study English on Monday and Wednesday. I work at nine in the morning. At the weekend I rest at home.', modelFa: 'دوشنبه و چهارشنبه انگلیسی می‌خوانم. صبح ساعت نُه کار می‌کنم. آخر هفته خانه استراحت می‌کنم.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a1-29 ─────────────────────────── */
  { id: 'a2-29', unit: 'a2-u7', steps: [
    { t: 'info', html: '<p>مقایسه‌ی ساده با <b>-er</b> و <b>more</b> ⚖️</p><table><tr><th>صفت</th><th>مقایسه</th></tr><tr><td>big</td><td>bigger</td></tr><tr><td>fast</td><td>faster</td></tr><tr><td>expensive</td><td>more expensive</td></tr><tr><td>good</td><td>better</td></tr></table><p><span class="say" data-say="My brother is taller than me.">My brother is taller than me.</span></p><div class="tip">صفت‌های بلند (سه هجا یا بیشتر) با more می‌آیند: more beautiful، more expensive. بی‌قاعده: good → better، bad → worse.</div>' },
    { t: 'vocab', title: 'صفت‌های مقایسه', items: [
      { w: 'bigger', fa: 'بزرگ‌تر', pr: 'BIG-er', prFa: 'بیگِر', ipa: 'ˈbɪɡər', emoji: '🐘' },
      { w: 'smaller', fa: 'کوچک‌تر', pr: 'SMOL-er', prFa: 'اسمولِر', ipa: 'ˈsmɔːlər', emoji: '🐜' },
      { w: 'faster', fa: 'سریع‌تر', pr: 'FAS-ter', prFa: 'فَستِر', ipa: 'ˈfæstər', emoji: '🏎️' },
      { w: 'older', fa: 'مسن‌تر', pr: 'OHL-der', prFa: 'اولدِر', ipa: 'ˈoʊldər', emoji: '👴' },
      { w: 'younger', fa: 'جوان‌تر', pr: 'YUN-ger', prFa: 'یانگِر', ipa: 'ˈjʌŋɡər', emoji: '🧒' },
      { w: 'more expensive', fa: 'گران‌تر', pr: 'mor ik-SPEN-siv', prFa: 'مور اِکسپنسیو', ipa: 'mɔːr ɪkˈspensɪv', emoji: '💸' },
      { w: 'cheaper', fa: 'ارزان‌تر', pr: 'CHEE-per', prFa: 'چیپِر', ipa: 'ˈtʃiːpər', emoji: '🏷️' }
    ] },
    { t: 'listen', say: 'My brother is taller than me.', q: 'کدوم جمله رو شنیدی؟', opts: ['My brother is taller than me.', 'My brother is older than me.', 'My sister is taller than me.'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'This car is more expensive than that one.', q: 'این ماشین چطور است؟', opts: ['گران‌تر', 'ارزان‌تر', 'سریع‌تر'], a: 0, skill: 'listening' },
    { t: 'listenpair', pair: ['cheaper', 'cheaper'], a: 0, say: 'cheaper', q: 'کدوم رو شنیدی؟', skill: 'listening' },
    { t: 'choice', show: 'This bag is ___ than that one.', q: 'کدوم درست است؟', opts: ['cheaper', 'cheap', 'cheapest'], a: 0, why: 'برای مقایسه‌ی دو چیز: cheaper than.', skill: 'reading' },
    { t: 'fill', text: 'Tehran is ___ than Shiraz.', a: 'bigger', why: 'گذشته‌ی صفت big با تکرار حرف آخر: bigger.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «ماشین من از ماشین تو سریع‌تر است.»', a: 'My car is faster than your car.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['She', 'is', 'older', 'than', 'me'], a: 'She is older than me', fa: 'او از من مسن‌تر است.', skill: 'writing' },
    { t: 'match', pairs: [['big', 'bigger'], ['fast', 'faster'], ['good', 'better'], ['expensive', 'more expensive'], ['bad', 'worse']], q: 'صفت و مقایسه‌اش را وصل کن', skill: 'reading' },
    { t: 'read', title: 'Two Cities', text: 'Tehran is bigger than Shiraz. It is also busier and more expensive. But Shiraz is quieter and its weather is nicer in spring. My city is smaller than both, but I think it is the best place for me.', fa: 'تهران از شیراز بزرگ‌تر است. شلوغ‌تر و گران‌تر هم هست. ولی شیراز آرام‌تر است و هوایش در بهار بهتر است. شهر من از هر دو کوچک‌تر است، ولی فکر می‌کنم بهترین جای من است.', questions: [
      { q: 'Which city is bigger?', opts: ['Tehran', 'Shiraz', 'The writer’s city'], a: 0 },
      { q: 'Which city is quieter?', opts: ['Shiraz', 'Tehran', 'Both'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Comparing phones', lines: [
      { who: 'Ali', en: 'Which phone is better?', fa: 'کدوم گوشی بهتره؟' },
      { who: 'Sara', en: 'This one is newer and faster, but it is more expensive.', fa: 'این یکی جدیدتر و سریع‌تره، ولی گران‌تره.' },
      { who: 'Ali', en: 'Is the other one cheaper?', fa: 'اون یکی ارزان‌تره؟' },
      { who: 'Sara', en: 'Yes, and it is smaller too.', fa: 'بله، و کوچک‌تر هم هست.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'Compare your city with Tehran.', qFa: 'شهرت را با تهران مقایسه کن.', model: 'My city is smaller and quieter than Tehran. It is also cheaper, but it is not as busy.', modelFa: 'شهر من از تهران کوچک‌تر و آرام‌تر است. ارزان‌تر هم هست، ولی به شلوغی تهران نیست.', skill: 'speaking' },
    { t: 'write', prompt: 'دو چیز را با هم مقایسه کن و سه جمله با -er / more بنویس.', minWords: 15, keywords: ['than', 'bigger', 'more'], model: 'My room is smaller than my brother’s room. My computer is newer and faster than his computer. But his phone is more expensive than mine.', modelFa: 'اتاق من از اتاق برادرم کوچک‌تر است. کامپیوتر من جدیدتر و سریع‌تر از کامپیوتر اوست. ولی گوشی او از مال من گران‌تر است.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a1-30 ─────────────────────────── */
  { id: 'a2-30', unit: 'a2-u7', steps: [
    { t: 'info', html: '<p>جمع‌بندی A1: سفر و هتل 🧳</p><p>در هتل: <span class="say" data-say="I have a reservation for two nights.">I have a reservation for two nights.</span> · <span class="say" data-say="Can I have the key, please?">Can I have the key, please?</span></p><table><tr><th>عبارت</th><th>معنی</th></tr><tr><td>a single room</td><td>اتاق یک‌نفره</td></tr><tr><td>a double room</td><td>اتاق دونفره</td></tr><tr><td>breakfast included</td><td>صبحانه شامل</td></tr><tr><td>check out</td><td>تسویه کردن</td></tr></table><div class="tip">در این درس همه‌ی زمان‌های A1 را مرور می‌کنی: حال ساده، حال استمراری، گذشته و مقایسه.</div>' },
    { t: 'vocab', title: 'سفر و هتل', items: [
      { w: 'hotel', fa: 'هتل', pr: 'hoh-TEL', prFa: 'هوتل', ipa: 'hoʊˈtel', emoji: '🏨' },
      { w: 'room', fa: 'اتاق', pr: 'room', prFa: 'روم', ipa: 'ruːm', emoji: '🛏️' },
      { w: 'key', fa: 'کلید', pr: 'kee', prFa: 'کی', ipa: 'kiː', emoji: '🔑' },
      { w: 'reservation', fa: 'رزرو', pr: 'rez-er-VAY-shən', prFa: 'رزروِیشِن', ipa: 'ˌrezərˈveɪʃn', emoji: '📝' },
      { w: 'breakfast', fa: 'صبحانه', pr: 'BREK-fəst', prFa: 'برِکفِست', ipa: 'ˈbrekfəst', emoji: '🍳' },
      { w: 'airport', fa: 'فرودگاه', pr: 'AIR-port', prFa: 'ایرپورت', ipa: 'ˈeərpɔːrt', emoji: '✈️' },
      { w: 'ticket', fa: 'بلیت', pr: 'TIK-it', prFa: 'تیکِت', ipa: 'ˈtɪkɪt', emoji: '🎫' },
      { w: 'luggage', fa: 'چمدان و بار', pr: 'LUG-ij', prFa: 'لاگِج', ipa: 'ˈlʌɡɪdʒ', emoji: '🧳' }
    ] },
    { t: 'listen', say: 'I have a reservation for two nights.', q: 'چند شب رزرو کرده؟', opts: ['دو شب', 'یک شب', 'سه شب'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'The airport is near the hotel.', q: 'فرودگاه کجاست؟', opts: ['نزدیک هتل', 'دور از هتل', 'داخل هتل'], a: 0, skill: 'listening' },
    { t: 'listenpair', pair: ['hotel', 'hostel'], a: 0, say: 'hotel', q: 'کدوم رو شنیدی؟', skill: 'listening' },
    { t: 'choice', show: '___ you like a room with a view?', q: 'کدوم درست است؟', opts: ['Would', 'Do', 'Are'], a: 0, why: 'پیشنهاد مؤدبانه: Would you like…?', skill: 'reading' },
    { t: 'fill', text: 'We stayed ___ a small hotel near the beach.', a: 'in', why: 'برای اقامت در هتل از in استفاده می‌کنیم: in a hotel.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «من یک اتاق برای دو شب می‌خواهم.»', a: 'I want a room for two nights.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['Can', 'I', 'have', 'the', 'key', 'please'], a: 'Can I have the key please', fa: 'می‌توانم کلید را بگیرم، لطفاً؟', skill: 'writing' },
    { t: 'match', pairs: [['hotel', 'هتل'], ['room', 'اتاق'], ['key', 'کلید'], ['breakfast', 'صبحانه'], ['ticket', 'بلیت']], q: 'کلمه و معنی رو وصل کن', skill: 'reading' },
    { t: 'read', title: 'A Trip to Isfahan', text: 'Last month I travelled to Isfahan. I stayed in a small hotel near the river. The room was clean and the breakfast was good. In the morning I visited the old bridges. In the afternoon I walked in the bazaar and bought a gift for my family. The weather was sunny and warm. I want to go there again next year.', fa: 'ماه پیش به اصفهان سفر کردم. در هتل کوچکی نزدیک رودخانه اقامت کردم. اتاق تمیز بود و صبحانه خوب. صبح از پل‌های قدیمی دیدن کردم. بعدازظهر در بازار قدم زدم و برای خانواده‌ام هدیه خریدم. هوا آفتابی و گرم بود. سال بعد می‌خواهم دوباره بروم.', questions: [
      { q: 'Where did the writer stay?', opts: ['In a small hotel near the river', 'In a big hotel near the airport', 'At a friend’s house'], a: 0 },
      { q: 'What did the writer buy?', opts: ['A gift for the family', 'A new phone', 'A ticket'], a: 0 },
      { q: 'What was the weather like?', opts: ['Sunny and warm', 'Cold and rainy', 'Snowy'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Hotel check-in', lines: [
      { who: 'Receptionist', en: 'Good evening! Can I help you?', fa: 'عصر بخیر! می‌توانم کمکتان کنم؟' },
      { who: 'Guest', en: 'Yes, I have a reservation for two nights.', fa: 'بله، برای دو شب رزرو دارم.' },
      { who: 'Receptionist', en: 'What is your name, please?', fa: 'اسمتان چیست، لطفاً؟' },
      { who: 'Guest', en: 'Ali Rezaei. Is breakfast included?', fa: 'علی رضایی. صبحانه شامل است؟' },
      { who: 'Receptionist', en: 'Yes, it is. Here is your key. Your room is on the second floor.', fa: 'بله. این کلید شما. اتاقتان در طبقه‌ی دوم است.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'You are at a hotel. Ask for a room for two nights.', qFa: 'در هتل هستی. برای دو شب اتاق بخواه.', model: 'Hello, I would like a double room for two nights. Is breakfast included?', modelFa: 'سلام، یک اتاق دونفره برای دو شب می‌خواهم. صبحانه شامل است؟', skill: 'speaking' },
    { t: 'write', prompt: 'درباره‌ی یک سفر واقعی یا خیالی سه جمله بنویس: کجا رفتی، کجا ماندی، چه کاری کردی.', minWords: 18, keywords: ['went', 'stayed', 'visited'], model: 'Last summer I went to the north of Iran. I stayed in a small hotel near the sea. I visited the forest and ate good food.', modelFa: 'تابستان پیش به شمال ایران رفتم. در هتل کوچکی نزدیک دریا ماندم. به جنگل رفتم و غذای خوب خوردم.', skill: 'writing' }
  ] }

  ]);
})();

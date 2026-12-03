/* LingoLab — A1 lessons: everyday life, work & people (a1-01 … a1-09) */
(function () {
  'use strict';
  const D = window.LL.Data;
  D.addLessons([

  /* ─────────────────────────── a1-01 ─────────────────────────── */
  { id: 'a2-01', unit: 'a2-u1', steps: [
    { t: 'info', html: '<p>حال ساده برای کارهای همیشگی 📅</p><p>با I / you / we / they فعل <b>تغییر نمی‌کند</b>: <span class="say" data-say="I work every day.">I work every day.</span></p><table><tr><th>مثبت</th><th>منفی</th><th>سؤال</th></tr><tr><td>I work.</td><td>I don’t work.</td><td>Do I work?</td></tr><tr><td>They play.</td><td>They don’t play.</td><td>Do they play?</td></tr></table><div class="tip">don’t = do not. برای منفی و سؤال به فعل کمکی do نیاز داری.</div>' },
    { t: 'vocab', title: 'کارهای روزانه', items: [
      { w: 'work', fa: 'کار کردن', pr: 'wurk', prFa: 'وُرک', ipa: 'wɜːrk', emoji: '💼' },
      { w: 'live', fa: 'زندگی کردن', pr: 'liv', prFa: 'لیو', ipa: 'lɪv', emoji: '🏠' },
      { w: 'study', fa: 'درس خواندن', pr: 'STUH-dee', prFa: 'استادی', ipa: 'ˈstʌdi', emoji: '📚' },
      { w: 'play', fa: 'بازی کردن', pr: 'play', prFa: 'پلی', ipa: 'pleɪ', emoji: '⚽' },
      { w: 'like', fa: 'دوست داشتن', pr: 'laik', prFa: 'لایک', ipa: 'laɪk', emoji: '❤️' },
      { w: 'every day', fa: 'هر روز', pr: 'EV-ree day', prFa: 'اِوری دِی', ipa: 'ˈevri deɪ', emoji: '📆' }
    ] },
    { t: 'listen', say: 'I work in an office.', q: 'کدوم جمله رو شنیدی؟', opts: ['I work in an office.', 'I live in an office.', 'I walk in an office.'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'They study English every day.', q: 'کدوم جمله رو شنیدی؟', opts: ['They study English every day.', 'They play English every day.', 'They study English every night.'], a: 0, skill: 'listening' },
    { t: 'listenpair', pair: ['work', 'walk'], a: 0, say: 'work', q: 'کدوم رو شنیدی؟', skill: 'listening' },
    { t: 'choice', show: 'I ___ in Tehran.', q: 'جای خالی چی می‌شه؟', opts: ['live', 'lives', 'living', 'lived'], a: 0, why: 'با I فعل ساده می‌آد: live.', skill: 'reading' },
    { t: 'fill', text: 'We ___ English every day.', a: 'study', why: 'با we هم فعل ساده است.' },
    { t: 'type', q: 'به انگلیسی: «من فوتبال بازی می‌کنم.»', a: 'I play football.', hint: true },
    { t: 'unscramble', words: ['They', 'live', 'in', 'Shiraz'], a: 'They live in Shiraz', fa: 'آن‌ها در شیراز زندگی می‌کنند.' },
    { t: 'match', pairs: [['work', 'کار کردن'], ['live', 'زندگی کردن'], ['study', 'درس خواندن'], ['play', 'بازی کردن']] },
    { t: 'read', title: 'Sara’s Day', text: 'Sara lives in Isfahan. She is a student. Every day she gets up at seven and goes to school. In the evening she studies English and plays with her cat.', fa: 'سارا در اصفهان زندگی می‌کند. او دانش‌آموز است. هر روز ساعت هفت بیدار می‌شود و به مدرسه می‌رود. عصرها انگلیسی می‌خواند و با گربه‌اش بازی می‌کند.', questions: [
      { q: 'Where does Sara live?', opts: ['In Isfahan', 'In Tehran', 'In Shiraz'], a: 0 },
      { q: 'What does she do with her cat?', opts: ['She plays with it', 'She studies with it', 'She works with it'], a: 0 }
    ] },
    { t: 'dialogue', title: 'A short chat', lines: [
      { who: 'Ali', en: 'Hi Sara! What do you do every day?', fa: 'سلام سارا! هر روز چیکار می‌کنی؟' },
      { who: 'Sara', en: 'I go to school and I study English.', fa: 'به مدرسه می‌روم و انگلیسی می‌خوانم.' },
      { who: 'Ali', en: 'Do you work too?', fa: 'تو کار هم می‌کنی؟' },
      { who: 'Sara', en: 'No, I don’t. I don’t work on weekdays.', fa: 'نه، کار نمی‌کنم. روزهای هفته کار نمی‌کنم.' }
    ], role: 2, skill: 'speaking' },
    { t: 'speakq', q: 'What do you do every day?', qFa: 'هر روز چیکار می‌کنی؟', model: 'I study English and I help my mother at home.', modelFa: 'انگلیسی می‌خوانم و در خانه به مادرم کمک می‌کنم.', skill: 'speaking' },
    { t: 'write', prompt: 'سه جمله درباره‌ی کارهای روزانه‌ات بنویس و از every day استفاده کن.', minWords: 15, keywords: ['every day', 'study', 'play'], model: 'I get up at seven every day. I go to school and I study English. In the evening I play football.', modelFa: 'من هر روز ساعت هفت بیدار می‌شوم. به مدرسه می‌روم و انگلیسی می‌خوانم. عصر فوتبال بازی می‌کنم.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a1-02 ─────────────────────────── */
  { id: 'a2-02', unit: 'a2-u1', steps: [
    { t: 'info', html: '<p>با he / she / it فعل <b>-s</b> می‌گیرد 🧑‍🏫</p><p><span class="say" data-say="She works in a school.">She works in a school.</span> · <span class="say" data-say="He goes to work by bus.">He goes to work by bus.</span></p><table><tr><th>فعل</th><th>با he/she/it</th></tr><tr><td>work</td><td>works</td></tr><tr><td>study</td><td>studies</td></tr><tr><td>watch</td><td>watches</td></tr><tr><td>go</td><td>goes</td></tr></table><div class="tip">حرف آخر y بعد از حرف بی‌صدا به ies تبدیل می‌شود: study → studies. فعل‌های go / watch / finish هم به جای s، es می‌گیرند.</div>' },
    { t: 'vocab', title: 'کارهای دیگر', items: [
      { w: 'teach', fa: 'درس دادن', pr: 'teech', prFa: 'تیچ', ipa: 'tiːtʃ', emoji: '🧑‍🏫' },
      { w: 'watch', fa: 'تماشا کردن', pr: 'woch', prFa: 'واچ', ipa: 'wɒtʃ', emoji: '📺' },
      { w: 'go', fa: 'رفتن', pr: 'goh', prFa: 'گو', ipa: 'ɡoʊ', emoji: '🚶' },
      { w: 'finish', fa: 'تمام کردن', pr: 'FIN-ish', prFa: 'فینیش', ipa: 'ˈfɪnɪʃ', emoji: '✅' },
      { w: 'drink', fa: 'نوشیدن', pr: 'drink', prFa: 'درینک', ipa: 'drɪŋk', emoji: '🥤' },
      { w: 'sometimes', fa: 'گاهی', pr: 'SUM-taimz', prFa: 'سامتایمز', ipa: 'ˈsʌmtaɪmz', emoji: '🔁' }
    ] },
    { t: 'listen', say: 'She teaches English at school.', q: 'کدوم جمله رو شنیدی؟', opts: ['She teaches English at school.', 'She watches English at school.', 'She studies English at school.'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'He goes to work by bus.', q: 'کدوم جمله رو شنیدی؟', opts: ['He goes to work by bus.', 'He goes to school by bus.', 'He goes to work by car.'], a: 0, skill: 'listening' },
    { t: 'listenpair', pair: ['watch', 'was'], a: 0, say: 'watch', q: 'کدوم رو شنیدی؟', skill: 'listening' },
    { t: 'choice', show: 'He ___ TV in the evening.', q: 'جای خالی چی می‌شه؟', opts: ['watches', 'watch', 'watching', 'watched'], a: 0, why: 'با he فعل -es می‌گیرد: watches.', skill: 'reading' },
    { t: 'fill', text: 'My brother ___ school at three.', a: 'finishes', why: 'finish + es → finishes.' },
    { t: 'type', q: 'به انگلیسی: «او هر روز به مدرسه می‌رود.»', a: 'She goes to school every day.', hint: true },
    { t: 'unscramble', words: ['She', 'drinks', 'coffee', 'every', 'morning'], a: 'She drinks coffee every morning', fa: 'او هر صبح قهوه می‌نوشد.' },
    { t: 'match', pairs: [['teach', 'درس دادن'], ['watch', 'تماشا کردن'], ['go', 'رفتن'], ['finish', 'تمام کردن']] },
    { t: 'read', title: 'Ali’s Job', text: 'Ali works in a shop. He starts at eight in the morning and finishes at six. He sometimes drinks tea with his friends. In the evening he watches football and goes to bed early.', fa: 'علی در یک مغازه کار می‌کند. ساعت هشت صبح شروع می‌کند و شش تمام می‌کند. گاهی با دوستانش چای می‌نوشد. عصر فوتبال تماشا می‌کند و زود می‌خوابد.', questions: [
      { q: 'When does Ali start work?', opts: ['At eight in the morning', 'At six in the evening', 'At seven in the morning'], a: 0 },
      { q: 'What does he do in the evening?', opts: ['He watches football', 'He plays football', 'He works in a shop'], a: 0 }
    ] },
    { t: 'dialogue', title: 'Who does what?', lines: [
      { who: 'Sara', en: 'What does your father do?', fa: 'پدرت چه کار می‌کند؟' },
      { who: 'Ali', en: 'He works in a bank. He goes to work at seven.', fa: 'او در بانک کار می‌کند. ساعت هفت به کار می‌رود.' },
      { who: 'Sara', en: 'Does he like his job?', fa: 'کارش را دوست دارد؟' },
      { who: 'Ali', en: 'Yes, he does. He sometimes works on Saturdays too.', fa: 'بله، دارد. گاهی شنبه‌ها هم کار می‌کند.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'What does your father do every day?', qFa: 'پدرت هر روز چه کار می‌کند؟', model: 'He works in an office. He goes to work at eight and comes home at five.', modelFa: 'او در یک اداره کار می‌کند. ساعت هشت به سر کار می‌رود و پنج به خانه می‌آید.', skill: 'speaking' },
    { t: 'write', prompt: 'یه عضو خانواده را انتخاب کن و سه جمله درباره‌ی کارهایش بنویس (او …).', minWords: 15, keywords: ['works', 'goes', 'watches'], model: 'My sister works in a school. She goes to work at seven and comes home at three. She sometimes watches TV in the evening.', modelFa: 'خواهرم در مدرسه کار می‌کند. ساعت هفت به سر کار می‌رود و سه به خانه می‌آید. گاهی عصر تلویزیون تماشا می‌کند.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a1-03 ─────────────────────────── */
  { id: 'a2-03', unit: 'a2-u1', steps: [
    { t: 'info', html: '<p>منفی و سؤال در حال ساده ❓</p><table><tr><th>فاعل</th><th>منفی</th><th>سؤال</th></tr><tr><td>I / you / we / they</td><td>don’t + فعل</td><td>Do + فاعل + فعل؟</td></tr><tr><td>he / she / it</td><td>doesn’t + فعل</td><td>Does + فاعل + فعل؟</td></tr></table><p><span class="say" data-say="Do you like coffee?">Do you like coffee?</span> — Yes, I do. / No, I don’t.</p><p><span class="say" data-say="Does she work here?">Does she work here?</span> — Yes, she does. / No, she doesn’t.</p><div class="tip">در سؤال و منفی، فعل <b>ساده</b> می‌ماند: Does she <b>work</b>? (نه works)</div>' },
    { t: 'vocab', title: 'کلمه‌های تازه', items: [
      { w: 'need', fa: 'نیاز داشتن', pr: 'need', prFa: 'نید', ipa: 'niːd', emoji: '🆘' },
      { w: 'want', fa: 'خواستن', pr: 'wont', prFa: 'وانت', ipa: 'wɒnt', emoji: '🙏' },
      { w: 'help', fa: 'کمک کردن', pr: 'help', prFa: 'هلپ', ipa: 'help', emoji: '🤝' },
      { w: 'early', fa: 'زود', pr: 'UR-lee', prFa: 'اِرلی', ipa: 'ˈɜːrli', emoji: '🌅' },
      { w: 'late', fa: 'دیر', pr: 'layt', prFa: 'لیت', ipa: 'leɪt', emoji: '🌙' },
      { w: 'coffee', fa: 'قهوه', pr: 'KOF-ee', prFa: 'کافی', ipa: 'ˈkɒfi', emoji: '☕' }
    ] },
    { t: 'listen', say: 'Do you like coffee?', q: 'کدوم سؤال رو شنیدی؟', opts: ['Do you like coffee?', 'Do you need coffee?', 'Does he like coffee?'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'She doesn’t work on Fridays.', q: 'کدوم جمله رو شنیدی؟', opts: ['She doesn’t work on Fridays.', 'She doesn’t walk on Fridays.', 'He doesn’t work on Fridays.'], a: 0, skill: 'listening' },
    { t: 'listenpair', pair: ['do', 'does'], a: 0, say: 'do', q: 'کدوم رو شنیدی؟', skill: 'listening' },
    { t: 'choice', show: '___ your sister like tea?', q: 'کدوم کلمه درست است؟', opts: ['Does', 'Do', 'Is', 'Are'], a: 0, why: 'your sister = she → Does.', skill: 'reading' },
    { t: 'fill', text: 'They ___ not live here.', a: 'do', why: 'they → do not (don’t).' },
    { t: 'type', q: 'به انگلیسی: «آیا او انگلیسی می‌خواند؟»', a: 'Does she study English?', hint: true },
    { t: 'unscramble', words: ['Does', 'he', 'play', 'football'], a: 'Does he play football', fa: 'آیا او فوتبال بازی می‌کند؟' },
    { t: 'match', pairs: [['Do you work here?', 'Yes, I do.'], ['Does she live here?', 'No, she doesn’t.'], ['Do they study English?', 'Yes, they do.']] },
    { t: 'read', title: 'A Busy Family', text: 'The Rahimi family lives in Tabriz. Mr Rahimi works in a hospital. He doesn’t work on Fridays. Mrs Rahimi teaches at a school. She needs help at home, so the children clean the house. They don’t watch TV on school nights.', fa: 'خانواده‌ی رحیمی در تبریز زندگی می‌کنند. آقای رحیمی در بیمارستان کار می‌کند. جمعه‌ها کار نمی‌کند. خانم رحیمی در مدرسه درس می‌دهد. در خانه به کمک نیاز دارد، پس بچه‌ها خانه را تمیز می‌کنند. شب‌های مدرسه تلویزیون تماشا نمی‌کنند.', questions: [
      { q: 'Where does Mr Rahimi work?', opts: ['In a hospital', 'In a school', 'In a shop'], a: 0 },
      { q: 'Do the children watch TV on school nights?', opts: ['No, they don’t', 'Yes, they do', 'Sometimes'], a: 0 }
    ] },
    { t: 'dialogue', title: 'At home', lines: [
      { who: 'Mum', en: 'Omid, do you need help with your homework?', fa: 'امید، برای تکالیفت کمک لازم داری؟' },
      { who: 'Omid', en: 'Yes, I do. I don’t understand this question.', fa: 'بله. این سؤال را نمی‌فهمم.' },
      { who: 'Mum', en: 'Does your teacher explain it in class?', fa: 'معلمت در کلاس توضیحش می‌دهد؟' },
      { who: 'Omid', en: 'Yes, she does. But I want more practice.', fa: 'بله. ولی تمرین بیشتر می‌خواهم.' }
    ], role: 2, skill: 'speaking' },
    { t: 'speakq', q: 'Do you study on Fridays?', qFa: 'جمعه‌ها درس می‌خوانی؟', model: 'No, I don’t. On Fridays I help my mother and I play with my friends.', modelFa: 'نه، نمی‌خوانم. جمعه‌ها به مادرم کمک می‌کنم و با دوستانم بازی می‌کنم.', skill: 'speaking' },
    { t: 'write', prompt: 'دو سؤال و دو جواب کوتاه درباره‌ی خانواده‌ات بنویس (Do / Does).', minWords: 12, keywords: ['Do', 'Does', 'don’t', 'doesn’t'], model: 'Does your father work on Fridays? No, he doesn’t. Do you help at home? Yes, I do.', modelFa: 'آیا پدرت جمعه‌ها کار می‌کند؟ نه، نمی‌کند. در خانه کمک می‌کنی؟ بله، می‌کنم.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a1-04 ─────────────────────────── */
  { id: 'a2-04', unit: 'a2-u1', steps: [
    { t: 'info', html: '<p>چقدر تکرار؟ قیدهای تکرار ⏰</p><table><tr><th>قید</th><th>معنی</th><th>مثال</th></tr><tr><td>always</td><td>همیشه</td><td>I always get up at six.</td></tr><tr><td>usually</td><td>معمولاً</td><td>She usually walks to school.</td></tr><tr><td>often</td><td>اغلب</td><td>They often play football.</td></tr><tr><td>sometimes</td><td>گاهی</td><td>He sometimes works late.</td></tr><tr><td>never</td><td>هرگز</td><td>I never drink coffee.</td></tr></table><div class="tip">این قیدها <b>قبل از فعل اصلی</b> و <b>بعد از فعل be</b> می‌آیند: She is never late. / I never work late.</div>' },
    { t: 'vocab', title: 'قیدهای تکرار', items: [
      { w: 'always', fa: 'همیشه', pr: 'OL-wayz', prFa: 'اولویز', ipa: 'ˈɔːlweɪz', emoji: '♾️' },
      { w: 'usually', fa: 'معمولاً', pr: 'YOO-zhoo-uh-lee', prFa: 'یوژوئلی', ipa: 'ˈjuːʒuəli', emoji: '🔹' },
      { w: 'often', fa: 'اغلب', pr: 'OF-en', prFa: 'آفن', ipa: 'ˈɒfn', emoji: '🔸' },
      { w: 'never', fa: 'هرگز', pr: 'NEV-er', prFa: 'نِوِر', ipa: 'ˈnevər', emoji: '🚫' },
      { w: 'o’clock', fa: 'ساعتِ (کامل)', pr: 'uh-KLOK', prFa: 'اُکلاک', ipa: 'əˈklɒk', emoji: '🕖' },
      { w: 'half past', fa: 'نیم ساعت بعد از', pr: 'haf past', prFa: 'هف پَست', ipa: 'hæf pæst', emoji: '🕡' }
    ] },
    { t: 'listen', say: 'I usually get up at half past six.', q: 'کدوم جمله رو شنیدی؟', opts: ['I usually get up at half past six.', 'I always get up at half past six.', 'I usually get up at six o’clock.'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'She never drinks coffee at night.', q: 'کدوم جمله رو شنیدی؟', opts: ['She never drinks coffee at night.', 'She often drinks coffee at night.', 'He never drinks coffee at night.'], a: 0, skill: 'listening' },
    { t: 'listenpair', pair: ['often', 'off'], a: 0, say: 'often', q: 'کدوم رو شنیدی؟', skill: 'listening' },
    { t: 'choice', show: 'She is ___ late for school.', q: 'جای خالی چی می‌شه؟', opts: ['never', 'not', 'no', 'doesn’t'], a: 0, why: 'بعد از be قید تکرار می‌آید: is never late.', skill: 'reading' },
    { t: 'fill', text: 'I ___ get up at seven. (usual)', a: 'usually', why: 'قید تکرار قبل از فعل اصلی می‌آید.' },
    { t: 'type', q: 'به انگلیسی: «من هرگز قهوه نمی‌نوشم.»', a: 'I never drink coffee.', hint: true },
    { t: 'unscramble', words: ['He', 'usually', 'walks', 'to', 'school'], a: 'He usually walks to school', fa: 'او معمولاً پیاده به مدرسه می‌رود.' },
    { t: 'match', pairs: [['always', 'همیشه'], ['usually', 'معمولاً'], ['often', 'اغلب'], ['never', 'هرگز']] },
    { t: 'read', title: 'My Week', text: 'I always get up at seven. I usually go to school by bus, but I sometimes walk. In the evening I often do my homework. I never watch TV before dinner. On Fridays I always visit my grandmother.', fa: 'من همیشه ساعت هفت بیدار می‌شوم. معمولاً با اتوبوس به مدرسه می‌روم، ولی گاهی پیاده می‌روم. عصرها اغلب تکالیفم را انجام می‌دهم. قبل از شام هرگز تلویزیون تماشا نمی‌کنم. جمعه‌ها همیشه به دیدن مادربزرگم می‌روم.', questions: [
      { q: 'How does the writer usually go to school?', opts: ['By bus', 'By car', 'On foot'], a: 0 },
      { q: 'What does the writer always do on Fridays?', opts: ['Visits grandmother', 'Watches TV', 'Does homework'], a: 0 }
    ] },
    { t: 'dialogue', title: 'What time?', lines: [
      { who: 'Sara', en: 'What time do you usually get up?', fa: 'معمولاً چه ساعتی بیدار می‌شوی؟' },
      { who: 'Ali', en: 'I usually get up at half past six. And you?', fa: 'معمولاً شش و نیم بیدار می‌شوم. تو چطور؟' },
      { who: 'Sara', en: 'I always get up at seven. I never get up early!', fa: 'من همیشه ساعت هفت بیدار می‌شوم. هرگز زود بیدار نمی‌شوم!' },
      { who: 'Ali', en: 'Do you sometimes go to bed late?', fa: 'گاهی دیر می‌خوابی؟' },
      { who: 'Sara', en: 'Yes, I often go to bed at eleven.', fa: 'بله، اغلب ساعت یازده می‌خوابم.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'What time do you usually get up?', qFa: 'معمولاً چه ساعتی بیدار می‌شوی؟', model: 'I usually get up at seven o’clock. I always have breakfast and then I go to school.', modelFa: 'معمولاً ساعت هفت بیدار می‌شوم. همیشه صبحانه می‌خورم و بعد به مدرسه می‌روم.', skill: 'speaking' },
    { t: 'write', prompt: 'روتین روزانه‌ات را با always / usually / sometimes / never و دو ساعت بنویس.', minWords: 20, keywords: ['always', 'usually', 'never', 'o’clock'], model: 'I usually get up at half past six. I always have breakfast with my family. I sometimes walk to school. I never watch TV on school nights.', modelFa: 'معمولاً شش و نیم بیدار می‌شوم. همیشه با خانواده صبحانه می‌خورم. گاهی پیاده به مدرسه می‌روم. شب‌های مدرسه هرگز تلویزیون تماشا نمی‌کنم.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a1-05 ─────────────────────────── */
  { id: 'a2-05', unit: 'a2-u2', steps: [
    { t: 'info', html: '<p>شغل‌ها و پرسیدن شغل 👷</p><p>سؤال: <span class="say" data-say="What do you do?">What do you do?</span> — جواب: <span class="say" data-say="I am a teacher.">I am a teacher.</span></p><p>قبل از شغل‌ها <b>a / an</b> می‌آید: a doctor · an engineer · a nurse</p><table><tr><th>شغل</th><th>کار</th></tr><tr><td>teacher</td><td>درس می‌دهد</td></tr><tr><td>driver</td><td>رانندگی می‌کند</td></tr><tr><td>nurse</td><td>در بیمارستان کمک می‌کند</td></tr><tr><td>cook</td><td>غذا می‌پزد</td></tr></table><div class="tip">وقتی می‌پرسی کسی چه کاری می‌کند: What does she do? — She is a nurse.</div>' },
    { t: 'vocab', title: 'شغل‌ها', items: [
      { w: 'teacher', fa: 'معلم', pr: 'TEE-cher', prFa: 'تیچِر', ipa: 'ˈtiːtʃər', emoji: '🧑‍🏫' },
      { w: 'doctor', fa: 'پزشک', pr: 'DOK-ter', prFa: 'داکتر', ipa: 'ˈdɒktər', emoji: '🧑‍⚕️' },
      { w: 'nurse', fa: 'پرستار', pr: 'nurs', prFa: 'نِرس', ipa: 'nɜːrs', emoji: '👩‍⚕️' },
      { w: 'driver', fa: 'راننده', pr: 'DRAI-ver', prFa: 'درایوِر', ipa: 'ˈdraɪvər', emoji: '🚌' },
      { w: 'cook', fa: 'آشپز', pr: 'kook', prFa: 'کوک', ipa: 'kʊk', emoji: '👨‍🍳' },
      { w: 'engineer', fa: 'مهندس', pr: 'en-ji-NEER', prFa: 'اِنجینیر', ipa: 'ˌendʒɪˈnɪr', emoji: '👷' }
    ] },
    { t: 'listen', say: 'My mother is a nurse.', q: 'کدوم جمله رو شنیدی؟', opts: ['My mother is a nurse.', 'My mother is a doctor.', 'My brother is a nurse.'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'He is a taxi driver.', q: 'کدوم جمله رو شنیدی؟', opts: ['He is a taxi driver.', 'He is a bus driver.', 'She is a taxi driver.'], a: 0, skill: 'listening' },
    { t: 'type', q: 'به انگلیسی: «مادرم پرستار است.»', a: 'My mother is a nurse.', hint: true },
    { t: 'choice', show: 'She is ___ engineer.', q: 'کدوم حرف تعریف درست است؟', opts: ['an', 'a', 'the', '—'], a: 0, why: 'engineer با صدای صدادار شروع می‌شود → an engineer.', skill: 'reading' },
    { t: 'fill', text: 'My father is a ___ . He drives a bus.', a: 'driver', why: 'کسی که اتوبوس می‌راند driver است.' },
    { t: 'unscramble', words: ['He', 'is', 'a', 'cook'], a: 'He is a cook', fa: 'او آشپز است.' },
    { t: 'match', pairs: [['teacher', 'معلم'], ['doctor', 'پزشک'], ['driver', 'راننده'], ['cook', 'آشپز']] },
    { t: 'read', title: 'Three Jobs', text: 'Mr Ahmadi is a doctor. He works in a big hospital. His wife is a teacher. She teaches English at a school. Their son is a cook in a restaurant. He starts work at ten in the morning.', fa: 'آقای احمدی پزشک است. او در یک بیمارستان بزرگ کار می‌کند. همسرش معلم است و در مدرسه انگلیسی درس می‌دهد. پسرشان آشپز رستوران است. ساعت ده صبح کارش را شروع می‌کند.', questions: [
      { q: 'Where does Mr Ahmadi work?', opts: ['In a hospital', 'In a school', 'In a restaurant'], a: 0 },
      { q: 'What does the son do?', opts: ['He is a cook', 'He is a doctor', 'He is a teacher'], a: 0 }
    ] },
    { t: 'dialogue', title: 'What do you do?', lines: [
      { who: 'Ali', en: 'What does your father do?', fa: 'پدرت چه کار می‌کند؟' },
      { who: 'Sara', en: 'He is a doctor. He works in a hospital.', fa: 'او پزشک است. در بیمارستان کار می‌کند.' },
      { who: 'Ali', en: 'And your mother?', fa: 'و مادرت؟' },
      { who: 'Sara', en: 'She is a teacher. What about your family?', fa: 'او معلم است. خانواده‌ی تو چطور؟' },
      { who: 'Ali', en: 'My mother is a nurse and my brother is a driver.', fa: 'مادرم پرستار است و برادرم راننده.' }
    ], role: 2, skill: 'speaking' },
    { t: 'speakq', q: 'What do you want to be?', qFa: 'می‌خواهی چه کاره شوی؟', model: 'I want to be an engineer. I like computers and I study maths every day.', modelFa: 'می‌خواهم مهندس شوم. کامپیوتر دوست دارم و هر روز ریاضی می‌خوانم.', skill: 'speaking' },
    { t: 'write', prompt: 'درباره‌ی شغل پدر یا مادرت سه جمله بنویس: شغل، محل کار و یک کار روزانه.', minWords: 15, keywords: ['is a', 'works', 'every day'], model: 'My mother is a teacher. She works in a school. She teaches English every day and she likes her students.', modelFa: 'مادرم معلم است. در مدرسه کار می‌کند. هر روز انگلیسی درس می‌دهد و دانش‌آموزانش را دوست دارد.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a1-06 ─────────────────────────── */
  { id: 'a2-06', unit: 'a2-u2', steps: [
    { t: 'info', html: '<p>من، مرا، مالِ من 👤</p><table><tr><th>فاعل</th><th>مفعول</th><th>ملکی + اسم</th><th>ملکی تنها</th></tr><tr><td>I</td><td>me</td><td>my book</td><td>mine</td></tr><tr><td>you</td><td>you</td><td>your book</td><td>yours</td></tr><tr><td>he</td><td>him</td><td>his book</td><td>his</td></tr><tr><td>she</td><td>her</td><td>her book</td><td>hers</td></tr><tr><td>we</td><td>us</td><td>our book</td><td>ours</td></tr><tr><td>they</td><td>them</td><td>their book</td><td>theirs</td></tr></table><div class="tip">بعد از فعل، ضمیر مفعولی می‌آید: Help <b>me</b>. / I see <b>them</b>.</div>' },
    { t: 'vocab', title: 'کلمه‌های تازه', items: [
      { w: 'give', fa: 'دادن', pr: 'giv', prFa: 'گیو', ipa: 'ɡɪv', emoji: '🎁' },
      { w: 'tell', fa: 'گفتن', pr: 'tel', prFa: 'تل', ipa: 'tel', emoji: '💬' },
      { w: 'buy', fa: 'خریدن', pr: 'bai', prFa: 'بای', ipa: 'baɪ', emoji: '🛍️' },
      { w: 'gift', fa: 'هدیه', pr: 'gift', prFa: 'گیفت', ipa: 'ɡɪft', emoji: '🎀' },
      { w: 'friend', fa: 'دوست', pr: 'frend', prFa: 'فرِند', ipa: 'frend', emoji: '👫' },
      { w: 'phone', fa: 'تلفن', pr: 'fohn', prFa: 'فون', ipa: 'foʊn', emoji: '📱' }
    ] },
    { t: 'listen', say: 'Give me the book, please.', q: 'کدوم جمله رو شنیدی؟', opts: ['Give me the book, please.', 'Give him the book, please.', 'Give me the bag, please.'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'This is my phone and that is hers.', q: 'کدوم جمله رو شنیدی؟', opts: ['This is my phone and that is hers.', 'This is my phone and that is his.', 'This is her phone and that is mine.'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'Can you help ___?', q: 'جای خالی چی می‌شه؟', opts: ['me', 'I', 'my', 'mine'], a: 0, why: 'بعد از فعل، ضمیر مفعولی می‌آید: help me.', skill: 'reading' },
    { t: 'fill', text: 'This is ___ bag. (I)', a: 'my', why: 'قبل از اسم، ضمیر ملکی می‌آید: my bag.' },
    { t: 'type', q: 'به انگلیسی: «این کتاب مال من است.»', a: 'This book is mine.', hint: true },
    { t: 'unscramble', words: ['She', 'gives', 'me', 'a', 'gift'], a: 'She gives me a gift', fa: 'او به من هدیه می‌دهد.' },
    { t: 'match', pairs: [['I', 'me'], ['he', 'him'], ['she', 'her'], ['they', 'them']] },
    { t: 'read', title: 'My Best Friend', text: 'My best friend is Omid. I tell him everything. Last week he gave me a gift for my birthday. It is a small phone. I like it very much. His sister is my friend too; I often help her with English.', fa: 'بهترین دوستم امید است. همه‌چیز را به او می‌گویم. هفته‌ی پیش برای تولدم به من هدیه داد. یک تلفن کوچک است. خیلی دوستش دارم. خواهرش هم دوست من است؛ اغلب در انگلیسی به او کمک می‌کنم.', questions: [
      { q: 'What did Omid give the writer?', opts: ['A small phone', 'A book', 'A bag'], a: 0 },
      { q: 'Who does the writer help with English?', opts: ['Omid’s sister', 'Omid', 'Omid’s brother'], a: 0 }
    ] },
    { t: 'dialogue', title: 'Whose is it?', lines: [
      { who: 'Ali', en: 'Is this your phone?', fa: 'این تلفن توست؟' },
      { who: 'Sara', en: 'No, it isn’t mine. It is his.', fa: 'نه، مال من نیست. مال اوست.' },
      { who: 'Ali', en: 'Can you give it to him?', fa: 'می‌توانی به او بدهی؟' },
      { who: 'Sara', en: 'Sure. I will tell him.', fa: 'حتماً. به او می‌گویم.' }
    ], role: 2, skill: 'speaking' },
    { t: 'speakq', q: 'Who is your best friend?', qFa: 'بهترین دوستت کیست؟', model: 'My best friend is Reza. I tell him everything and he helps me with my homework.', modelFa: 'بهترین دوستم رضاست. همه‌چیز را به او می‌گویم و او در تکالیف به من کمک می‌کند.', skill: 'speaking' },
    { t: 'write', prompt: 'درباره‌ی بهترین دوستت سه جمله بنویس و از him / her / my / mine استفاده کن.', minWords: 15, keywords: ['friend', 'him', 'my'], model: 'My best friend is Sara. I give her my books and she helps me with English. This red bag is mine, and that blue bag is hers.', modelFa: 'بهترین دوستم ساراست. کتاب‌هایم را به او می‌دهم و او در انگلیسی به من کمک می‌کند. این کیف قرمز مال من است و آن کیف آبی مال او.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a1-07 ─────────────────────────── */
  { id: 'a2-07', unit: 'a2-u2', steps: [
    { t: 'info', html: '<p>توصیف آدم‌ها 🧍</p><p>با <b>is</b> صفت می‌آید: <span class="say" data-say="He is tall.">He is tall.</span> · <span class="say" data-say="She is very kind.">She is very kind.</span></p><p>با <b>has</b> چیزهای ظاهری: <span class="say" data-say="She has long hair.">She has long hair.</span> · <span class="say" data-say="He has brown eyes.">He has brown eyes.</span></p><div class="tip">صفت در انگلیسی <b>قبل از اسم</b> می‌آید: a tall boy · a friendly teacher.</div>' },
    { t: 'vocab', title: 'صفت‌های توصیف', items: [
      { w: 'tall', fa: 'قدبلند', pr: 'tawl', prFa: 'تال', ipa: 'tɔːl', emoji: '📏' },
      { w: 'short', fa: 'کوتاه / قدکوتاه', pr: 'short', prFa: 'شورت', ipa: 'ʃɔːrt', emoji: '📐' },
      { w: 'young', fa: 'جوان', pr: 'yung', prFa: 'یانگ', ipa: 'jʌŋ', emoji: '🧒' },
      { w: 'friendly', fa: 'خوش‌برخورد', pr: 'FREND-lee', prFa: 'فرِندلی', ipa: 'ˈfrendli', emoji: '😊' },
      { w: 'kind', fa: 'مهربان', pr: 'kaind', prFa: 'کایند', ipa: 'kaɪnd', emoji: '💗' },
      { w: 'funny', fa: 'بامزه', pr: 'FUH-nee', prFa: 'فانی', ipa: 'ˈfʌni', emoji: '😄' }
    ] },
    { t: 'listen', say: 'My brother is tall and funny.', q: 'کدوم جمله رو شنیدی؟', opts: ['My brother is tall and funny.', 'My brother is short and funny.', 'My sister is tall and funny.'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'She has short hair and brown eyes.', q: 'کدوم جمله رو شنیدی؟', opts: ['She has short hair and brown eyes.', 'She has long hair and brown eyes.', 'She has short hair and green eyes.'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'He ___ very kind.', q: 'جای خالی چی می‌شه؟', opts: ['is', 'has', 'are', 'have'], a: 0, why: 'kind صفت است، پس با is می‌آید.', skill: 'reading' },
    { t: 'fill', text: 'My sister ___ long hair.', a: 'has', why: 'برای ظاهر از has استفاده می‌کنیم.' },
    { t: 'type', q: 'به انگلیسی: «او قدبلند و مهربان است.»', a: 'He is tall and kind.', hint: true },
    { t: 'unscramble', words: ['She', 'has', 'short', 'hair'], a: 'She has short hair', fa: 'او موی کوتاه دارد.' },
    { t: 'match', pairs: [['tall', 'قدبلند'], ['young', 'جوان'], ['friendly', 'خوش‌برخورد'], ['funny', 'بامزه']] },
    { t: 'read', title: 'My Cousin', text: 'My cousin Mina is nineteen years old. She is short and she has long black hair. She is very friendly and she is always kind to children. She is funny too; she tells good stories. She wants to be a teacher.', fa: 'دخترخاله‌ام مینا نوزده ساله است. قدکوتاه است و موی بلند و مشکی دارد. خیلی خوش‌برخورد است و همیشه با بچه‌ها مهربان. بامزه هم هست؛ داستان‌های خوبی تعریف می‌کند. می‌خواهد معلم شود.', questions: [
      { q: 'How old is Mina?', opts: ['Nineteen', 'Nine', 'Twenty'], a: 0 },
      { q: 'What does she want to be?', opts: ['A teacher', 'A nurse', 'A driver'], a: 0 }
    ] },
    { t: 'dialogue', title: 'Who is she?', lines: [
      { who: 'Ali', en: 'Who is that girl?', fa: 'آن دختر کیست؟' },
      { who: 'Sara', en: 'That is my cousin Mina. She is very friendly.', fa: 'آن دخترخاله‌ام میناست. خیلی خوش‌برخورد است.' },
      { who: 'Ali', en: 'Is she tall?', fa: 'قدبلند است؟' },
      { who: 'Sara', en: 'No, she is short. But she has long hair and a big smile.', fa: 'نه، قدکوتاه است. ولی موی بلند و لبخند بزرگی دارد.' }
    ], role: 2, skill: 'speaking' },
    { t: 'speakq', q: 'Describe your best friend.', qFa: 'بهترین دوستت را توصیف کن.', model: 'My best friend is Reza. He is tall and he has short black hair. He is funny and very kind.', modelFa: 'بهترین دوستم رضاست. قدبلند است و موی کوتاه و مشکی دارد. بامزه و خیلی مهربان است.', tip: 'از is برای صفت و از has برای ظاهر استفاده کن.', skill: 'speaking' },
    { t: 'write', prompt: 'یکی از اعضای خانواده‌ات را در سه جمله توصیف کن (سن، ظاهر، اخلاق).', minWords: 15, keywords: ['is', 'has', 'years old'], model: 'My brother is twelve years old. He is short and he has brown eyes. He is very funny and friendly.', modelFa: 'برادرم دوازده ساله است. قدکوتاه است و چشم‌های قهوه‌ای دارد. خیلی بامزه و خوش‌برخورد است.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a1-08 ─────────────────────────── */
  { id: 'a2-08', unit: 'a2-u2', steps: [
    { t: 'info', html: '<p>داشتن با have got / has got 🎒</p><table><tr><th>فاعل</th><th>مثبت</th><th>منفی</th><th>سؤال</th></tr><tr><td>I / you / we / they</td><td>have got</td><td>haven’t got</td><td>Have you got…?</td></tr><tr><td>he / she / it</td><td>has got</td><td>hasn’t got</td><td>Has she got…?</td></tr></table><p><span class="say" data-say="I have got a new bike.">I have got a new bike.</span></p><div class="tip">have got در انگلیسی گفتاری خیلی رایج است و همان معنی have را دارد: I have got a bike = I have a bike.</div>' },
    { t: 'vocab', title: 'کلمه‌های تازه', items: [
      { w: 'bike', fa: 'دوچرخه', pr: 'baik', prFa: 'بایک', ipa: 'baɪk', emoji: '🚲' },
      { w: 'new', fa: 'نو', pr: 'nyoo', prFa: 'نیو', ipa: 'nuː', emoji: '✨' },
      { w: 'old', fa: 'قدیمی', pr: 'ohld', prFa: 'اُلد', ipa: 'oʊld', emoji: '📜' },
      { w: 'room', fa: 'اتاق', pr: 'room', prFa: 'روم', ipa: 'ruːm', emoji: '🛏️' },
      { w: 'pet', fa: 'حیوان خانگی', pr: 'pet', prFa: 'پت', ipa: 'pet', emoji: '🐱' },
      { w: 'cousin', fa: 'پسرخاله / دخترخاله', pr: 'KUH-zin', prFa: 'کازِن', ipa: 'ˈkʌzn', emoji: '👧' }
    ] },
    { t: 'listen', say: 'I have got a new bike.', q: 'کدوم جمله رو شنیدی؟', opts: ['I have got a new bike.', 'I have got an old bike.', 'I haven’t got a new bike.'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'She hasn’t got a pet.', q: 'کدوم جمله رو شنیدی؟', opts: ['She hasn’t got a pet.', 'She has got a pet.', 'He hasn’t got a pet.'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'He ___ got a big room.', q: 'جای خالی چی می‌شه؟', opts: ['has', 'have', 'is', 'are'], a: 0, why: 'he → has got.', skill: 'reading' },
    { t: 'fill', text: 'They ___ got two cats.', a: 'have', why: 'they → have got.' },
    { t: 'type', q: 'به انگلیسی: «من یک دوچرخه‌ی نو دارم.»', a: 'I have got a new bike.', hint: true },
    { t: 'unscramble', words: ['She', 'hasn’t', 'got', 'a', 'pet'], a: 'She hasn’t got a pet', fa: 'او حیوان خانگی ندارد.' },
    { t: 'match', pairs: [['I have got', 'من دارم'], ['She has got', 'او دارد'], ['haven’t got', 'نداریم'], ['Has she got…?', 'آیا او دارد؟']] },
    { t: 'read', title: 'Our Flat', text: 'We have got a small flat in Karaj. I have got my own room. It has got a bed, a desk and a big window. My brother hasn’t got a room; he shares with me. We have got a cat, but we haven’t got a dog.', fa: 'ما در کرج یک آپارتمان کوچک داریم. من اتاق خودم را دارم. یک تخت، یک میز و یک پنجره‌ی بزرگ دارد. برادرم اتاق ندارد؛ با من هم‌اتاق است. یک گربه داریم، ولی سگ نداریم.', questions: [
      { q: 'What has the writer got in the room?', opts: ['A bed, a desk and a window', 'A bed and a TV', 'A desk and a dog'], a: 0 },
      { q: 'Have they got a dog?', opts: ['No, they haven’t', 'Yes, they have', 'They have got two dogs'], a: 0 }
    ] },
    { t: 'dialogue', title: 'Have you got…?', lines: [
      { who: 'Ali', en: 'Have you got a pet?', fa: 'حیوان خانگی داری؟' },
      { who: 'Sara', en: 'Yes, I have. I have got a small cat.', fa: 'بله. یک گربه‌ی کوچک دارم.' },
      { who: 'Ali', en: 'Has your brother got a bike?', fa: 'برادرت دوچرخه دارد؟' },
      { who: 'Sara', en: 'No, he hasn’t. But he has got a new phone.', fa: 'نه، ندارد. ولی یک تلفن نو دارد.' }
    ], role: 2, skill: 'speaking' },
    { t: 'speakq', q: 'What have you got in your room?', qFa: 'در اتاقت چه چیزهایی داری؟', model: 'I have got a bed, a desk and a lot of books. I haven’t got a TV in my room.', modelFa: 'من یک تخت، یک میز و کلی کتاب دارم. در اتاقم تلویزیون ندارم.', skill: 'speaking' },
    { t: 'write', prompt: 'در سه جمله بنویس در خانه‌تان چه چیزهایی هست و چه چیزهایی نیست (have got / haven’t got).', minWords: 15, keywords: ['have got', 'has got', 'haven’t got'], model: 'We have got a big kitchen. My sister has got a new bike. We haven’t got a garden, but we have got a small balcony.', modelFa: 'ما یک آشپزخانه‌ی بزرگ داریم. خواهرم یک دوچرخه‌ی نو دارد. باغ نداریم، ولی یک بالکن کوچک داریم.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a1-09 ─────────────────────────── */
  { id: 'a2-09', unit: 'a2-u2', steps: [
    { t: 'info', html: '<p>توانایی و درخواست مؤدبانه 🙏</p><p>can = توانستن: <span class="say" data-say="I can swim.">I can swim.</span> · منفی: <span class="say" data-say="I can’t cook.">I can’t cook.</span></p><p>سؤال: <span class="say" data-say="Can you ride a bike?">Can you ride a bike?</span> — Yes, I can. / No, I can’t.</p><p>درخواست مؤدبانه: <span class="say" data-say="Can I have a glass of water, please?">Can I have a glass of water, please?</span></p><div class="tip">بعد از can همیشه فعل <b>ساده</b> می‌آید: She can <b>speak</b> English. (نه speaks)</div>' },
    { t: 'vocab', title: 'توانایی‌ها', items: [
      { w: 'swim', fa: 'شنا کردن', pr: 'swim', prFa: 'سویم', ipa: 'swɪm', emoji: '🏊' },
      { w: 'cook', fa: 'آشپزی کردن', pr: 'kook', prFa: 'کوک', ipa: 'kʊk', emoji: '🍳' },
      { w: 'ride', fa: 'سوار شدن', pr: 'raid', prFa: 'راید', ipa: 'raɪd', emoji: '🚴' },
      { w: 'speak', fa: 'صحبت کردن', pr: 'speek', prFa: 'اسپیک', ipa: 'spiːk', emoji: '🗣️' },
      { w: 'borrow', fa: 'قرض گرفتن', pr: 'BOR-oh', prFa: 'بارو', ipa: 'ˈbɒroʊ', emoji: '🤲' },
      { w: 'glass', fa: 'لیوان', pr: 'glas', prFa: 'گلاس', ipa: 'ɡlæs', emoji: '🥛' }
    ] },
    { t: 'listen', say: 'I can swim but I can’t cook.', q: 'کدوم جمله رو شنیدی؟', opts: ['I can swim but I can’t cook.', 'I can cook but I can’t swim.', 'I can swim but I can’t drive.'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'Can I have a glass of water, please?', q: 'کدوم جمله رو شنیدی؟', opts: ['Can I have a glass of water, please?', 'Can I have a cup of tea, please?', 'Can you have a glass of water?'], a: 0, skill: 'listening' },
    { t: 'choice', show: '___ you ride a bike?', q: 'کدوم کلمه درست است؟', opts: ['Can', 'Are', 'Do', 'Is'], a: 0, why: 'برای توانایی از Can استفاده می‌کنیم.', skill: 'reading' },
    { t: 'fill', text: 'She ___ speak English very well.', a: 'can', why: 'توانایی با can بیان می‌شود.' },
    { t: 'type', q: 'به انگلیسی: «می‌توانی پنجره را باز کنی؟»', a: 'Can you open the window?', hint: true },
    { t: 'unscramble', words: ['Can', 'you', 'help', 'me'], a: 'Can you help me', fa: 'می‌توانی به من کمک کنی؟' },
    { t: 'match', pairs: [['can', 'می‌تواند'], ['can’t', 'نمی‌تواند'], ['Can I…?', 'می‌توانم …؟'], ['Can you…?', 'می‌توانی …؟']] },
    { t: 'read', title: 'A Helpful Friend', text: 'Reza can swim very well, but he can’t ride a bike. His sister can ride a bike but she can’t swim. They help each other. On Fridays Reza can borrow his father’s car, so they go to the pool together.', fa: 'رضا خیلی خوب شنا می‌کند، ولی نمی‌تواند دوچرخه سوار شود. خواهرش می‌تواند دوچرخه سوار شود ولی نمی‌تواند شنا کند. آن‌ها به هم کمک می‌کنند. جمعه‌ها رضا می‌تواند ماشین پدرش را قرض بگیرد، پس با هم به استخر می‌روند.', questions: [
      { q: 'Can Reza swim?', opts: ['Yes, he can', 'No, he can’t', 'Only in summer'], a: 0 },
      { q: 'What can’t his sister do?', opts: ['She can’t swim', 'She can’t ride a bike', 'She can’t cook'], a: 0 }
    ] },
    { t: 'dialogue', title: 'A polite request', lines: [
      { who: 'Guest', en: 'Can I have a glass of water, please?', fa: 'می‌شود یک لیوان آب برایم بیاورید؟' },
      { who: 'Waiter', en: 'Of course. Anything else?', fa: 'البته. چیز دیگری هم می‌خواهید؟' },
      { who: 'Guest', en: 'Could I have some bread too?', fa: 'می‌شود کمی نان هم بیاورید؟' },
      { who: 'Waiter', en: 'Sure. I will bring it now.', fa: 'حتماً. الان می‌آورم.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'What can you do well?', qFa: 'چه کاری را خوب می‌توانی انجام دهی؟', model: 'I can swim and I can ride a bike, but I can’t cook very well.', modelFa: 'می‌توانم شنا کنم و دوچرخه سوار شوم، ولی خوب آشپزی نمی‌توانم.', skill: 'speaking' },
    { t: 'write', prompt: 'در سه جمله بنویس چه کارهایی را می‌توانی و چه کارهایی را نمی‌توانی؛ یک درخواست مؤدبانه هم اضافه کن.', minWords: 15, keywords: ['can', 'can’t', 'please'], model: 'I can swim and I can speak a little English. I can’t drive a car. Can I have a glass of water, please?', modelFa: 'می‌توانم شنا کنم و کمی انگلیسی صحبت کنم. نمی‌توانم ماشین برانم. می‌شود یک لیوان آب به من بدهید؟', skill: 'writing' }
  ] },
  /* ─────────────────────────── a1-10 ─────────────────────────── */
  { id: 'a2-10', unit: 'a2-u3', steps: [
    { t: 'info', html: '<p>چی هست؟ there is / there are 🏠</p><table><tr><th>مفرد</th><th>جمع</th></tr><tr><td>There is a table.</td><td>There are two tables.</td></tr><tr><td>There isn’t a garden.</td><td>There aren’t any chairs.</td></tr><tr><td>Is there a shop?</td><td>Are there any shops?</td></tr></table><p><span class="say" data-say="There is a big kitchen in our flat.">There is a big kitchen in our flat.</span></p><div class="tip">there is / there are یعنی «وجود دارد»؛ برای گفتن اینکه چیزی در جایی هست.</div>' },
    { t: 'vocab', title: 'خانه', items: [
      { w: 'kitchen', fa: 'آشپزخانه', pr: 'KICH-in', prFa: 'کیچِن', ipa: 'ˈkɪtʃɪn', emoji: '🍽️' },
      { w: 'bedroom', fa: 'اتاق خواب', pr: 'BED-room', prFa: 'بِدروم', ipa: 'ˈbedruːm', emoji: '🛌' },
      { w: 'garden', fa: 'باغ / حیاط', pr: 'GAR-den', prFa: 'گاردِن', ipa: 'ˈɡɑːrdn', emoji: '🌳' },
      { w: 'table', fa: 'میز', pr: 'TAY-bl', prFa: 'تیبل', ipa: 'ˈteɪbl', emoji: '🪑' },
      { w: 'window', fa: 'پنجره', pr: 'WIN-doh', prFa: 'ویندو', ipa: 'ˈwɪndoʊ', emoji: '🪟' },
      { w: 'flat', fa: 'آپارتمان', pr: 'flat', prFa: 'فلت', ipa: 'flæt', emoji: '🏢' }
    ] },
    { t: 'listen', say: 'There is a big table in the kitchen.', q: 'کدوم جمله رو شنیدی؟', opts: ['There is a big table in the kitchen.', 'There is a big table in the bedroom.', 'There are two tables in the kitchen.'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'There aren’t any chairs in the garden.', q: 'کدوم جمله رو شنیدی؟', opts: ['There aren’t any chairs in the garden.', 'There are some chairs in the garden.', 'There aren’t any tables in the garden.'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'There ___ two windows in my room.', q: 'کدوم درست است؟', opts: ['are', 'is', 'be', 'have'], a: 0, why: 'two windows جمع است → there are.', skill: 'reading' },
    { t: 'fill', text: 'There ___ a garden behind the house.', a: 'is', why: 'a garden مفرد است → there is.' },
    { t: 'type', q: 'به انگلیسی: «در اتاق من یک میز هست.»', a: 'There is a desk in my room.', hint: true },
    { t: 'unscramble', words: ['There', 'are', 'three', 'books', 'on', 'the', 'table'], a: 'There are three books on the table', fa: 'سه کتاب روی میز هست.' },
    { t: 'match', pairs: [['There is a…', 'یک … وجود دارد'], ['There are…', 'چند … وجود دارند'], ['Is there…?', 'آیا … وجود دارد؟'], ['There isn’t…', '… وجود ندارد']] },
    { t: 'read', title: 'Our House', text: 'Our house is small but nice. There is a kitchen, a living room and two bedrooms. There are three windows in the living room. There isn’t a garden, but there is a big balcony. My bedroom has a bed and a desk.', fa: 'خانه‌ی ما کوچک است ولی قشنگ. یک آشپزخانه، یک پذیرایی و دو اتاق خواب دارد. پذیرایی سه پنجره دارد. حیاط ندارد، ولی بالکن بزرگی دارد. اتاق خواب من یک تخت و یک میز دارد.', questions: [
      { q: 'How many bedrooms are there?', opts: ['Two', 'Three', 'One'], a: 0 },
      { q: 'Is there a garden?', opts: ['No, there isn’t', 'Yes, there is', 'There are two gardens'], a: 0 }
    ] },
    { t: 'dialogue', title: 'At the door', lines: [
      { who: 'Guest', en: 'Is there a bathroom on this floor?', fa: 'در این طبقه حمام هست؟' },
      { who: 'Sara', en: 'Yes, there is. It is next to the kitchen.', fa: 'بله، هست. کنار آشپزخانه است.' },
      { who: 'Guest', en: 'Are there any chairs in the garden?', fa: 'در حیاط صندلی هست؟' },
      { who: 'Sara', en: 'No, there aren’t, but there is a big table.', fa: 'نه، نیست، ولی یک میز بزرگ هست.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'Describe your home.', qFa: 'خانه‌ات را توصیف کن.', model: 'There is a small kitchen and a big living room in our flat. There are two bedrooms and there isn’t a garden.', modelFa: 'در آپارتمان ما یک آشپزخانه‌ی کوچک و یک پذیرایی بزرگ هست. دو اتاق خواب دارد و حیاط ندارد.', skill: 'speaking' },
    { t: 'write', prompt: 'خانه یا آپارتمانت را در سه جمله با there is / there are توصیف کن.', minWords: 15, keywords: ['there is', 'there are', 'isn’t'], model: 'There is a big kitchen in our house. There are three bedrooms and a small garden. There isn’t a garage, but there is a big balcony.', modelFa: 'خانه‌ی ما آشپزخانه‌ی بزرگی دارد. سه اتاق خواب و یک حیاط کوچک دارد. پارکینگ ندارد، ولی بالکن بزرگی دارد.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a1-11 ─────────────────────────── */
  { id: 'a2-11', unit: 'a2-u3', steps: [
    { t: 'info', html: '<p>وسایل خانه و جای آن‌ها 🪑</p><table><tr><th>حرف اضافه</th><th>معنی</th><th>مثال</th></tr><tr><td>in</td><td>در / داخل</td><td>The milk is in the fridge.</td></tr><tr><td>on</td><td>روی</td><td>The lamp is on the table.</td></tr><tr><td>under</td><td>زیر</td><td>The cat is under the sofa.</td></tr><tr><td>next to</td><td>کنارِ</td><td>The mirror is next to the door.</td></tr></table><div class="tip">برای پرسیدن جای چیزی: Where is the key? — It is on the table.</div>' },
    { t: 'vocab', title: 'وسایل خانه', items: [
      { w: 'fridge', fa: 'یخچال', pr: 'frij', prFa: 'فریج', ipa: 'frɪdʒ', emoji: '🧊' },
      { w: 'sofa', fa: 'مبل', pr: 'SOH-fa', prFa: 'صوفا', ipa: 'ˈsoʊfə', emoji: '🛋️' },
      { w: 'lamp', fa: 'چراغ', pr: 'lamp', prFa: 'لمپ', ipa: 'læmp', emoji: '💡' },
      { w: 'mirror', fa: 'آینه', pr: 'MIR-er', prFa: 'میرِر', ipa: 'ˈmɪrər', emoji: '🪞' },
      { w: 'cupboard', fa: 'کابینت', pr: 'KUH-berd', prFa: 'کابِرد', ipa: 'ˈkʌbərd', emoji: '🗄️' },
      { w: 'towel', fa: 'حوله', pr: 'TOW-el', prFa: 'تاول', ipa: 'ˈtaʊəl', emoji: '🧻' }
    ] },
    { t: 'listen', say: 'The keys are on the table.', q: 'کدوم جمله رو شنیدی؟', opts: ['The keys are on the table.', 'The keys are under the table.', 'The keys are on the sofa.'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'There is a mirror in the bathroom.', q: 'کدوم جمله رو شنیدی؟', opts: ['There is a mirror in the bathroom.', 'There is a mirror in the bedroom.', 'There is a towel in the bathroom.'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'The cat is ___ the sofa.', q: 'جای خالی چی می‌شه؟', opts: ['on', 'in', 'at', 'to'], a: 0, why: 'گربه روی مبل نشسته → on.', skill: 'reading' },
    { t: 'fill', text: 'Put the milk in the ___ .', a: 'fridge', why: 'شیر را در یخچال می‌گذاریم.' },
    { t: 'type', q: 'به انگلیسی: «لیوان روی میز است.»', a: 'The glass is on the table.', hint: true },
    { t: 'unscramble', words: ['The', 'lamp', 'is', 'next', 'to', 'the', 'bed'], a: 'The lamp is next to the bed', fa: 'چراغ کنار تخت است.' },
    { t: 'match', pairs: [['fridge', 'یخچال'], ['sofa', 'مبل'], ['lamp', 'چراغ'], ['mirror', 'آینه']] },
    { t: 'read', title: 'My Room', text: 'My room is small. There is a bed, a desk and a lamp. The lamp is on the desk. My books are in the cupboard next to the window. There is a big mirror on the wall and a soft towel under it.', fa: 'اتاق من کوچک است. یک تخت، یک میز و یک چراغ دارد. چراغ روی میز است. کتاب‌هایم در کابینت کنار پنجره‌اند. آینه‌ی بزرگی روی دیوار است و حوله‌ی نرمی زیر آن.', questions: [
      { q: 'Where is the lamp?', opts: ['On the desk', 'Under the bed', 'In the cupboard'], a: 0 },
      { q: 'Where are the books?', opts: ['In the cupboard', 'On the bed', 'Under the desk'], a: 0 }
    ] },
    { t: 'dialogue', title: 'Where is it?', lines: [
      { who: 'Mum', en: 'Where is my towel?', fa: 'حوله‌ام کجاست؟' },
      { who: 'Ali', en: 'It is in the bathroom, next to the mirror.', fa: 'در حمام است، کنار آینه.' },
      { who: 'Mum', en: 'And my keys?', fa: 'و کلیدهایم؟' },
      { who: 'Ali', en: 'They are on the kitchen table.', fa: 'روی میز آشپزخانه‌اند.' }
    ], role: 2, skill: 'speaking' },
    { t: 'speakq', q: 'Where are your books?', qFa: 'کتاب‌هایت کجا هستند؟', model: 'My books are on my desk, next to the window. My bag is under the desk.', modelFa: 'کتاب‌هایم روی میزم هستند، کنار پنجره. کیفی‌ام زیر میز است.', skill: 'speaking' },
    { t: 'write', prompt: 'اتاقت را با سه حرف اضافه (in, on, under, next to) توصیف کن.', minWords: 15, keywords: ['on', 'in', 'next to'], model: 'My bed is next to the window. My books are on the desk and my bag is under the desk. My clothes are in the cupboard.', modelFa: 'تختم کنار پنجره است. کتاب‌هایم روی میز هستند و کیفی‌ام زیر میز است. لباس‌هایم در کابینت هستند.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a1-12 ─────────────────────────── */
  { id: 'a2-12', unit: 'a2-u3', steps: [
    { t: 'info', html: '<p>نشانی و مسیر 🗺️</p><p>سؤال: <span class="say" data-say="Excuse me, where is the bank?">Excuse me, where is the bank?</span></p><p>جواب: <span class="say" data-say="Go straight and turn left.">Go straight and turn left.</span> · <span class="say" data-say="It is near the park.">It is near the park.</span></p><table><tr><th>عبارت</th><th>معنی</th></tr><tr><td>go straight</td><td>مستقیم برو</td></tr><tr><td>turn left</td><td>بپیچ به چپ</td></tr><tr><td>turn right</td><td>بپیچ به راست</td></tr><tr><td>next to / near</td><td>کنار / نزدیک</td></tr></table><div class="tip">برای شروع مؤدبانه‌ی سؤال در خیابان بگو Excuse me.</div>' },
    { t: 'vocab', title: 'جاهای شهر', items: [
      { w: 'bank', fa: 'بانک', pr: 'bank', prFa: 'بنک', ipa: 'bæŋk', emoji: '🏦' },
      { w: 'park', fa: 'پارک', pr: 'park', prFa: 'پارک', ipa: 'pɑːrk', emoji: '🌳' },
      { w: 'street', fa: 'خیابان', pr: 'street', prFa: 'استریت', ipa: 'striːt', emoji: '🛣️' },
      { w: 'hospital', fa: 'بیمارستان', pr: 'HOS-pi-tl', prFa: 'هاسپیتل', ipa: 'ˈhɒspɪtl', emoji: '🏥' },
      { w: 'near', fa: 'نزدیک', pr: 'neer', prFa: 'نیر', ipa: 'nɪr', emoji: '📍' },
      { w: 'turn', fa: 'پیچیدن', pr: 'turn', prFa: 'تِرن', ipa: 'tɜːrn', emoji: '↩️' }
    ] },
    { t: 'listen', say: 'Go straight and turn left at the bank.', q: 'کدوم جمله رو شنیدی؟', opts: ['Go straight and turn left at the bank.', 'Go straight and turn right at the bank.', 'Turn left and go straight to the park.'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'The hospital is near the park.', q: 'کدوم جمله رو شنیدی؟', opts: ['The hospital is near the park.', 'The hospital is next to the bank.', 'The park is near the school.'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'Excuse me, ___ is the station?', q: 'کدوم کلمه درست است؟', opts: ['where', 'who', 'what', 'when'], a: 0, why: 'برای پرسیدن مکان از where استفاده می‌کنیم.', skill: 'reading' },
    { t: 'fill', text: 'Turn ___ at the corner. (چپ)', a: 'left', why: 'چپ = left.' },
    { t: 'type', q: 'به انگلیسی: «بانک نزدیک پارک است.»', a: 'The bank is near the park.', hint: true },
    { t: 'unscramble', words: ['Go', 'straight', 'and', 'turn', 'right'], a: 'Go straight and turn right', fa: 'مستقیم برو و بپیچ به راست.' },
    { t: 'match', pairs: [['bank', 'بانک'], ['park', 'پارک'], ['street', 'خیابان'], ['hospital', 'بیمارستان']] },
    { t: 'read', title: 'Finding the Museum', text: 'Excuse me, where is the museum? Go straight on this street and turn left at the bank. The museum is next to a small park. It is near the hospital, too. It takes ten minutes on foot.', fa: 'ببخشید، موزه کجاست؟ در این خیابان مستقیم برو و سر بانک به چپ بپیچ. موزه کنار یک پارک کوچک است. نزدیک بیمارستان هم هست. پیاده ده دقیقه وقت می‌برد.', questions: [
      { q: 'Where should you turn left?', opts: ['At the bank', 'At the museum', 'At the hospital'], a: 0 },
      { q: 'How long does it take on foot?', opts: ['Ten minutes', 'Ten hours', 'Two minutes'], a: 0 }
    ] },
    { t: 'dialogue', title: 'Asking the way', lines: [
      { who: 'Tourist', en: 'Excuse me, where is the bank?', fa: 'ببخشید، بانک کجاست؟' },
      { who: 'Ali', en: 'Go straight and turn right at the park.', fa: 'مستقیم برو و سر پارک به راست بپیچ.' },
      { who: 'Tourist', en: 'Is it far?', fa: 'دور است؟' },
      { who: 'Ali', en: 'No, it is near. Five minutes on foot.', fa: 'نه، نزدیک است. پنج دقیقه پیاده.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'How do I get to the park?', qFa: 'چطور به پارک بروم؟', model: 'Go straight on this street and turn left at the hospital. The park is next to the bank.', modelFa: 'در این خیابان مستقیم برو و سر بیمارستان به چپ بپیچ. پارک کنار بانک است.', skill: 'speaking' },
    { t: 'write', prompt: 'مسیر خانه تا مدرسه‌ات را در سه جمله با go straight / turn / near بنویس.', minWords: 15, keywords: ['go straight', 'turn', 'near'], model: 'Go straight on my street and turn right at the bank. My school is near a small park. It takes ten minutes on foot.', modelFa: 'در خیابان ما مستقیم برو و سر بانک به راست بپیچ. مدرسه‌ام نزدیک یک پارک کوچک است. پیاده ده دقیقه وقت می‌برد.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a1-13 ─────────────────────────── */
  { id: 'a2-13', unit: 'a2-u3', steps: [
    { t: 'info', html: '<p>با چه چیزی جابه‌جا می‌شوی؟ 🚌</p><p><span class="say" data-say="I go to school by bus.">I go to school by bus.</span> · <span class="say" data-say="She takes a taxi to work.">She takes a taxi to work.</span></p><table><tr><th>وسیله</th><th>عبارت</th></tr><tr><td>bus / train / plane</td><td>by bus · by train · by plane</td></tr><tr><td>car / taxi</td><td>by car · take a taxi</td></tr><tr><td>پیاده</td><td>on foot</td></tr></table><div class="tip">با فعل go از by استفاده کن (go by bus) و با take از a: take a taxi.</div>' },
    { t: 'vocab', title: 'حمل‌ونقل', items: [
      { w: 'bus', fa: 'اتوبوس', pr: 'buhs', prFa: 'باس', ipa: 'bʌs', emoji: '🚌' },
      { w: 'train', fa: 'قطار', pr: 'trayn', prFa: 'ترِین', ipa: 'treɪn', emoji: '🚆' },
      { w: 'taxi', fa: 'تاکسی', pr: 'TAK-see', prFa: 'تاکسی', ipa: 'ˈtæksi', emoji: '🚕' },
      { w: 'plane', fa: 'هواپیما', pr: 'playn', prFa: 'پلِین', ipa: 'pleɪn', emoji: '✈️' },
      { w: 'ticket', fa: 'بلیت', pr: 'TIK-it', prFa: 'تیکِت', ipa: 'ˈtɪkɪt', emoji: '🎫' },
      { w: 'station', fa: 'ایستگاه', pr: 'STAY-shn', prFa: 'استِیشِن', ipa: 'ˈsteɪʃn', emoji: '🚉' }
    ] },
    { t: 'listen', say: 'I go to work by train.', q: 'کدوم جمله رو شنیدی؟', opts: ['I go to work by train.', 'I go to work by bus.', 'I go to school by train.'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'She takes a taxi to the station.', q: 'کدوم جمله رو شنیدی؟', opts: ['She takes a taxi to the station.', 'She takes a bus to the station.', 'He takes a taxi to the station.'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'I go to school ___ foot.', q: 'جای خالی چی می‌شه؟', opts: ['on', 'by', 'in', 'at'], a: 0, why: 'عبارت درست on foot است.', skill: 'reading' },
    { t: 'fill', text: 'We take a ___ from Tehran to Mashhad.', a: 'train', why: 'برای مسیر تهران–مشهد قطار می‌گیریم.' },
    { t: 'type', q: 'به انگلیسی: «من با اتوبوس به مدرسه می‌روم.»', a: 'I go to school by bus.', hint: true },
    { t: 'unscramble', words: ['She', 'takes', 'a', 'taxi', 'to', 'work'], a: 'She takes a taxi to work', fa: 'او با تاکسی به سر کار می‌رود.' },
    { t: 'match', pairs: [['bus', 'اتوبوس'], ['train', 'قطار'], ['plane', 'هواپیما'], ['ticket', 'بلیت']] },
    { t: 'read', title: 'Getting Around', text: 'I live in Tehran. I usually go to school by bus. My father goes to work by metro, and my mother takes a taxi. On Fridays we go to the park on foot. In summer we travel by plane to Shiraz.', fa: 'من در تهران زندگی می‌کنم. معمولاً با اتوبوس به مدرسه می‌روم. پدرم با مترو سر کار می‌رود و مادرم تاکسی می‌گیرد. جمعه‌ها پیاده به پارک می‌رویم. تابستان با هواپیما به شیراز سفر می‌کنیم.', questions: [
      { q: 'How does the writer usually go to school?', opts: ['By bus', 'By taxi', 'On foot'], a: 0 },
      { q: 'How do they travel to Shiraz in summer?', opts: ['By plane', 'By train', 'By car'], a: 0 }
    ] },
    { t: 'dialogue', title: 'At the ticket office', lines: [
      { who: 'You', en: 'Can I have two tickets to Isfahan, please?', fa: 'می‌شود دو بلیت به اصفهان بدید؟' },
      { who: 'Clerk', en: 'Of course. The bus leaves at nine.', fa: 'البته. اتوبوس ساعت نه حرکت می‌کند.' },
      { who: 'You', en: 'How much is it?', fa: 'چقدر می‌شود؟' },
      { who: 'Clerk', en: 'It is three hundred thousand tomans.', fa: 'سیصد هزار تومان می‌شود.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'How do you go to school?', qFa: 'چطور به مدرسه می‌روی؟', model: 'I usually go to school by bus, but sometimes I go on foot.', modelFa: 'معمولاً با اتوبوس به مدرسه می‌روم، ولی گاهی پیاده می‌روم.', skill: 'speaking' },
    { t: 'write', prompt: 'در سه جمله بنویس خودت و خانواده‌ات با چه وسیله‌ای جابه‌جا می‌شوید.', minWords: 15, keywords: ['by bus', 'by car', 'on foot'], model: 'I go to school by bus. My father goes to work by car and my mother goes on foot. In summer we travel by plane.', modelFa: 'من با اتوبوس به مدرسه می‌روم. پدرم با ماشین سر کار می‌رود و مادرم پیاده. تابستان با هواپیما سفر می‌کنیم.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a1-14 ─────────────────────────── */
  { id: 'a2-14', unit: 'a2-u4', steps: [
    { t: 'info', html: '<p>some و any 🥛</p><table><tr><th>جمله</th><th>کلمه</th></tr><tr><td>I have <b>some</b> bread.</td><td>مثبت</td></tr><tr><td>I don’t have <b>any</b> bread.</td><td>منفی</td></tr><tr><td>Do you have <b>any</b> bread?</td><td>سؤال</td></tr></table><p>در تعارف هم some می‌آید: <span class="say" data-say="Would you like some tea?">Would you like some tea?</span></p><div class="tip">some و any با اسم غیرقابل‌شمارش (water, bread) و اسم جمع (apples) می‌آیند.</div>' },
    { t: 'vocab', title: 'خوراکی‌ها', items: [
      { w: 'bread', fa: 'نان', pr: 'bred', prFa: 'برِد', ipa: 'bred', emoji: '🍞' },
      { w: 'cheese', fa: 'پنیر', pr: 'cheez', prFa: 'چیز', ipa: 'tʃiːz', emoji: '🧀' },
      { w: 'milk', fa: 'شیر', pr: 'milk', prFa: 'میلک', ipa: 'mɪlk', emoji: '🥛' },
      { w: 'apple', fa: 'سیب', pr: 'AP-pl', prFa: 'اپل', ipa: 'ˈæpl', emoji: '🍎' },
      { w: 'bottle', fa: 'بطری', pr: 'BOT-l', prFa: 'باتل', ipa: 'ˈbɒtl', emoji: '🍾' },
      { w: 'hungry', fa: 'گرسنه', pr: 'HUNG-gree', prFa: 'هانگری', ipa: 'ˈhʌŋɡri', emoji: '😋' }
    ] },
    { t: 'listen', say: 'There is some milk in the fridge.', q: 'کدوم جمله رو شنیدی؟', opts: ['There is some milk in the fridge.', 'There isn’t any milk in the fridge.', 'There is some bread in the fridge.'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'We don’t have any apples.', q: 'کدوم جمله رو شنیدی؟', opts: ['We don’t have any apples.', 'We have some apples.', 'We don’t have any bread.'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'Is there ___ cheese?', q: 'جای خالی چی می‌شه؟', opts: ['any', 'some', 'a', 'many'], a: 0, why: 'در سؤال any می‌آید.', skill: 'reading' },
    { t: 'fill', text: 'I need ___ water, please.', a: 'some', why: 'در جمله‌ی مثبت some می‌آید.' },
    { t: 'type', q: 'به انگلیسی: «من هیچ نانی ندارم.»', a: 'I don’t have any bread.', hint: true },
    { t: 'unscramble', words: ['There', 'are', 'some', 'apples', 'on', 'the', 'table'], a: 'There are some apples on the table', fa: 'چند سیب روی میز هست.' },
    { t: 'match', pairs: [['some', 'مقداری (مثبت)'], ['any', 'هیچ (منفی و سؤال)'], ['a bottle of', 'یک بطری'], ['Would you like…?', 'میل دارید…؟']] },
    { t: 'read', title: 'Breakfast', text: 'We have some bread, some cheese and a bottle of milk for breakfast. We don’t have any eggs today. My mother asks, Do you want any apples? I say, No, thanks. I am not hungry.', fa: 'برای صبحانه مقداری نان، کمی پنیر و یک بطری شیر داریم. امروز تخم‌مرغ نداریم. مادرم می‌پرسد: سیب می‌خواهی؟ می‌گویم: نه، ممنون. گرسنه نیستم.', questions: [
      { q: 'What do they have for breakfast?', opts: ['Bread, cheese and milk', 'Eggs and milk', 'Only apples'], a: 0 },
      { q: 'Do they have any eggs?', opts: ['No, they don’t', 'Yes, they do', 'They have some eggs'], a: 0 }
    ] },
    { t: 'dialogue', title: 'Offering food', lines: [
      { who: 'Sara', en: 'Would you like some tea?', fa: 'چای میل داری؟' },
      { who: 'Ali', en: 'Yes, please. Do you have any milk?', fa: 'بله، ممنون. شیر دارید؟' },
      { who: 'Sara', en: 'Sorry, we don’t have any milk, but we have some cheese.', fa: 'ببخشید، شیر نداریم، ولی پنیر داریم.' },
      { who: 'Ali', en: 'Cheese is fine. Thanks!', fa: 'پنیر هم خوبه. ممنون!' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'What is in your fridge?', qFa: 'در یخچال شما چه چیزی هست؟', model: 'There is some milk and some cheese. There aren’t any apples in the fridge.', modelFa: 'کمی شیر و کمی پنیر هست. سیبی در یخچال نیست.', skill: 'speaking' },
    { t: 'write', prompt: 'در سه جمله بنویس در آشپزخانه چه چیزی هست و چه چیزی نیست (some / any).', minWords: 15, keywords: ['some', 'any', 'isn’t'], model: 'There is some bread on the table. There are some apples in the basket. There isn’t any milk in the fridge.', modelFa: 'مقداری نان روی میز است. چند سیب در سبد هست. شیری در یخچال نیست.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a1-15 ─────────────────────────── */
  { id: 'a2-15', unit: 'a2-u4', steps: [
    { t: 'info', html: '<p>چقدر؟ much / many / a lot of 🧮</p><table><tr><th>کلمه</th><th>با چه اسمی</th><th>مثال</th></tr><tr><td>much</td><td>غیرقابل‌شمارش</td><td>How much water?</td></tr><tr><td>many</td><td>قابل‌شمارش جمع</td><td>How many books?</td></tr><tr><td>a lot of</td><td>هر دو</td><td>a lot of money / a lot of friends</td></tr></table><p><span class="say" data-say="How many students are in your class?">How many students are in your class?</span></p><div class="tip">در جمله‌ی منفی و سؤال، much و many رایج‌اند؛ در جمله‌ی مثبت معمولاً a lot of می‌آید.</div>' },
    { t: 'vocab', title: 'کمیت', items: [
      { w: 'money', fa: 'پول', pr: 'MUH-nee', prFa: 'مانی', ipa: 'ˈmʌni', emoji: '💵' },
      { w: 'time', fa: 'وقت', pr: 'taim', prFa: 'تایم', ipa: 'taɪm', emoji: '⏳' },
      { w: 'water', fa: 'آب', pr: 'WAW-ter', prFa: 'واتِر', ipa: 'ˈwɔːtər', emoji: '💧' },
      { w: 'people', fa: 'مردم', pr: 'PEE-pl', prFa: 'پیپل', ipa: 'ˈpiːpl', emoji: '👥' },
      { w: 'much', fa: 'زیاد (غیرقابل‌شمارش)', pr: 'much', prFa: 'ماچ', ipa: 'mʌtʃ', emoji: '📊' },
      { w: 'many', fa: 'زیاد (قابل‌شمارش)', pr: 'MEN-ee', prFa: 'مِنی', ipa: 'ˈmeni', emoji: '🔢' }
    ] },
    { t: 'listen', say: 'How many eggs do we need?', q: 'کدوم سؤال رو شنیدی؟', opts: ['How many eggs do we need?', 'How much eggs do we need?', 'How many eggs do we have?'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'She doesn’t have much time.', q: 'کدوم جمله رو شنیدی؟', opts: ['She doesn’t have much time.', 'She doesn’t have many times.', 'He doesn’t have much time.'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'How ___ students are there?', q: 'جای خالی چی می‌شه؟', opts: ['many', 'much', 'a lot', 'any'], a: 0, why: 'students قابل‌شمارش است → many.', skill: 'reading' },
    { t: 'fill', text: 'There isn’t ___ milk in the fridge.', a: 'much', why: 'milk غیرقابل‌شمارش است → much.' },
    { t: 'type', q: 'به انگلیسی: «چند تا کتاب داری؟»', a: 'How many books do you have?', hint: true },
    { t: 'unscramble', words: ['How', 'much', 'money', 'do', 'you', 'need'], a: 'How much money do you need', fa: 'چقدر پول لازم داری؟' },
    { t: 'match', pairs: [['much', 'با غیرقابل‌شمارش'], ['many', 'با جمع قابل‌شمارش'], ['a lot of', 'با هر دو'], ['How much…?', 'چه مقدار…؟']] },
    { t: 'read', title: 'A Busy Market', text: 'The market is very busy on Fridays. There are a lot of people and a lot of shops. We buy some fruit and a lot of bread. My mother doesn’t buy much cheese, because we have a lot at home. We don’t need many bags.', fa: 'جمعه‌ها بازار خیلی شلوغ است. آدم‌های زیادی و مغازه‌های زیادی هست. مقداری میوه و کلی نان می‌خریم. مادرم پنیر زیاد نمی‌خرد، چون در خانه زیاد داریم. کیف زیاد لازم نداریم.', questions: [
      { q: 'When is the market busy?', opts: ['On Fridays', 'On Mondays', 'Every morning'], a: 0 },
      { q: 'Why doesn’t the mother buy much cheese?', opts: ['They have a lot at home', 'She doesn’t like cheese', 'It is expensive'], a: 0 }
    ] },
    { t: 'dialogue', title: 'Shopping list', lines: [
      { who: 'Mum', en: 'How much water do we need?', fa: 'چقدر آب لازم داریم؟' },
      { who: 'Ali', en: 'We need a lot. There isn’t much in the fridge.', fa: 'زیاد لازم داریم. در یخچال زیاد نیست.' },
      { who: 'Mum', en: 'And how many eggs?', fa: 'و چند تا تخم‌مرغ؟' },
      { who: 'Ali', en: 'Six, please. We don’t have many.', fa: 'شش تا، لطفاً. زیاد نداریم.' }
    ], role: 2, skill: 'speaking' },
    { t: 'speakq', q: 'How much water do you drink every day?', qFa: 'هر روز چقدر آب می‌نوشی؟', model: 'I drink a lot of water every day. I usually drink six glasses.', modelFa: 'هر روز آب زیادی می‌نوشم. معمولاً شش لیوان می‌نوشم.', skill: 'speaking' },
    { t: 'write', prompt: 'در سه جمله بنویس چه چیزهایی زیاد داری و چه چیزهایی کم (much / many / a lot of).', minWords: 15, keywords: ['a lot of', 'much', 'many'], model: 'I have a lot of books and a lot of friends. I don’t have much free time. I don’t drink many soft drinks.', modelFa: 'کتاب‌های زیادی و دوستان زیادی دارم. وقت آزاد زیادی ندارم. نوشابه‌ی زیادی نمی‌نوشم.', skill: 'writing' }
  ] },

  /* ─────────────────────────── a1-16 ─────────────────────────── */
  { id: 'a2-16', unit: 'a2-u4', steps: [
    { t: 'info', html: '<p>خرید و قیمت 🛍️</p><p>فروشنده: <span class="say" data-say="Can I help you?">Can I help you?</span> — تو: <span class="say" data-say="I would like a blue shirt, please.">I would like a blue shirt, please.</span></p><p>قیمت: <span class="say" data-say="How much is it?">How much is it?</span> — <span class="say" data-say="It is fifty thousand tomans.">It is fifty thousand tomans.</span></p><div class="tip">برای جمع بگو How much <b>are</b> they? و برای مفرد How much <b>is</b> it?</div>' },
    { t: 'vocab', title: 'خرید', items: [
      { w: 'price', fa: 'قیمت', pr: 'praiss', prFa: 'پرایس', ipa: 'praɪs', emoji: '🏷️' },
      { w: 'cheap', fa: 'ارزان', pr: 'cheep', prFa: 'چیپ', ipa: 'tʃiːp', emoji: '🪙' },
      { w: 'expensive', fa: 'گران', pr: 'ik-SPEN-siv', prFa: 'اکسپنسیو', ipa: 'ɪkˈspensɪv', emoji: '💎' },
      { w: 'size', fa: 'اندازه', pr: 'saiz', prFa: 'سایز', ipa: 'saɪz', emoji: '📏' },
      { w: 'colour', fa: 'رنگ', pr: 'KUH-ler', prFa: 'کالِر', ipa: 'ˈkʌlər', emoji: '🎨' },
      { w: 'try', fa: 'امتحان کردن (پوشیدن)', pr: 'trai', prFa: 'ترای', ipa: 'traɪ', emoji: '👕' }
    ] },
    { t: 'listen', say: 'How much is this shirt?', q: 'کدوم سؤال رو شنیدی؟', opts: ['How much is this shirt?', 'How much are these shirts?', 'How much is this skirt?'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'These shoes are very expensive.', q: 'کدوم جمله رو شنیدی؟', opts: ['These shoes are very expensive.', 'These shoes are very cheap.', 'This shirt is very expensive.'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'How much ___ these shoes?', q: 'کدوم درست است؟', opts: ['are', 'is', 'do', 'does'], a: 0, why: 'shoes جمع است → are.', skill: 'reading' },
    { t: 'fill', text: 'Can I ___ this jacket on?', a: 'try', why: 'try on یعنی پرو کردن.' },
    { t: 'type', q: 'به انگلیسی: «این پیراهن چقدر است؟»', a: 'How much is this shirt?', hint: true },
    { t: 'unscramble', words: ['I', 'would', 'like', 'a', 'blue', 'shirt'], a: 'I would like a blue shirt', fa: 'یک پیراهن آبی می‌خواهم.' },
    { t: 'match', pairs: [['price', 'قیمت'], ['cheap', 'ارزان'], ['expensive', 'گران'], ['size', 'اندازه']] },
    { t: 'read', title: 'At the Clothes Shop', text: 'Assistant: Can I help you? Sara: Yes, I would like a red shirt, please. Assistant: What size are you? Sara: Medium. Assistant: Here you are. Sara: How much is it? Assistant: It is four hundred thousand tomans. Sara: That is expensive. Do you have a cheaper one?', fa: 'فروشنده: کمکی می‌توانم بکنم؟ سارا: بله، یک پیراهن قرمز می‌خواهم. فروشنده: چه سایزی هستید؟ سارا: متوسط. فروشنده: بفرمایید. سارا: چقدر است؟ فروشنده: چهارصد هزار تومان. سارا: گران است. ارزان‌تر دارید؟', questions: [
      { q: 'What does Sara want?', opts: ['A red shirt', 'A blue jacket', 'Red shoes'], a: 0 },
      { q: 'Why does she ask for a cheaper one?', opts: ['The shirt is expensive', 'The shirt is small', 'She doesn’t like red'], a: 0 }
    ] },
    { t: 'dialogue', title: 'In the shop', lines: [
      { who: 'Assistant', en: 'Can I help you?', fa: 'کمکی می‌توانم بکنم؟' },
      { who: 'You', en: 'I would like a black bag, please.', fa: 'یک کیف مشکی می‌خواهم.' },
      { who: 'Assistant', en: 'Here you are. It is very cheap.', fa: 'بفرمایید. خیلی ارزان است.' },
      { who: 'You', en: 'How much is it?', fa: 'چقدر است؟' },
      { who: 'Assistant', en: 'Two hundred thousand tomans.', fa: 'دویست هزار تومان.' }
    ], role: 2, skill: 'speaking' },
    { t: 'speakq', q: 'What do you like to buy?', qFa: 'دوست داری چه چیزی بخری؟', model: 'I like to buy books and clothes. This week I want a blue jacket, but jackets are expensive.', modelFa: 'دوست دارم کتاب و لباس بخرم. این هفته یک کاپشن آبی می‌خواهم، ولی کاپشن‌ها گران‌اند.', skill: 'speaking' },
    { t: 'write', prompt: 'یک مکالمه‌ی کوتاه خرید بنویس: سلام، درخواست، سؤال قیمت و تشکر.', minWords: 15, keywords: ['would like', 'How much', 'please'], model: 'A: Can I help you? B: I would like a green shirt, please. A: Here you are. B: How much is it? A: It is cheap. B: Thank you!', modelFa: 'الف: کمکی می‌توانم بکنم؟ ب: یک پیراهن سبز می‌خواهم. الف: بفرمایید. ب: چقدر است؟ الف: ارزان است. ب: ممنون!', skill: 'writing' }
  ] },

  /* ─────────────────────────── a1-17 ─────────────────────────── */
  { id: 'a2-17', unit: 'a2-u4', steps: [
    { t: 'info', html: '<p>در رستوران 🍽️</p><p>گارسون: <span class="say" data-say="Are you ready to order?">Are you ready to order?</span></p><p>تو: <span class="say" data-say="I would like chicken and rice, please.">I would like chicken and rice, please.</span></p><p>آخر کار: <span class="say" data-say="Can we have the bill, please?">Can we have the bill, please?</span></p><div class="tip">مؤدبانه‌ترین شکل سفارش: I would like… / Can I have…? — و همیشه please.</div>' },
    { t: 'vocab', title: 'رستوران', items: [
      { w: 'menu', fa: 'منو', pr: 'MEN-yoo', prFa: 'مِنیو', ipa: 'ˈmenjuː', emoji: '📋' },
      { w: 'waiter', fa: 'گارسون', pr: 'WAY-ter', prFa: 'وِیتِر', ipa: 'ˈweɪtər', emoji: '🧑‍🍳' },
      { w: 'order', fa: 'سفارش دادن', pr: 'OR-der', prFa: 'اُردِر', ipa: 'ˈɔːrdər', emoji: '📝' },
      { w: 'chicken', fa: 'مرغ', pr: 'CHIK-in', prFa: 'چیکِن', ipa: 'ˈtʃɪkɪn', emoji: '🍗' },
      { w: 'rice', fa: 'برنج', pr: 'raiss', prFa: 'رایس', ipa: 'raɪs', emoji: '🍚' },
      { w: 'bill', fa: 'صورت‌حساب', pr: 'bil', prFa: 'بیل', ipa: 'bɪl', emoji: '🧾' }
    ] },
    { t: 'listen', say: 'I would like chicken and rice.', q: 'کدوم جمله رو شنیدی؟', opts: ['I would like chicken and rice.', 'I would like fish and rice.', 'I would like chicken and bread.'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'Can we have the bill, please?', q: 'کدوم جمله رو شنیدی؟', opts: ['Can we have the bill, please?', 'Can we have the menu, please?', 'Can I have the bill, please?'], a: 0, skill: 'listening' },
    { t: 'choice', show: '___ I have the menu, please?', q: 'کدوم کلمه درست است؟', opts: ['Can', 'Am', 'Do', 'Is'], a: 0, why: 'برای درخواست مؤدبانه از Can I…? استفاده می‌کنیم.', skill: 'reading' },
    { t: 'fill', text: 'We would like to ___ now.', a: 'order', why: 'to order یعنی سفارش دادن.' },
    { t: 'type', q: 'به انگلیسی: «من مرغ و برنج می‌خواهم.»', a: 'I would like chicken and rice.', hint: true },
    { t: 'unscramble', words: ['Can', 'we', 'have', 'the', 'bill', 'please'], a: 'Can we have the bill please', fa: 'می‌شود صورت‌حساب را بیاورید؟' },
    { t: 'match', pairs: [['menu', 'منو'], ['waiter', 'گارسون'], ['order', 'سفارش دادن'], ['bill', 'صورت‌حساب']] },
    { t: 'read', title: 'Dinner at a Restaurant', text: 'We go to a small restaurant on Friday. The waiter brings the menu. My father orders chicken and rice. I would like a pizza and a glass of water. The food is very good. At the end, my mother asks for the bill.', fa: 'جمعه به رستوران کوچکی می‌رویم. گارسون منو را می‌آورد. پدرم مرغ و برنج سفارش می‌دهد. من پیتزا و یک لیوان آب می‌خواهم. غذا خیلی خوب است. آخرش مادرم صورتحساب می‌خواهد.', questions: [
      { q: 'What does the father order?', opts: ['Chicken and rice', 'A pizza', 'Fish and rice'], a: 0 },
      { q: 'What does the writer want to drink?', opts: ['A glass of water', 'Tea', 'Milk'], a: 0 }
    ] },
    { t: 'dialogue', title: 'Ordering food', lines: [
      { who: 'Waiter', en: 'Are you ready to order?', fa: 'آماده‌ی سفارش هستید؟' },
      { who: 'You', en: 'Yes. I would like chicken and rice, please.', fa: 'بله. مرغ و برنج می‌خواهم.' },
      { who: 'Waiter', en: 'Anything to drink?', fa: 'نوشیدنی چیزی میل دارید؟' },
      { who: 'You', en: 'A glass of water, please. And can we have the bill later?', fa: 'یک لیوان آب، لطفاً. و می‌شود بعداً صورتحساب را بیاورید؟' }
    ], role: 2, skill: 'speaking' },
    { t: 'speakq', q: 'What do you usually order in a restaurant?', qFa: 'معمولاً در رستوران چه سفارش می‌دهی؟', model: 'I usually order chicken and rice. I always drink a glass of water and I never order pizza.', modelFa: 'معمولاً مرغ و برنج سفارش می‌دهم. همیشه یک لیوان آب می‌نوشم و هرگز پیتزا سفارش نمی‌دهم.', skill: 'speaking' },
    { t: 'write', prompt: 'یک سفارش در رستوران بنویس: سلام، غذا، نوشیدنی و درخواست صورتحساب.', minWords: 15, keywords: ['would like', 'please', 'bill'], model: 'Waiter: Are you ready? Me: I would like chicken and rice, please. A glass of water, please. Can we have the bill now?', modelFa: 'گارسون: آماده‌اید؟ من: مرغ و برنج می‌خواهم. یک لیوان آب، لطفاً. می‌شود الان صورتحساب را بیاورید؟', skill: 'writing' }
  ] },

  /* ─────────────────────────── a1-18 ─────────────────────────── */
  { id: 'a2-18', unit: 'a2-u4', steps: [
    { t: 'info', html: '<p>دوست داشتن و دوست نداشتن ❤️</p><p>بعد از like / love / enjoy / hate فعل با <b>-ing</b> می‌آید:</p><p><span class="say" data-say="I love playing football.">I love playing football.</span> · <span class="say" data-say="She hates getting up early.">She hates getting up early.</span></p><table><tr><th>درجه</th><th>مثال</th></tr><tr><td>love</td><td>I love cooking.</td></tr><tr><td>like</td><td>I like reading.</td></tr><tr><td>don’t like</td><td>I don’t like watching TV.</td></tr><tr><td>hate</td><td>I hate washing dishes.</td></tr></table><div class="tip">enjoy هم مثل like است: I enjoy listening to music.</div>' },
    { t: 'vocab', title: 'علاقه‌ها', items: [
      { w: 'love', fa: 'عاشق بودن', pr: 'luv', prFa: 'لاو', ipa: 'lʌv', emoji: '💖' },
      { w: 'hate', fa: 'متنفر بودن', pr: 'hayt', prFa: 'هِیت', ipa: 'heɪt', emoji: '💔' },
      { w: 'enjoy', fa: 'لذت بردن', pr: 'en-JOI', prFa: 'اِنجوی', ipa: 'ɪnˈdʒɔɪ', emoji: '😊' },
      { w: 'music', fa: 'موسیقی', pr: 'MYOO-zik', prFa: 'میوزیک', ipa: 'ˈmjuːzɪk', emoji: '🎵' },
      { w: 'film', fa: 'فیلم', pr: 'film', prFa: 'فیلم', ipa: 'fɪlm', emoji: '🎬' },
      { w: 'sport', fa: 'ورزش', pr: 'sport', prFa: 'اسپورت', ipa: 'spɔːrt', emoji: '🏅' }
    ] },
    { t: 'listen', say: 'I love playing football.', q: 'کدوم جمله رو شنیدی؟', opts: ['I love playing football.', 'I like playing football.', 'I love watching football.'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'She hates getting up early.', q: 'کدوم جمله رو شنیدی؟', opts: ['She hates getting up early.', 'She likes getting up early.', 'He hates getting up early.'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'He enjoys ___ music.', q: 'کدوم شکل درست است؟', opts: ['listening to', 'listen to', 'listens to', 'to listen'], a: 0, why: 'بعد از enjoy فعل با ing می‌آید: listening to.', skill: 'reading' },
    { t: 'fill', text: 'I don’t like ___ TV at night. (watch)', a: 'watching', why: 'بعد از like فعل ing می‌گیرد.' },
    { t: 'type', q: 'به انگلیسی: «من عاشق آشپزی هستم.»', a: 'I love cooking.', hint: true },
    { t: 'unscramble', words: ['She', 'loves', 'playing', 'the', 'piano'], a: 'She loves playing the piano', fa: 'او عاشق پیانو زدن است.' },
    { t: 'match', pairs: [['love', 'عاشق بودن'], ['like', 'دوست داشتن'], ['hate', 'متنفر بودن'], ['enjoy', 'لذت بردن']] },
    { t: 'read', title: 'Free Time', text: 'In my free time I love listening to music and I enjoy playing football. My sister likes drawing, but she hates washing the dishes. My father doesn’t like shopping. He loves watching films at home with us.', fa: 'در وقت آزادم عاشق گوش دادن به موسیقی هستم و از فوتبال بازی کردن لذت می‌برم. خواهرم نقاشی کشیدن را دوست دارد، ولی از شستن ظرف‌ها متنفر است. پدرم خرید کردن را دوست ندارد. او عاشق تماشای فیلم در خانه با ماست.', questions: [
      { q: 'What does the writer love?', opts: ['Listening to music', 'Washing dishes', 'Shopping'], a: 0 },
      { q: 'What does the sister hate?', opts: ['Washing the dishes', 'Drawing', 'Films'], a: 0 }
    ] },
    { t: 'dialogue', title: 'What do you like?', lines: [
      { who: 'Ali', en: 'What do you like doing at the weekend?', fa: 'آخر هفته دوست داری چه کار کنی؟' },
      { who: 'Sara', en: 'I love reading and I enjoy cooking. What about you?', fa: 'عاشق کتاب خواندنم و از آشپزی لذت می‌برم. تو چطور؟' },
      { who: 'Ali', en: 'I like playing football, but I hate getting up early.', fa: 'فوتبال بازی کردن را دوست دارم، ولی از زود بیدار شدن متنفرم.' },
      { who: 'Sara', en: 'Me too! I don’t like mornings.', fa: 'من هم همین‌طور! صبح‌ها را دوست ندارم.' }
    ], role: 2, skill: 'speaking' },
    { t: 'speakq', q: 'What do you like doing in your free time?', qFa: 'در وقت آزادت دوست داری چه کار کنی؟', model: 'I love playing football and I enjoy listening to music. I don’t like watching TV.', modelFa: 'عاشق فوتبال بازی کردنم و از گوش دادن به موسیقی لذت می‌برم. تماشای تلویزیون را دوست ندارم.', skill: 'speaking' },
    { t: 'write', prompt: 'در سه جمله بنویس چه کارهایی را دوست داری، از چه چیزی لذت می‌بری و از چه چیزی متنفری.', minWords: 15, keywords: ['love', 'enjoy', 'hate'], model: 'I love reading English books. I enjoy playing football with my friends. I hate getting up early on Fridays.', modelFa: 'عاشق خواندن کتاب‌های انگلیسی هستم. از فوتبال بازی کردن با دوستانم لذت می‌برم. از زود بیدار شدن جمعه‌ها متنفرم.', skill: 'writing' }
  ] },

  ]);
})();

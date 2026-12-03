/* LingoLab — C2: nuance, irony, inversion, professional use (c2-01 … c2-08) */
(function () {
  'use strict';
  const D = window.LL.Data;
  D.addLessons([

  /* ─────────────────────────── c2-01 ─────────────────────────── */
  { id: 'c2-01', unit: 'c2-u1', steps: [
    { t: 'info', html: '<p>ظرافت معنا: کلمه‌های هم‌معنی، حس‌های متفاوت 🎨</p><table><tr><th>کلمه</th><th>حس</th></tr><tr><td>slim</td><td>مثبت: خوش‌اندام</td></tr><tr><td>thin</td><td>خنثی</td></tr><tr><td>skinny</td><td>گاهی منفی: لاغرِ زیاد</td></tr><tr><td>childlike</td><td>مثبت: معصوم و کنجکاو</td></tr><tr><td>childish</td><td>منفی: بچگانه</td></tr></table><p><span class="say" data-say="He is determined, not stubborn — there is a difference.">He is determined, not stubborn — there is a difference.</span></p><div class="tip">در نوشتن حرفه‌ای کلمه‌ای را انتخاب کن که حس درست را برساند، نه فقط معنی واژه‌نامه‌ای را.</div>' },
    { t: 'vocab', title: 'کلمه‌های باردار از حس', items: [
      { w: 'slim', fa: 'خوش‌اندام (مثبت)', pr: 'slim', prFa: 'اسلیم', ipa: 'slɪm', emoji: '🙂' },
      { w: 'skinny', fa: 'خیلی لاغر (گاه منفی)', pr: 'SKI-nee', prFa: 'اسکینی', ipa: 'ˈskɪni', emoji: '⚠️' },
      { w: 'childlike', fa: 'معصوم و کنجکاو (مثبت)', pr: 'CHAILD-laik', prFa: 'چایلدلایک', ipa: 'ˈtʃaɪldlaɪk', emoji: '🧸' },
      { w: 'childish', fa: 'بچگانه (منفی)', pr: 'CHAIL-dish', prFa: 'چایلدیش', ipa: 'ˈtʃaɪldɪʃ', emoji: '🙄' },
      { w: 'notorious', fa: 'بدنام (منفی)', pr: 'nə-TOR-ee-əs', prFa: 'نُتوریس', ipa: 'nəʊˈtɔːriəs', emoji: '🚨' },
      { w: 'determined', fa: 'مصمم (مثبت)', pr: 'di-TUR-mind', prFa: 'دیتِرمیند', ipa: 'dɪˈtɜːmɪnd', emoji: '💪' }
    ] },
    { t: 'listen', say: 'He is determined, not stubborn — there is a difference.', q: 'تفاوت در چیست؟', opts: ['مصمم در برابر لجباز', 'لاغر در برابر چاق', 'مهربان در برابر خشن'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'The hotel is ___ for its poor service.', q: 'کدام کلمه مناسب است؟', opts: ['notorious', 'famous', 'popular'], a: 0, why: 'notorious = بدنام؛ برای شهرت منفی.', skill: 'reading' },
    { t: 'fill', text: 'Her ___ curiosity made her a great researcher.', a: 'childlike', why: 'childlike مثبت است: کنجکاوی معصومانه.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «رفتار او بچگانه بود، نه معصومانه.»', a: 'His behaviour was childish, not childlike.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['The', 'word', 'carries', 'a', 'negative', 'connotation'], a: 'The word carries a negative connotation', fa: 'این کلمه بار معنایی منفی دارد.', skill: 'writing' },
    { t: 'match', pairs: [['slim', 'خوش‌اندام (مثبت)'], ['skinny', 'خیلی لاغر (منفی)'], ['childlike', 'معصوم (مثبت)'], ['childish', 'بچگانه (منفی)'], ['notorious', 'بدنام']], q: 'کلمه و حس آن را وصل کن', skill: 'reading' },
    { t: 'read', title: 'One word, two meanings', text: 'A politician described the plan as “ambitious”. Supporters heard vision; critics heard fantasy. The same word carried two opposite connotations. Later, a journalist called the minister “determined”, while the opposition preferred “stubborn”. Neither word was false — each simply chose a feeling. Skilled writers know that the choice of a synonym is never neutral.', fa: 'سیاستمداری طرح را «ambitious» خواند. حامیان آن را دوراندیشی شنیدند؛ منتقدان خیال‌پردازی. همان کلمه دو بار معنایی متضاد داشت. بعداً روزنامه‌نگاری وزیر را «determined» خواند و مخالفان «stubborn» را ترجیح دادند. هیچ‌کدام دروغ نبود — هر یک فقط حسی را انتخاب کرده بود. نویسندگان ماهر می‌دانند انتخاب مترادف هرگز بی‌طرف نیست.', questions: [
      { q: 'What did critics hear in “ambitious”?', opts: ['Fantasy', 'Vision', 'Caution'], a: 0 },
      { q: 'What does the text say about synonyms?', opts: ['Their choice is never neutral', 'They are always false', 'They are easy to translate'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Choosing the right word', lines: [
      { who: 'Editor', en: 'You called the app “cheap”. Do you mean affordable?', fa: 'تو اپ را «cheap» خواندی. منظورت affordable است؟' },
      { who: 'Writer', en: 'Yes — good value, not low quality.', fa: 'بله — ارزش خوب، نه کیفیت پایین.' },
      { who: 'Editor', en: 'Then use “affordable”. “Cheap” sounds negative.', fa: 'پس «affordable» بنویس. «cheap» منفی به گوش می‌رسد.' },
      { who: 'Writer', en: 'Good point. One word changes the whole review.', fa: 'نکته‌ی خوبی است. یک کلمه کل نقد را عوض می‌کند.' }
    ], role: 0, skill: 'speaking' },
    { t: 'speakq', q: 'Explain the difference in feeling between two of these: cheap/affordable, famous/notorious, thin/slim.', qFa: 'تفاوت حس دو جفت از این کلمه‌ها را توضیح بده: cheap/affordable، famous/notorious، thin/slim.', model: '“Famous” simply means well known, while “notorious” means well known for something bad. A scientist can be famous; a criminal is usually notorious. The facts may be similar, but the feeling is completely different.', modelFa: '«famous» فقط یعنی مشهور، ولی «notorious» یعنی به چیزی بد مشهور. یک دانشمند می‌تواند famous باشد؛ یک مجرم معمولاً notorious. واقعیت ممکن است شبیه باشد، ولی حس کاملاً متفاوت است.', skill: 'speaking' },
    { t: 'write', prompt: 'دو جمله بنویس که یک واقعیت را با دو کلمه‌ی هم‌معنیِ متفاوت بیان کند و حس را عوض کند.', minWords: 20, keywords: ['but', 'sounds'], model: 'The flat is small but cosy. The flat is cramped and dark. Both describe the same room, yet the first invites you in and the second warns you away.', modelFa: 'آپارتمان کوچک است ولی دنج. آپارتمان تنگ و تاریک است. هر دو یک اتاق را توصیف می‌کنند، ولی اولی دعوت می‌کند و دومی هشدار می‌دهد.', skill: 'writing' }
  ] },

  /* ─────────────────────────── c2-02 ─────────────────────────── */
  { id: 'c2-02', unit: 'c2-u1', steps: [
    { t: 'info', html: '<p>طعنه، کنایه و کم‌گویی 🎭</p><table><tr><th>ابزار</th><th>نمونه</th><th>معنی واقعی</th></tr><tr><td>Irony</td><td>“Great, another delay.”</td><td>اصلاً عالی نیست</td></tr><tr><td>Understatement</td><td>“It’s a bit cold.” (منفی ۱۰)</td><td>خیلی سرد است</td></tr><tr><td>Euphemism</td><td>“He passed away.”</td><td>او مرد</td></tr><tr><td>Sarcasm</td><td>“Nice parking.” (ماشین کج)</td><td>توهین تلخ</td></tr></table><p><span class="say" data-say="Well, that went well — said after a complete disaster.">Well, that went well — said after a complete disaster.</span></p><div class="tip">لحن را از زمینه بفهم، نه از کلمه‌ها؛ در متن نوشتاری، علامت نقل‌قول و آهنگ جمله کمک می‌کند.</div>' },
    { t: 'vocab', title: 'واژه‌های لحن', items: [
      { w: 'irony', fa: 'طنز موقعیت / کنایه', pr: 'AI-rə-nee', prFa: 'آیرنی', ipa: 'ˈaɪrəni', emoji: '🎭' },
      { w: 'sarcasm', fa: 'طعنه‌ی تلخ', pr: 'SAR-kaz-əm', prFa: 'سارکزم', ipa: 'ˈsɑːkæzəm', emoji: '😏' },
      { w: 'understatement', fa: 'کم‌گویی', pr: 'UN-də-stayt-mənt', prFa: 'آندِستِیتمنت', ipa: 'ˈʌndəsteɪtmənt', emoji: '🤏' },
      { w: 'euphemism', fa: 'به‌گویش نیکو (لفظ ملایم)', pr: 'YOO-fə-mi-zəm', prFa: 'یوفمیزم', ipa: 'ˈjuːfəmɪzəm', emoji: '🕊️' },
      { w: 'tone', fa: 'لحن', pr: 'tohn', prFa: 'تون', ipa: 'təʊn', emoji: '🎵' },
      { w: 'literally', fa: 'به‌معنای واقعی کلمه', pr: 'LI-tə-rə-lee', prFa: 'لیترِلی', ipa: 'ˈlɪtərəli', emoji: '🔤' }
    ] },
    { t: 'listen', say: 'Well, that went well — said after a complete disaster.', q: 'این جمله در واقع چه معنایی دارد؟', opts: ['اوضاع فاجعه بود', 'همه‌چیز عالی بود', 'هنوز شروع نشده'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'After the third power cut, he said: “Lovely evening.” This is ___.', q: 'کدام گزینه درست است؟', opts: ['irony', 'a euphemism', 'a fact'], a: 0, why: 'حرف برعکس واقعیت = irony.', skill: 'reading' },
    { t: 'fill', text: '“He passed away” is a ___ for “he died”.', a: 'euphemism', why: 'euphemism = لفظ ملایم‌تر.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی (کم‌گویی): «فقط کمی باران می‌آمد.» (واقعاً سیل بود)', a: 'It was a bit rainy.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['Her', 'tone', 'was', 'hard', 'to', 'read'], a: 'Her tone was hard to read', fa: 'لحن او سخت قابل فهم بود.', skill: 'writing' },
    { t: 'match', pairs: [['irony', 'گفتن برعکس واقعیت'], ['sarcasm', 'طعنه‌ی تلخ و توهین‌آمیز'], ['understatement', 'کوچک‌تر نشان دادن'], ['euphemism', 'لفظ ملایم برای موضوع تلخ'], ['tone', 'لحن گفتار']], q: 'اصطلاح و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'The interview', text: 'The interview lasted four hours and ended with a broken laptop. “Well,” said Sara, “that went well.” Nobody laughed. Later, her colleague described the day as “a little stressful” — an understatement that everyone understood. When the manager said the project needed “a few small changes”, the team knew the truth was closer to a complete rewrite.', fa: 'مصاحبه چهار ساعت طول کشید و با لپ‌تاپ خراب تمام شد. سارا گفت: «خب، خوب پیش رفت.» هیچ‌کس نخندید. بعداً همکارش آن روز را «کمی استرس‌زا» خواند — کم‌گویی‌ای که همه فهمیدند. وقتی مدیر گفت پروژه «چند تغییر کوچک» لازم دارد، تیم می‌دانست واقعیت نزدیک به بازنویسی کامل است.', questions: [
      { q: 'What does “that went well” really mean here?', opts: ['It was a disaster', 'It was a success', 'It was cancelled'], a: 0 },
      { q: 'What did the manager really mean?', opts: ['A complete rewrite', 'A small edit', 'No changes'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Reading the tone', lines: [
      { who: 'Mina', en: 'He said my presentation was “interesting”.', fa: 'گفت ارائه‌ام «جالب» بود.' },
      { who: 'Omid', en: 'Was it a compliment or sarcasm?', fa: 'تعریف بود یا طعنه؟' },
      { who: 'Mina', en: 'He smiled and looked at his phone.', fa: 'لبخند زد و به گوشی‌اش نگاه کرد.' },
      { who: 'Omid', en: 'Then it was probably not a compliment.', fa: 'پس احتمالاً تعریف نبود.' }
    ], role: 0, skill: 'speaking' },
    { t: 'speakq', q: 'Say a sentence with irony and then explain what you really meant.', qFa: 'یک جمله‌ی کنایه‌آمیز بگو و بعد توضیح بده واقعاً چه منظوری داشتی.', model: '“Fantastic, the train is late again.” I do not think it is fantastic at all — I am tired and I will miss my meeting. The words say one thing, but my tone says the opposite.', modelFa: '«عالی، قطار باز هم دیر است.» اصلاً عالی نمی‌دانم — خسته‌ام و به جلسه‌ام نمی‌رسم. کلمه‌ها یک چیز می‌گویند، ولی لحنم برعکس.', skill: 'speaking' },
    { t: 'write', prompt: 'یک پاراگراف کوتاه بنویس که در آن یک جمله‌ی کنایه‌آمیز و یک کم‌گویی به کار رفته باشد.', minWords: 25, keywords: ['well', 'a bit'], model: 'The launch failed twice in one morning. “Well, that went well,” said the manager, staring at the screen. Later she admitted the day had been “a bit difficult”. Everyone in the room understood both sentences perfectly.', modelFa: 'رونمایی در یک صبح دو بار شکست خورد. مدیر در حالی که به صفحه نگاه می‌کرد گفت: «خب، خوب پیش رفت.» بعد پذیرفت روز «کمی سخت» بوده است. همه‌ی حاضرین هر دو جمله را کامل فهمیدند.', skill: 'writing' }
  ] },

  /* ─────────────────────────── c2-03 ─────────────────────────── */
  { id: 'c2-03', unit: 'c2-u1', steps: [
    { t: 'info', html: '<p>تأکید: وارونه‌سازی و جمله‌ی شکافته 🔨</p><table><tr><th>ساختار</th><th>نمونه</th></tr><tr><td>Never + inversion</td><td><b>Never have I</b> seen such a thing.</td></tr><tr><td>Not only… but also</td><td><b>Not only did</b> she win, <b>but</b> she broke the record.</td></tr><tr><td>Cleft</td><td><b>It was</b> the price <b>that</b> changed my mind.</td></tr><tr><td>What-cleft</td><td><b>What I need is</b> more time.</td></tr></table><p><span class="say" data-say="Not only did the team finish early, but they also found two bugs.">Not only did the team finish early, but they also found two bugs.</span></p><div class="tip">در وارونه‌سازی بعد از never/rarely/not only فعل کمکی می‌آید: Never <b>have I</b>…، نه Never I have….</div>' },
    { t: 'vocab', title: 'واژه‌های تأکید', items: [
      { w: 'inversion', fa: 'وارونه‌سازی', pr: 'in-VUR-zhən', prFa: 'اینوِژن', ipa: 'ɪnˈvɜːʃn', emoji: '🔄' },
      { w: 'emphasis', fa: 'تأکید', pr: 'EM-fə-sis', prFa: 'امفسیس', ipa: 'ˈemfəsɪs', emoji: '❗' },
      { w: 'rarely', fa: 'به‌ندرت', pr: 'RAIR-lee', prFa: 'رِرلی', ipa: 'ˈreəli', emoji: '🕳️' },
      { w: 'not only', fa: 'نه فقط', pr: 'not OHN-lee', prFa: 'نات اُنلی', ipa: 'nɒt ˈəʊnli', emoji: '➕' },
      { w: 'auxiliary', fa: 'فعل کمکی', pr: 'awg-ZIL-yə-ree', prFa: 'اوگزیلیِری', ipa: 'ɔːɡˈzɪliəri', emoji: '🔧' },
      { w: 'cleft sentence', fa: 'جمله‌ی شکافته (تأکیدی)', pr: 'kleft SEN-təns', prFa: 'کلِفت سنتنس', ipa: 'kleft ˈsentəns', emoji: '✂️' }
    ] },
    { t: 'listen', say: 'Not only did the team finish early, but they also found two bugs.', q: 'تیم چه کار کرد؟', opts: ['زود تمام کرد و دو باگ هم پیدا کرد', 'دیر تمام کرد', 'پروژه را رها کرد'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'Never ___ such a difficult exam.', q: 'کدام گزینه درست است؟', opts: ['have I seen', 'I have seen', 'did I saw'], a: 0, why: 'بعد از Never وارونه‌سازی: have I seen.', skill: 'reading' },
    { t: 'fill', text: 'It was her honesty ___ impressed me most.', a: 'that', why: 'جمله‌ی شکافته: It was X that…', skill: 'writing' },
    { t: 'type', q: 'با تأکید بازنویسی کن: «I need more time.» (What…)', a: 'What I need is more time.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['Rarely', 'do', 'we', 'see', 'such', 'dedication'], a: 'Rarely do we see such dedication', fa: 'به‌ندرت چنین فداکاری‌ای می‌بینیم.', skill: 'writing' },
    { t: 'match', pairs: [['Never have I…', 'هرگز من… نکرده‌ام'], ['Not only did…', 'نه فقط…'], ['It was X that…', 'این X بود که…'], ['What I need is…', 'چیزی که لازم دارم…'], ['Rarely do we…', 'به‌ندرت ما…']], q: 'ساختار و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'A speech opening', text: 'Never before had the company faced such a challenge. Not only did sales fall, but two key clients also left. It was the engineers who kept the product alive. What the board needed was not a new slogan but a clear plan. Rarely has a single meeting mattered so much.', fa: 'شرکت هرگز پیش از این با چنین چالشی روبه‌رو نشده بود. نه فقط فروش افتاد، بلکه دو مشتری کلیدی هم رفتند. این مهندسان بودند که محصول را زنده نگه داشتند. چیزی که هیئت‌مدیره لازم داشت شعار تازه نبود، یک برنامه‌ی روشن بود. به‌ندرت یک جلسه این‌قدر مهم بوده است.', questions: [
      { q: 'Who kept the product alive?', opts: ['The engineers', 'The clients', 'The board'], a: 0 },
      { q: 'What did the board need?', opts: ['A clear plan', 'A new slogan', 'More clients'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Editing for emphasis', lines: [
      { who: 'Coach', en: 'Your sentence is correct but flat.', fa: 'جمله‌ات درست است ولی بی‌تأکید.' },
      { who: 'Speaker', en: 'How can I make it stronger?', fa: 'چطور قوی‌ترش کنم؟' },
      { who: 'Coach', en: 'Start with “Not only did we…”.', fa: 'با «Not only did we…» شروع کن.' },
      { who: 'Speaker', en: 'Not only did we survive, but we grew.', fa: 'نه فقط زنده ماندیم، بلکه رشد کردیم.' }
    ], role: 0, skill: 'speaking' },
    { t: 'speakq', q: 'Emphasise one achievement of yours using “Not only did…” or “What I … is…”.', qFa: 'یکی از دستاوردهایت را با «Not only did…» یا «What I … is…» تأکید کن.', model: 'Not only did I finish the course, but I also taught two friends to use the app. What I am most proud of is that I never missed a week.', modelFa: 'نه فقط دوره را تمام کردم، بلکه به دو دوستم هم یاد دادم از اپ استفاده کنند. چیزی که بیشتر به آن افتخار می‌کنم این است که هیچ هفته‌ای را جا نینداختم.', skill: 'speaking' },
    { t: 'write', prompt: 'دو جمله بنویس و در آن‌ها یک وارونه‌سازی و یک جمله‌ی شکافته به کار ببر.', minWords: 22, keywords: ['Never', 'that'], model: 'Never have I seen a team recover so quickly. It was the project manager that kept everyone calm under pressure.', modelFa: 'هرگز تیمی را ندیده‌ام این‌قدر سریع برگردد. این مدیر پروژه بود که همه را زیر فشار آرام نگه داشت.', skill: 'writing' }
  ] },

  /* ─────────────────────────── c2-04 ─────────────────────────── */
  { id: 'c2-04', unit: 'c2-u1', steps: [
    { t: 'info', html: '<p>اسم‌سازی و مجهولِ بی‌شخص 🏛️</p><p>در نوشتار آکادمیک، فعل را به اسم تبدیل می‌کنند تا متن رسمی‌تر و فشرده‌تر شود:</p><table><tr><th>ساده</th><th>اسم‌سازی‌شده</th></tr><tr><td>They implemented the policy and it failed.</td><td>The <b>implementation</b> of the policy resulted in <b>failure</b>.</td></tr><tr><td>People believe that…</td><td><b>It is believed that</b>…</td></tr><tr><td>We analysed the data.</td><td><b>An analysis</b> of the data was carried out.</td></tr></table><p><span class="say" data-say="The implementation of the new policy led to a significant reduction in costs.">The implementation of the new policy led to a significant reduction in costs.</span></p><div class="tip">اسم‌سازی زیاد، متن را خشک می‌کند؛ در هر پاراگراف یک یا دو مورد کافی است.</div>' },
    { t: 'vocab', title: 'اسم‌های آکادمیک', items: [
      { w: 'implementation', fa: 'اجرا، پیاده‌سازی', pr: 'im-pli-men-TAY-shən', prFa: 'ایمپلیمنتیشن', ipa: 'ˌɪmplɪmenˈteɪʃn', emoji: '⚙️' },
      { w: 'analysis', fa: 'تحلیل', pr: 'ə-NA-lə-sis', prFa: 'اَنالِسیس', ipa: 'əˈnæləsɪs', emoji: '🔬' },
      { w: 'reduction', fa: 'کاهش', pr: 'ri-DUK-shən', prFa: 'ریداکشن', ipa: 'rɪˈdʌkʃn', emoji: '📉' },
      { w: 'policy', fa: 'سیاست، خط‌مشی', pr: 'PO-lə-see', prFa: 'پالِسی', ipa: 'ˈpɒləsi', emoji: '📜' },
      { w: 'it is believed', fa: 'باور بر این است', pr: 'it iz bi-LEEVD', prFa: 'ایت ایز بیلیود', ipa: 'ɪt ɪz bɪˈliːvd', emoji: '🗣️' },
      { w: 'carry out', fa: 'انجام دادن (پژوهش)', pr: 'KA-ree owt', prFa: 'کَری اوت', ipa: 'ˈkæri aʊt', emoji: '🧪' }
    ] },
    { t: 'listen', say: 'The implementation of the new policy led to a significant reduction in costs.', q: 'نتیجه‌ی اجرای سیاست چه بود؟', opts: ['کاهش چشمگیر هزینه‌ها', 'افزایش هزینه‌ها', 'تعطیلی شرکت'], a: 0, skill: 'listening' },
    { t: 'choice', show: '___ is believed that the market will recover.', q: 'کدام گزینه درست است؟', opts: ['It', 'There', 'This'], a: 0, why: 'مجهول بی‌شخص: It is believed that…', skill: 'reading' },
    { t: 'fill', text: 'An ___ of the data was carried out by two researchers.', a: 'analysis', why: 'an analysis of… (حرف تعریف an).', skill: 'writing' },
    { t: 'type', q: 'اسم‌سازی کن: «They reduced the budget, so the project slowed.»', a: 'The reduction of the budget resulted in a slowdown of the project.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['The', 'analysis', 'was', 'carried', 'out', 'carefully'], a: 'The analysis was carried out carefully', fa: 'تحلیل با دقت انجام شد.', skill: 'writing' },
    { t: 'match', pairs: [['implementation', 'اجرا و پیاده‌سازی'], ['analysis', 'تحلیل'], ['reduction', 'کاهش'], ['carry out', 'انجام دادن (پژوهش)'], ['it is believed', 'باور بر این است']], q: 'واژه و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'A formal report', text: 'The implementation of the new policy was completed in March. An analysis of the first three months shows a reduction in waiting times of approximately 20 per cent. It is believed that the change will also lower staff turnover, although further research is required. A full evaluation will be carried out in September.', fa: 'اجرای سیاست جدید در مارس کامل شد. تحلیل سه ماه اول کاهش حدود ۲۰ درصدی زمان انتظار را نشان می‌دهد. باور بر این است که این تغییر جابه‌جایی کارکنان را هم کم می‌کند، هرچند پژوهش بیشتری لازم است. ارزیابی کامل در سپتامبر انجام می‌شود.', questions: [
      { q: 'How much did waiting times fall?', opts: ['About 20 per cent', 'About 50 per cent', 'About 2 per cent'], a: 0 },
      { q: 'When will the full evaluation happen?', opts: ['In September', 'In March', 'Next week'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Making a report formal', lines: [
      { who: 'Editor', en: '“We did the analysis and we found problems.”', fa: '«تحلیل را انجام دادیم و مشکل پیدا کردیم.»' },
      { who: 'Writer', en: 'Too personal for a report?', fa: 'برای گزارش زیادی شخصی است؟' },
      { who: 'Editor', en: 'Yes. Try “An analysis was carried out”.', fa: 'بله. «An analysis was carried out» را امتحان کن.' },
      { who: 'Writer', en: 'And “problems were identified”.', fa: 'و «problems were identified».' }
    ], role: 0, skill: 'speaking' },
    { t: 'speakq', q: 'Turn this into formal academic style out loud: “We checked the results and we think prices will fall.”', qFa: 'این جمله را بلند به سبک آکادمیک تبدیل کن: «We checked the results and we think prices will fall.»', model: 'An analysis of the results was carried out. It is believed that prices will decline in the coming months.', modelFa: 'تحلیلی از نتایج انجام شد. باور بر این است که قیمت‌ها در ماه‌های آینده کاهش می‌یابد.', skill: 'speaking' },
    { t: 'write', prompt: 'دو جمله‌ی رسمی بنویس و در آن‌ها اسم‌سازی و مجهول بی‌شخص به کار ببر.', minWords: 22, keywords: ['analysis', 'it is'], model: 'An analysis of the survey was carried out last week. It is believed that the implementation of the new system will reduce costs.', modelFa: 'تحلیل نظرسنجی هفته‌ی گذشته انجام شد. باور بر این است که اجرای سیستم جدید هزینه‌ها را کم می‌کند.', skill: 'writing' }
  ] },

  /* ─────────────────────────── c2-05 ─────────────────────────── */
  { id: 'c2-05', unit: 'c2-u2', steps: [
    { t: 'info', html: '<p>مذاکره و متقاعدسازی 🤝</p><table><tr><th>هدف</th><th>عبارت</th></tr><tr><td>شرط گذاشتن</td><td><b>If you could</b>…, <b>we would be prepared to</b>…</td></tr><tr><td>امتیاز دادن</td><td><b>We can offer</b>… <b>in return for</b>…</td></tr><tr><td>خط قرمز</td><td>That’s a <b>deal-breaker</b> for us.</td></tr><tr><td>خرید زمان</td><td><b>Let me take that back</b> to my team.</td></tr></table><p><span class="say" data-say="If you could shorten the delivery time, we would be prepared to increase the order.">If you could shorten the delivery time, we would be prepared to increase the order.</span></p><div class="tip">در مذاکره‌ی حرفه‌ای هیچ‌وقت «no» خشک نگو؛ بگو «that’s difficult, but here is what we can do».</div>' },
    { t: 'vocab', title: 'زبان مذاکره', items: [
      { w: 'negotiate', fa: 'مذاکره کردن', pr: 'ni-GOH-shee-ayt', prFa: 'نیگوشیِیت', ipa: 'nɪˈɡəʊʃieɪt', emoji: '🤝' },
      { w: 'concession', fa: 'امتیاز (در مذاکره)', pr: 'kən-SESH-ən', prFa: 'کِنسِشن', ipa: 'kənˈseʃn', emoji: '🎁' },
      { w: 'leverage', fa: 'ابزار فشار، برگ برنده', pr: 'LEV-ə-rij', prFa: 'لِوِریج', ipa: 'ˈliːvərɪdʒ', emoji: '⚖️' },
      { w: 'deal-breaker', fa: 'موردی که توافق را خراب می‌کند', pr: 'DEEL-bray-kə', prFa: 'دیلبرِیکِر', ipa: 'ˈdiːl breɪkə(r)', emoji: '🚫' },
      { w: 'compromise', fa: 'سازش', pr: 'KOM-prə-maiz', prFa: 'کامپرِمایز', ipa: 'ˈkɒmprəmaɪz', emoji: '🤲' },
      { w: 'take back', fa: 'بردن برای بررسی', pr: 'tayk bak', prFa: 'تیک بک', ipa: 'teɪk bæk', emoji: '↩️' }
    ] },
    { t: 'listen', say: 'If you could shorten the delivery time, we would be prepared to increase the order.', q: 'شرط افزایش سفارش چیست؟', opts: ['کوتاه شدن زمان تحویل', 'کاهش قیمت', 'افزایش کیفیت'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'If you ___ the price, we would sign today.', q: 'کدام گزینه درست است؟', opts: ['reduced', 'reduce', 'will reduce'], a: 0, why: 'شرطی نوع دوم: if + past, would + فعل.', skill: 'reading' },
    { t: 'fill', text: 'Free shipping is a ___ for us; we cannot sign without it.', a: 'deal-breaker', why: 'deal-breaker = خط قرمز مذاکره.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی (مؤدبانه): «اگر بتوانید زودتر تحویل دهید، آماده‌ایم بیشتر سفارش دهیم.»', a: 'If you could deliver earlier, we would be prepared to order more.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['We', 'can', 'offer', 'a', 'discount', 'in', 'return'], a: 'We can offer a discount in return', fa: 'در عوض می‌توانیم تخفیف بدهیم.', skill: 'writing' },
    { t: 'match', pairs: [['negotiate', 'مذاکره کردن'], ['concession', 'امتیاز دادن'], ['leverage', 'برگ برنده'], ['deal-breaker', 'خط قرمز توافق'], ['compromise', 'سازش']], q: 'واژه و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'The contract meeting', text: '“We can offer a five per cent discount in return for a two-year contract.” “That is attractive, but payment within thirty days is a deal-breaker for us. If you could accept sixty days, we would be prepared to sign this week.” “Sixty is difficult. Let me take that back to my manager, and I will call you tomorrow.”', fa: '«در عوض قرارداد دو ساله، پنج درصد تخفیف می‌دهیم.» «جذاب است، ولی پرداخت تا سی روز برای ما خط قرمز است. اگر شصت روز را بپذیرید، آماده‌ایم همین هفته امضا کنیم.» «شصت روز سخت است. بگذارید با مدیرم مطرح کنم و فردا تماس می‌گیرم.»', questions: [
      { q: 'What is the deal-breaker for the buyer?', opts: ['Payment within thirty days', 'A two-year contract', 'The discount'], a: 0 },
      { q: 'What will the seller do next?', opts: ['Talk to the manager and call tomorrow', 'Sign immediately', 'Cancel the deal'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Negotiating a deadline', lines: [
      { who: 'Client', en: 'Can you deliver by Friday?', fa: 'می‌توانید تا جمعه تحویل دهید؟' },
      { who: 'Supplier', en: 'Friday is tight. If we added a small fee, we could hire extra staff.', fa: 'جمعه سخت است. اگر هزینه‌ی کمی اضافه شود، می‌توانیم نیروی بیشتری بگیریم.' },
      { who: 'Client', en: 'No extra fee, but we can pay half in advance.', fa: 'هزینه‌ی اضافه نه، ولی می‌توانیم نصف را پیش‌پرداخت کنیم.' },
      { who: 'Supplier', en: 'That works. Let’s put it in writing.', fa: 'قبول است. بیایید کتبی‌اش کنیم.' }
    ], role: 0, skill: 'speaking' },
    { t: 'speakq', q: 'Negotiate a later deadline with your boss or teacher in three sentences.', qFa: 'با مدیر یا معلمت در سه جمله درباره‌ی مهلت مذاکره کن.', model: 'I understand the deadline is Friday. If I could have until Monday, I would be able to test the work properly. In return, I can send you a short progress report every evening.', modelFa: 'می‌دانم مهلت جمعه است. اگر تا دوشنبه وقت داشته باشم، می‌توانم کار را درست تست کنم. در عوض هر شب گزارش کوتاهی از پیشرفت می‌فرستم.', skill: 'speaking' },
    { t: 'write', prompt: 'یک پیشنهاد مذاکره‌ای سه‌جمله‌ای بنویس: شرط، امتیاز، خط قرمز.', minWords: 28, keywords: ['if', 'would', 'deal'], model: 'If you could confirm the order today, we would be prepared to cover the shipping. We can also offer free training for your team. However, payment after delivery is a deal-breaker for us.', modelFa: 'اگر امروز سفارش را تأیید کنید، آماده‌ایم هزینه‌ی ارسال را بپردازیم. همچنین می‌توانیم آموزش رایگان تیمتان را بدهیم. ولی پرداخت پس از تحویل برای ما خط قرمز است.', skill: 'writing' }
  ] },

  /* ─────────────────────────── c2-06 ─────────────────────────── */
  { id: 'c2-06', unit: 'c2-u2', steps: [
    { t: 'info', html: '<p>ارائه‌ی حرفه‌ای 🎤</p><table><tr><th>بخش</th><th>عبارت</th></tr><tr><td>شروع</td><td><b>I’d like to begin by</b>…</td></tr><tr><td>انتقال</td><td><b>Turning to</b> the numbers…</td></tr><tr><td>تأکید</td><td><b>What really matters here is</b>…</td></tr><tr><td>پایان</td><td><b>To sum up</b>, three points stand out.</td></tr></table><p><span class="say" data-say="I’d like to begin by outlining the three main findings.">I’d like to begin by outlining the three main findings.</span></p><div class="tip">در ارائه هر بخش را با یک جمله‌ی راهنما شروع کن؛ شنونده باید بداند کجاست.</div>' },
    { t: 'vocab', title: 'زبان ارائه', items: [
      { w: 'outline', fa: 'خلاصه کردن، طرح کلی دادن', pr: 'OWT-lain', prFa: 'اوتلاین', ipa: 'ˈaʊtlaɪn', emoji: '🗂️' },
      { w: 'signpost', fa: 'راهنما دادن در گفتار', pr: 'SAIN-pohst', prFa: 'ساینپوست', ipa: 'ˈsaɪnpəʊst', emoji: '🪧' },
      { w: 'highlight', fa: 'برجسته کردن', pr: 'HAI-lait', prFa: 'هایلایت', ipa: 'ˈhaɪlaɪt', emoji: '🔆' },
      { w: 'turn to', fa: 'روی آوردن به (موضوع بعد)', pr: 'turn tə', prFa: 'تِرن تو', ipa: 'tɜːn tə', emoji: '➡️' },
      { w: 'to sum up', fa: 'خلاصه این‌که', pr: 'tə sum up', prFa: 'تو سام آپ', ipa: 'tə sʌm ʌp', emoji: '🧾' },
      { w: 'rhetorical question', fa: 'پرسش بلاغی', pr: 'ri-TOR-i-kəl KWES-chən', prFa: 'ریتوریکل کِسچِن', ipa: 'rɪˈtɒrɪkl ˈkwestʃən', emoji: '❔' }
    ] },
    { t: 'listen', say: 'I’d like to begin by outlining the three main findings.', q: 'ارائه‌دهنده با چه چیزی شروع می‌کند؟', opts: ['خلاصه‌ی سه یافته‌ی اصلی', 'پرسش از حضار', 'معرفی تیم'], a: 0, skill: 'listening' },
    { t: 'choice', show: '___ to the second point: costs.', q: 'کدام گزینه درست است؟', opts: ['Turning', 'Turn', 'To turn'], a: 0, why: 'عبارت ثابت: Turning to…', skill: 'reading' },
    { t: 'fill', text: 'To ___ up, we need three more weeks.', a: 'sum', why: 'to sum up = خلاصه این‌که.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «می‌خواهم با یک پرسش شروع کنم.»', a: 'I’d like to begin with a question.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['What', 'really', 'matters', 'here', 'is', 'the', 'timing'], a: 'What really matters here is the timing', fa: 'چیزی که واقعاً این‌جا مهم است زمان‌بندی است.', skill: 'writing' },
    { t: 'match', pairs: [['I’d like to begin by', 'می‌خواهم با … شروع کنم'], ['Turning to', 'روی آوردن به'], ['What matters is', 'چیزی که مهم است'], ['To sum up', 'خلاصه این‌که'], ['signpost', 'راهنمایی کردن شنونده']], q: 'عبارت و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'A short presentation', text: 'Good morning. I’d like to begin by outlining three findings from our survey. First, users want speed. Turning to the numbers, 78 per cent leave a page that takes more than three seconds to load. What really matters here is trust: slow pages feel unsafe. To sum up, speed is not a technical detail — it is part of the product.', fa: 'صبح بخیر. می‌خواهم با خلاصه‌ی سه یافته از نظرسنجی‌مان شروع کنم. اول، کاربران سرعت می‌خواهند. با نگاه به اعداد، ۷۸ درصد صفحه‌ای را که بیش از سه ثانیه طول بکشد ترک می‌کنند. چیزی که واقعاً مهم است اعتماد است: صفحه‌ی کند ناامن به نظر می‌رسد. خلاصه این‌که سرعت جزئیات فنی نیست — بخشی از محصول است.', questions: [
      { q: 'What percentage leave a slow page?', opts: ['78 per cent', '87 per cent', '60 per cent'], a: 0 },
      { q: 'Why does speed matter?', opts: ['It builds trust', 'It looks modern', 'It saves money'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Before the talk', lines: [
      { who: 'Coach', en: 'How will you open?', fa: 'چطور شروع می‌کنی؟' },
      { who: 'Speaker', en: 'With a rhetorical question about waiting.', fa: 'با یک پرسش بلاغی درباره‌ی انتظار.' },
      { who: 'Coach', en: 'Good. And how do you move to the data?', fa: 'خوب است. چطور به داده‌ها می‌رسی؟' },
      { who: 'Speaker', en: '“Turning to the numbers…”.', fa: '«Turning to the numbers…».' }
    ], role: 0, skill: 'speaking' },
    { t: 'speakq', q: 'Give the opening 20 seconds of a presentation about a topic you know well.', qFa: 'بیست ثانیه‌ی اول یک ارائه درباره‌ی موضوعی که خوب می‌شناسی را بگو.', model: 'Good morning. I’d like to begin with a simple question: how much time do we lose every day waiting for pages to load? Turning to the data, the answer is almost forty minutes. What matters here is not speed itself, but the trust it creates.', modelFa: 'صبح بخیر. می‌خواهم با یک پرسش ساده شروع کنم: هر روز چقدر وقت را در انتظار بارگذاری صفحه‌ها از دست می‌دهیم؟ با نگاه به داده‌ها، پاسخ تقریباً چهل دقیقه است. چیزی که مهم است خود سرعت نیست، اعتمادی است که می‌سازد.', skill: 'speaking' },
    { t: 'write', prompt: 'اسکلت یک ارائه‌ی پنج‌خطی بنویس: شروع، دو بخش، تأکید، جمع‌بندی.', minWords: 40, keywords: ['begin', 'turning', 'sum up'], model: 'I’d like to begin by explaining why we chose this design. First, I will show the user research. Turning to the numbers, the second part compares costs. What really matters is the effect on students. To sum up, the design is simpler, cheaper and faster.', modelFa: 'می‌خواهم با توضیح این‌که چرا این طراحی را انتخاب کردیم شروع کنم. اول پژوهش کاربر را نشان می‌دهم. با نگاه به اعداد، بخش دوم هزینه‌ها را مقایسه می‌کند. چیزی که واقعاً مهم است اثر روی دانش‌آموزان است. خلاصه این‌که طراحی ساده‌تر، ارزان‌تر و سریع‌تر است.', skill: 'writing' }
  ] },

  /* ─────────────────────────── c2-07 ─────────────────────────── */
  { id: 'c2-07', unit: 'c2-u2', steps: [
    { t: 'info', html: '<p>بحث آکادمیک و نقد سازنده 🔍</p><table><tr><th>عبارت</th><th>کار</th></tr><tr><td>The author <b>fails to account for</b>…</td><td>نقد شکاف پژوهش</td></tr><tr><td>This is a <b>compelling</b> argument, <b>yet</b>…</td><td>قبول + نقد</td></tr><tr><td>The <b>evidence is mainly anecdotal</b>.</td><td>نقد روش</td></tr><tr><td>A key <b>caveat</b> is…</td><td>هشدار مهم</td></tr></table><p><span class="say" data-say="The author fails to account for the role of family support.">The author fails to account for the role of family support.</span></p><div class="tip">نقد خوب همیشه یک نکته‌ی مثبت هم دارد؛ این کار بحث را حرفه‌ای نگه می‌دارد.</div>' },
    { t: 'vocab', title: 'زبان نقد', items: [
      { w: 'critique', fa: 'نقد کردن', pr: 'kri-TEEK', prFa: 'کریتیک', ipa: 'krɪˈtiːk', emoji: '🔍' },
      { w: 'empirical', fa: 'مبتنی بر داده و مشاهده', pr: 'em-PIR-i-kəl', prFa: 'امپیریکل', ipa: 'ɪmˈpɪrɪkl', emoji: '📊' },
      { w: 'anecdotal', fa: 'بر پایه‌ی حکایت شخصی', pr: 'a-nek-DOH-təl', prFa: 'اَنِکدوتل', ipa: 'ˌænɪkˈdəʊtl', emoji: '💬' },
      { w: 'caveat', fa: 'هشدار، شرط مهم', pr: 'KA-vee-at', prFa: 'کَویات', ipa: 'ˈkæviæt', emoji: '⚠️' },
      { w: 'account for', fa: 'توضیح دادن، در نظر گرفتن', pr: 'ə-KOWNT fə', prFa: 'اِکاونت فُر', ipa: 'əˈkaʊnt fə(r)', emoji: '🧮' },
      { w: 'plausible', fa: 'قابل قبول، باورپذیر', pr: 'PLAW-zə-bl', prFa: 'پلازِبِل', ipa: 'ˈplɔːzəbl', emoji: '🤔' }
    ] },
    { t: 'listen', say: 'The author fails to account for the role of family support.', q: 'نقد اصلی چیست؟', opts: ['نقش حمایت خانواده را در نظر نگرفته', 'روش پژوهش را اشتباه نوشته', 'داده‌ها قدیمی‌اند'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'The evidence is mainly ___, based on a few personal stories.', q: 'کدام گزینه درست است؟', opts: ['anecdotal', 'empirical', 'statistical'], a: 0, why: 'anecdotal = بر پایه‌ی حکایت شخصی، نه داده.', skill: 'reading' },
    { t: 'fill', text: 'A key ___ is that the sample included only volunteers.', a: 'caveat', why: 'caveat = هشدار/شرط مهم.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «این استدلال قوی است، ولی شواهد کافی ندارد.»', a: 'This is a compelling argument, yet the evidence is insufficient.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['The', 'study', 'fails', 'to', 'account', 'for', 'age'], a: 'The study fails to account for age', fa: 'پژوهش سن را در نظر نمی‌گیرد.', skill: 'writing' },
    { t: 'match', pairs: [['critique', 'نقد کردن'], ['empirical', 'مبتنی بر داده'], ['anecdotal', 'حکایت شخصی'], ['caveat', 'هشدار مهم'], ['account for', 'در نظر گرفتن']], q: 'واژه و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'A review of a study', text: 'The article offers a compelling argument: homework should be shorter. Its empirical base, however, is thin. Most evidence is anecdotal, drawn from parents’ posts online. The author also fails to account for differences between primary and secondary school. A key caveat is that the sample was small. Nevertheless, the central claim is plausible and deserves a proper trial.', fa: 'مقاله استدلال متقاعدکننده‌ای دارد: تکلیف باید کوتاه‌تر باشد. با این حال پایه‌ی داده‌ای‌اش نازک است. بیشتر شواهد حکایت شخصی است، از نوشته‌های والدین در شبکه‌ها. نویسنده تفاوت دبستان و دبیرستان را هم در نظر نمی‌گیرد. هشدار مهم این است که نمونه کوچک بود. با این حال ادعای اصلی باورپذیر است و آزمایش درست را می‌ارزد.', questions: [
      { q: 'What is the main weakness?', opts: ['Anecdotal evidence', 'Too much data', 'A large sample'], a: 0 },
      { q: 'What does the reviewer conclude?', opts: ['The claim deserves a trial', 'The claim is false', 'The article is perfect'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Seminar discussion', lines: [
      { who: 'Chair', en: 'What is your main critique?', fa: 'نقد اصلی شما چیست؟' },
      { who: 'Student', en: 'The author fails to account for class size.', fa: 'نویسنده اندازه‌ی کلاس را در نظر نمی‌گیرد.' },
      { who: 'Chair', en: 'Fair. Is there anything compelling?', fa: 'منصفانه است. نکته‌ی قوی‌ای هم دارد؟' },
      { who: 'Student', en: 'Yes — the data on reading time is empirical and strong.', fa: 'بله — داده‌ی زمان مطالعه مبتنی بر داده و قوی است.' }
    ], role: 0, skill: 'speaking' },
    { t: 'speakq', q: 'Critique a common belief in your field: one strength, one weakness, one caveat.', qFa: 'یک باور رایج در رشته‌ات را نقد کن: یک قوت، یک ضعف، یک هشدار.', model: 'The claim that more homework improves results is plausible. Its strength is that many parents report it. However, much of the evidence is anecdotal, and the author fails to account for school quality. A key caveat is that motivation matters more than hours.', modelFa: 'این ادعا که تکلیف بیشتر نتایج را بهتر می‌کند باورپذیر است. قوتش این است که والدین زیادی آن را گزارش می‌کنند. ولی بیشتر شواهد حکایت شخصی است و نویسنده کیفیت مدرسه را در نظر نمی‌گیرد. هشدار مهم این است که انگیزه از ساعت مهم‌تر است.', skill: 'speaking' },
    { t: 'write', prompt: 'یک پاراگراف نقد بنویس: یک قوت، یک ضعف روشی، یک caveat.', minWords: 35, keywords: ['compelling', 'however', 'caveat'], model: 'The article makes a compelling case for shorter meetings. Its empirical data comes from 120 companies, which is a real strength. However, the author fails to account for team size. A key caveat is that the study measured satisfaction, not productivity.', modelFa: 'مقاله استدلال متقاعدکننده‌ای برای جلسه‌های کوتاه‌تر دارد. داده‌ی میدانی‌اش از ۱۲۰ شرکت آمده که قوت واقعی است. ولی نویسنده اندازه‌ی تیم را در نظر نمی‌گیرد. هشدار مهم این است که پژوهش رضایت را سنجیده، نه بهره‌وری را.', skill: 'writing' }
  ] },

  /* ─────────────────────────── c2-08 ─────────────────────────── */
  { id: 'c2-08', unit: 'c2-u2', steps: [
    { t: 'info', html: '<p>سبک، لحن و ویرایش نهایی ✂️</p><table><tr><th>پرگو</th><th>ویرایش‌شده</th></tr><tr><td>due to the fact that</td><td><b>because</b></td></tr><tr><td>in the event that</td><td><b>if</b></td></tr><tr><td>a large number of</td><td><b>many</b></td></tr><tr><td>It is my opinion that</td><td><b>I think</b></td></tr></table><p><span class="say" data-say="Concise writing respects the reader’s time.">Concise writing respects the reader’s time.</span></p><div class="tip">یک بار متن را فقط برای حذف بخوان: هر کلمه‌ای که معنی اضافه نمی‌کند، برود.</div>' },
    { t: 'vocab', title: 'واژه‌های ویرایش', items: [
      { w: 'concise', fa: 'کوتاه و گویا', pr: 'kən-SAIS', prFa: 'کِنسایس', ipa: 'kənˈsaɪs', emoji: '✂️' },
      { w: 'redundancy', fa: 'افزون‌گویی', pr: 'ri-DUN-dən-see', prFa: 'ریداندِنسی', ipa: 'rɪˈdʌndənsi', emoji: '🔁' },
      { w: 'register', fa: 'لحن و سطح رسمی زبان', pr: 'REJ-i-stə', prFa: 'رِجیستِر', ipa: 'ˈredʒɪstə(r)', emoji: '🎚️' },
      { w: 'precision', fa: 'دقت', pr: 'pri-SI-zhən', prFa: 'پریسیژن', ipa: 'prɪˈsɪʒn', emoji: '🎯' },
      { w: 'tone', fa: 'لحن', pr: 'tohn', prFa: 'تون', ipa: 'təʊn', emoji: '🎵' },
      { w: 'proofread', fa: 'ویرایش و غلط‌گیری خواندن', pr: 'PROOF-reed', prFa: 'پروفریید', ipa: 'ˈpruːfriːd', emoji: '📝' }
    ] },
    { t: 'listen', say: 'Concise writing respects the reader’s time.', q: 'نوشتار کوتاه و گویا چه می‌کند؟', opts: ['به وقت خواننده احترام می‌گذارد', 'متن را طولانی می‌کند', 'خواندن را سخت می‌کند'], a: 0, skill: 'listening' },
    { t: 'choice', show: '“Due to the fact that it rained” → “___ it rained”.', q: 'کدام گزینه بهتر است؟', opts: ['Because', 'In view of the fact that', 'Owing to the fact that'], a: 0, why: 'because کوتاه و روشن است.', skill: 'reading' },
    { t: 'fill', text: 'Please ___ the report before you send it.', a: 'proofread', why: 'proofread = غلط‌گیری و ویرایش خواندن.', skill: 'writing' },
    { t: 'type', q: 'کوتاه کن: «We made a decision to postpone the meeting.»', a: 'We decided to postpone the meeting.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['Keep', 'the', 'tone', 'consistent', 'throughout'], a: 'Keep the tone consistent throughout', fa: 'لحن را در سراسر متن یکدست نگه دار.', skill: 'writing' },
    { t: 'match', pairs: [['concise', 'کوتاه و گویا'], ['redundancy', 'افزون‌گویی'], ['register', 'لحن رسمی/غیررسمی'], ['precision', 'دقت'], ['proofread', 'غلط‌گیری کردن']], q: 'واژه و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'Editing a paragraph', text: 'Original: “Due to the fact that the team was in a position to complete the work at an earlier time, we made the decision to deliver the report on Monday.” Edited: “The team finished early, so we will deliver the report on Monday.” The second version keeps every fact, removes redundancy and respects the reader. A consistent register matters too: mixing “we’d love to” with “pursuant to” confuses the tone.', fa: 'اصلی: «از آنجا که تیم در موقعیتی بود که کار را در زمان زودتری کامل کند، تصمیم گرفتیم گزارش را دوشنبه تحویل دهیم.» ویرایش‌شده: «تیم زود تمام کرد، پس گزارش را دوشنبه تحویل می‌دهیم.» نسخه‌ی دوم همه‌ی واقعیت‌ها را نگه می‌دارد، افزون‌گویی را حذف می‌کند و به خواننده احترام می‌گذارد. یکدستی لحن هم مهم است: قاطی کردن «we’d love to» با «pursuant to» لحن را خراب می‌کند.', questions: [
      { q: 'What does the edited version remove?', opts: ['Redundancy', 'Facts', 'The deadline'], a: 0 },
      { q: 'Why does a consistent register matter?', opts: ['Mixed tones confuse the reader', 'It makes texts longer', 'It adds facts'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Final edit', lines: [
      { who: 'Editor', en: 'This sentence repeats the same idea twice.', fa: 'این جمله یک ایده را دو بار تکرار می‌کند.' },
      { who: 'Writer', en: 'Which part should I cut?', fa: 'کدام بخش را حذف کنم؟' },
      { who: 'Editor', en: 'Keep the shorter one and check the tone.', fa: 'کوتاه‌تر را نگه دار و لحن را بررسی کن.' },
      { who: 'Writer', en: 'Done. Now it sounds like one voice.', fa: 'انجام شد. الان مثل یک صدا به گوش می‌رسد.' }
    ], role: 0, skill: 'speaking' },
    { t: 'speakq', q: 'Say a wordy sentence and then its concise version.', qFa: 'یک جمله‌ی پرگو بگو و بعد نسخه‌ی کوتاهش را.', model: 'Wordy: “In the event that you require additional information, please do not hesitate to contact me.” Concise: “If you need more information, please contact me.” Both are polite, but the second is clearer.', modelFa: 'پرگو: «در صورتی که به اطلاعات بیشتری نیاز داشتید، در تماس تردید نکنید.» کوتاه: «اگر اطلاعات بیشتری لازم دارید، تماس بگیرید.» هر دو مؤدب‌اند، ولی دومی روشن‌تر است.', skill: 'speaking' },
    { t: 'write', prompt: 'یک پاراگراف پرگو را در سه جمله‌ی کوتاه و روشن بازنویسی کن.', minWords: 30, keywords: ['because', 'so'], model: 'The old system was slow and hard to use. Because of this, many customers left. We rebuilt the app, so loading is now three times faster.', modelFa: 'سیستم قدیمی کند و سخت بود. به همین دلیل خیلی از مشتری‌ها رفتند. اپ را بازسازی کردیم، پس بارگذاری الان سه برابر سریع‌تر است.', skill: 'writing' }
  ] }

  ]);
})();

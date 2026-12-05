/* LingoLab — curriculum skeleton: stages, units and lesson ids/titles in path order.
   Lesson content lives in the other data files and refers to these unit ids. */
(function () {
  'use strict';
  const D = window.LL.Data;

  D.stage({
    id: 'al', title: 'الفبا و کیبورد', en: 'Alphabet & Keyboard', icon: 'letter',
    desc: 'اسم و صدای ۲۶ حرف، اعداد و علائم، املا کردن و تایپ با ده انگشت.',
    units: [
      { id: 'al-u1', title: 'آشنایی با حروف', lessons: ['al-01', 'al-02', 'al-03'] },
      { id: 'al-u2', title: 'صداها، اعداد و املا', lessons: ['al-04', 'al-05', 'al-06'] },
      { id: 'al-u3', title: 'تایپ کردن با ده انگشت', lessons: ['al-07', 'al-08', 'al-09', 'al-10'] }
    ]
  });

  D.stage({
    id: 'ph', title: 'فونیکس و تلفظ', en: 'Phonics & Pronunciation', icon: 'wave',
    desc: '۴۴ صدای انگلیسی، قواعد خواندن کلمه‌ها، هجا، فشار و تلفظ طبیعی.',
    units: [
      { id: 'ph-u1', title: 'صداهای کوتاه و ترکیب', lessons: ['ph-01', 'ph-02', 'ph-03', 'ph-04'] },
      { id: 'ph-u2', title: 'صداهای بی‌صدادار', lessons: ['ph-05', 'ph-06', 'ph-07', 'ph-08', 'ph-09'] },
      { id: 'ph-u3', title: 'صداهای بلند و مرکب', lessons: ['ph-10', 'ph-11', 'ph-12', 'ph-13', 'ph-14'] },
      { id: 'ph-u4', title: 'قواعد و مهارت شنیداری', lessons: ['ph-15', 'ph-16', 'ph-17', 'ph-18', 'ph-19', 'ph-20', 'ph-21'] }
    ]
  });

  D.stage({
    id: 'a1', title: 'A1 — مبتدی', en: 'Beginner', icon: 'seed',
    desc: 'اولین جمله‌ها: ضمایر، am/is/are، معرفی خود، اعداد و ساعت، جملات ساده.',
    topics: ['ضمایر I, you, he, she', 'فعل‌های am / is / are', 'معرفی خود و دیگران', 'اعداد، ساعت، روزها و کلمه‌های ساده', 'جملات ساده‌ی مثبت، منفی و سؤالی'],
    units: [
      { id: 'a1-u1', title: 'سلام و معرفی', lessons: ['a1-01', 'a1-02', 'a1-03', 'a1-04'] },
      { id: 'a1-u2', title: 'دنیای اطراف', lessons: ['a1-05', 'a1-06', 'a1-07', 'a1-08', 'a1-09', 'a1-10', 'a1-11'] },
      { id: 'a1-u3', title: 'زمان و زندگی روزمره', lessons: ['a1-12', 'a1-13', 'a1-14', 'a1-15', 'a1-16', 'a1-17'] }
    ]
  });

  D.stage({
    id: 'a2', title: 'A2 — مقدماتی', en: 'Elementary', icon: 'leaf',
    desc: 'حال ساده و استمراری، گذشته‌ی ساده، کار و خانه و خرید، مکالمه‌ی روزمره.',
    topics: ['حال ساده (Present Simple)', 'حال استمراری (Present Continuous)', 'گذشته‌ی ساده (Past Simple)', 'کار، خانه، خرید و غذا', 'مکالمه و توصیف اتفاقات روزمره'],
    units: [
      { id: 'a2-u1', title: 'روزمند', lessons: ['a2-01', 'a2-02', 'a2-03', 'a2-04'] },
      { id: 'a2-u2', title: 'کار و افراد', lessons: ['a2-05', 'a2-06', 'a2-07', 'a2-08', 'a2-09'] },
      { id: 'a2-u3', title: 'خانه و شهر', lessons: ['a2-10', 'a2-11', 'a2-12', 'a2-13'] },
      { id: 'a2-u4', title: 'خرید و غذا', lessons: ['a2-14', 'a2-15', 'a2-16', 'a2-17', 'a2-18'] },
      { id: 'a2-u5', title: 'الان چه کار می‌کنی؟', lessons: ['a2-19', 'a2-20', 'a2-21', 'a2-22'] },
      { id: 'a2-u6', title: 'گذشته‌ی نزدیک', lessons: ['a2-23', 'a2-24', 'a2-25', 'a2-26'] },
      { id: 'a2-u7', title: 'جمع‌بندی A1', lessons: ['a2-27', 'a2-28', 'a2-29', 'a2-30'] }
    ]
  });

  D.stage({
    id: 'b1', title: 'B1 — متوسط', en: 'Intermediate', icon: 'tree',
    desc: 'گذشته‌های بی‌قاعده، آینده (will / going to)، حال کامل، مقایسه، مُدال‌ها و افعال عبارتی.',
    topics: ['گذشته‌های بی‌قاعده و قصه‌گویی', 'آینده: will و going to', 'حال کامل (Present Perfect)', 'مقایسه و مقدار', 'should / must / have to / could', 'افعال عبارتی و ساختارهای نو'],
    units: [
      { id: 'b1-u1', title: 'گذشته و روایت', lessons: ['b1-01', 'b1-02', 'b1-03', 'b1-04', 'b1-05'] },
      { id: 'b1-u2', title: 'آینده و سفر', lessons: ['b1-06', 'b1-07', 'b1-08', 'b1-09'] },
      { id: 'b1-u3', title: 'تجربه', lessons: ['b1-10', 'b1-11', 'b1-12', 'b1-13'] },
      { id: 'b1-u4', title: 'مقایسه و مقدار', lessons: ['b1-14', 'b1-15', 'b1-16', 'b1-17'] },
      { id: 'b1-u5', title: 'نصیحت و اجبار', lessons: ['b1-18', 'b1-19', 'b1-20', 'b1-21'] },
      { id: 'b1-u6', title: 'ساختارهای نو', lessons: ['b1-22', 'b1-23', 'b1-24'] }
    ]
  });

  D.stage({
    id: 'b2', title: 'B2 — متوسط رو به بالا', en: 'Upper Intermediate', icon: 'mountain',
    desc: 'گذشته و آینده‌ی کامل، شرطی‌ها، مجهول، گزارش گفتار، مُدال‌های پیشرفته و نوشتن.',
    topics: ['گذشته‌ی کامل و زمان‌های روایتی', 'آینده‌ی استمراری و کامل', 'شرطی ۰ تا ۳ و wish', 'مجهول (Passive)', 'گزارش گفتار (Reported Speech)', 'should have / must have'],
    units: [
      { id: 'b2-u1', title: 'تجربه و زمان', lessons: ['b2-01', 'b2-02', 'b2-03'] },
      { id: 'b2-u2', title: 'گذشته و روایت', lessons: ['b2-04', 'b2-05', 'b2-06'] },
      { id: 'b2-u3', title: 'آینده‌های دقیق', lessons: ['b2-07', 'b2-08', 'b2-09'] },
      { id: 'b2-u4', title: 'شرطی‌ها و آرزو', lessons: ['b2-10', 'b2-11', 'b2-12', 'b2-13', 'b2-14'] },
      { id: 'b2-u5', title: 'مجهول و گزارش گفتار', lessons: ['b2-15', 'b2-16', 'b2-17', 'b2-18', 'b2-19', 'b2-20', 'b2-21'] },
      { id: 'b2-u6', title: 'مُدال‌های پیشرفته', lessons: ['b2-22', 'b2-23', 'b2-24'] }
    ]
  });

  D.stage({
    id: 'c1', title: 'C1 — پیشرفته', en: 'Advanced', icon: 'target',
    desc: 'متون تخصصی، مکالمه‌ی روان، اصطلاحات و نوشتار آکادمیک و حرفه‌ای.',
    topics: ['درک متون تخصصی و آکادمیک', 'مکالمه‌ی روان و طبیعی', 'اصطلاحات و ترکیب‌های رایج', 'نوشتار آکادمیک و حرفه‌ای'],
    units: [
      { id: 'c1-u1', title: 'متون تخصصی', lessons: ['c1-01', 'c1-02', 'c1-03', 'c1-04'] },
      { id: 'c1-u2', title: 'مکالمه و اصطلاحات', lessons: ['c1-05', 'c1-06', 'c1-07', 'c1-08'] },
      { id: 'c1-u3', title: 'نوشتار آکادمیک', lessons: ['c1-09', 'c1-10', 'c1-11', 'c1-12'] }
    ]
  });

  D.stage({
    id: 'c2', title: 'C2 — تسلط', en: 'Proficiency', icon: 'trophy',
    desc: 'ظرافت‌های معنا، کنایه و لحن، ساختارهای تأکیدی و استفاده‌ی حرفه‌ای از زبان.',
    topics: ['درک موضوعات پیچیده', 'بیان دقیق و طبیعی', 'طعنه، کنایه و لحن', 'مذاکره، ارائه و نوشتار حرفه‌ای'],
    units: [
      { id: 'c2-u1', title: 'دقت و ظرافت', lessons: ['c2-01', 'c2-02', 'c2-03', 'c2-04'] },
      { id: 'c2-u2', title: 'استفاده‌ی حرفه‌ای', lessons: ['c2-05', 'c2-06', 'c2-07', 'c2-08'] }
    ]
  });

  D.stage({
    id: 'xl', title: 'پل به سوی آیلتس', en: 'IELTS Bridge', icon: 'cap',
    desc: 'آشنایی با آزمون و تکنیک‌های خواندن، شنیدن، گفتن و نوشتن.',
    units: [
      { id: 'xl-u1', title: 'آشنایی و خواندن', lessons: ['xl-01', 'xl-02', 'xl-03'] },
      { id: 'xl-u2', title: 'شنیدن و گفتن', lessons: ['xl-04', 'xl-05'] },
      { id: 'xl-u3', title: 'نوشتن', lessons: ['xl-06'] }
    ]
  });

  /* Lesson titles (English subtitle) for the path view — keyed by id. */
  D.titles = {
    'al-01': ['حروف A تا H', 'Letters A–H'], 'al-02': ['حروف I تا P', 'Letters I–P'], 'al-03': ['حروف Q تا Z', 'Letters Q–Z'],
    'al-04': ['صدادارها و بی‌صدادارها', 'Vowels & Consonants'], 'al-05': ['اعداد و علائم', 'Numbers & Signs'], 'al-06': ['املا کردن اسم', 'Spelling Your Name'],
    'al-07': ['ردیف پایه: asdf jkl;', 'Home Row'], 'al-08': ['ردیف بالا: qwerty', 'Top Row'], 'al-09': ['ردیف پایین: zxcvbnm', 'Bottom Row'], 'al-10': ['تایپ کلمه و جمله', 'Typing Words & Sentences'],
    'ph-01': ['صداهای کوتاه: a e i o u', 'Short Vowels'], 'ph-02': ['ترکیب صداها', 'Blending'], 'ph-03': ['خانواده‌های کلمه', 'Word Families'], 'ph-04': ['صدای خنثی (ə)', 'The Schwa'],
    'ph-05': ['بی‌صدادارها ۱', 'Consonants 1'], 'ph-06': ['بی‌صدادارها ۲', 'Consonants 2'], 'ph-07': ['صداهای دوتایی ۱: ch sh th ng', 'Digraphs 1'], 'ph-08': ['صداهای دوتایی ۲: ph wh ck qu', 'Digraphs 2'], 'ph-09': ['بلندها', 'Consonant Blends'],
    'ph-10': ['e جادویی', 'Magic E'], 'ph-11': ['جفت‌صدادارها ۱: ee ea ai ay', 'Vowel Teams 1'], 'ph-12': ['جفت‌صدادارها ۲: oa ow oo ue', 'Vowel Teams 2'], 'ph-13': ['صداهای r: ar er ir or ur', 'R-controlled Vowels'], 'ph-14': ['صداهای مرکب: oi oy ou ow', 'Diphthongs'],
    'ph-15': ['حروف بی‌صدا', 'Silent Letters'], 'ph-16': ['هجاها', 'Syllables'], 'ph-17': ['فشار کلمه', 'Word Stress'], 'ph-18': ['تلفظ -s و -ed', 'The -s and -ed Endings'], 'ph-19': ['اتصال کلمه‌ها و کوتاه‌شده‌ها', 'Connected Speech'], 'ph-20': ['جفت‌های شبیه', 'Minimal Pairs'], 'ph-21': ['آشنایی با IPA و دیکشنری', 'IPA & Dictionaries'],
    'a1-01': ['سلام و خداحافظی', 'Hello & Goodbye'], 'a1-02': ['اسم و معرفی', 'Names & Introductions'], 'a1-03': ['کشور و ملیت', 'Countries & Nationalities'], 'a1-04': ['اعداد و سن', 'Numbers & Age'],
    'a1-05': ['این و آن', 'This & That'], 'a1-06': ['a/an و جمع', 'A/An & Plurals'], 'a1-07': ['رنگ‌ها و صفت‌ها', 'Colours & Adjectives'], 'a1-08': ['خانواده و ملکیت', 'Family & Possessives'], 'a1-09': ['have و has', 'Have & Has'], 'a1-10': ['مکان‌ها و حروف اضافه', 'Places & Prepositions'], 'a1-11': ['There is و There are', 'There is & There are'],
    'a1-12': ['روزها، ماه‌ها و فصل‌ها', 'Days, Months & Seasons'], 'a1-13': ['ساعت', 'Telling the Time'], 'a1-14': ['غذا و نوشیدنی', 'Food & Drinks'], 'a1-15': ['Can: توانایی', 'Can for Ability'], 'a1-16': ['سؤال با be', 'Questions with Be'], 'a1-17': ['مکالمه‌ی کوتاه', 'Small Talk Review'],
    'a2-01': ['حال ساده ۱: I, you, we, they', 'Present Simple 1'], 'a2-02': ['حال ساده ۲: he, she, it', 'Present Simple 2'], 'a2-03': ['حال ساده ۳: منفی و سؤال', 'Present Simple 3'], 'a2-04': ['قیدهای تکرار و ساعت', 'Adverbs of Frequency'],
    'a2-05': ['شغل‌ها', 'Jobs'], 'a2-06': ['ضمایر: I, me, my', 'Pronouns'], 'a2-07': ['توصیف افراد', 'Describing People'], 'a2-08': ['have got و has got', 'Have Got'], 'a2-09': ['can و درخواست مؤدبانه', 'Can & Polite Requests'],
    'a2-10': ['خانه و there is/are', 'Home & There Is/Are'], 'a2-11': ['وسایل خانه', 'Household Objects'], 'a2-12': ['شهر و آدرس پرسیدن', 'Town & Directions'], 'a2-13': ['حمل‌ونقل', 'Transport'],
    'a2-14': ['some و any', 'Some & Any'], 'a2-15': ['much, many, a lot of', 'Quantifiers'], 'a2-16': ['خرید و قیمت', 'Shopping & Prices'], 'a2-17': ['رستوران', 'At the Restaurant'], 'a2-18': ['like, love, hate', 'Likes & Dislikes'],
    'a2-19': ['حال استمراری ۱', 'Present Continuous 1'], 'a2-20': ['حال استمراری ۲: منفی و سؤال', 'Present Continuous 2'], 'a2-21': ['حال ساده یا استمراری؟', 'Simple vs Continuous'], 'a2-22': ['آب‌وهوا و لباس', 'Weather & Clothes'],
    'a2-23': ['was و were', 'Was & Were'], 'a2-24': ['گذشته‌ی ساده ۱: باقاعده', 'Past Simple 1'], 'a2-25': ['گذشته‌ی ساده ۲: منفی و سؤال', 'Past Simple 2'], 'a2-26': ['آخر هفته‌ام', 'My Weekend'],
    'a2-27': ['جملات امر', 'Imperatives'], 'a2-28': ['حروف اضافه‌ی زمان: in, on, at', 'Prepositions of Time'], 'a2-29': ['مقایسه‌ی ساده', 'Basic Comparatives'], 'a2-30': ['مکالمه‌ی جامع A1: سفر و هتل', 'Review: Travel & Hotel'],
    'b1-01': ['گذشته‌های بی‌قاعده ۱', 'Irregular Past 1'], 'b1-02': ['گذشته‌های بی‌قاعده ۲', 'Irregular Past 2'], 'b1-03': ['گذشته‌ی استمراری', 'Past Continuous'], 'b1-04': ['گذشته‌ی ساده یا استمراری؟', 'Past Simple vs Continuous'], 'b1-05': ['زندگی‌نامه و قصه‌گویی', 'Biography & Story'],
    'b1-06': ['going to', 'Going To'], 'b1-07': ['will', 'Will'], 'b1-08': ['حال استمراری برای آینده', 'Present Continuous for Future'], 'b1-09': ['سفر و تعطیلات', 'Travel & Holidays'],
    'b1-10': ['حال کامل ۱: ever و never', 'Present Perfect 1'], 'b1-11': ['حال کامل ۲: just, already, yet', 'Present Perfect 2'], 'b1-12': ['حال کامل ۳: for و since', 'Present Perfect 3'], 'b1-13': ['been یا gone و مقایسه با گذشته', 'Been/Gone & Perfect vs Past'],
    'b1-14': ['تفضیلی', 'Comparatives'], 'b1-15': ['عالی', 'Superlatives'], 'b1-16': ['as ... as', 'As ... As'], 'b1-17': ['too, enough و very', 'Too & Enough'],
    'b1-18': ['should', 'Should'], 'b1-19': ['must', 'Must'], 'b1-20': ['have to', 'Have To'], 'b1-21': ['could', 'Could'],
    'b1-22': ['gerund و infinitive ۱', 'Gerund & Infinitive 1'], 'b1-23': ['افعال عبارتی ۱', 'Phrasal Verbs 1'], 'b1-24': ['افعال عبارتی ۲', 'Phrasal Verbs 2'], 'b1-25': ['قیدهای حالت', 'Adverbs of Manner'], 'b1-26': ['حرف تعریف a, an, the', 'Articles'],
    'b1-27': ['شرطی نوع ۰', 'Zero Conditional'], 'b1-28': ['شرطی نوع ۱', 'First Conditional'], 'b1-29': ['because, so, but, although', 'Linkers'], 'b1-30': ['حروف اضافه‌ی متحرک', 'Dependent Prepositions'],
    'b1-31': ['احساسات و نظرات', 'Feelings & Opinions'], 'b1-32': ['تکنولوژی و اینترنت', 'Technology'], 'b1-33': ['بدن و سلامت', 'Body & Health'], 'b1-34': ['جمله‌های موصولی با who و which', 'Relative Clauses'], 'b1-35': ['مصاحبه‌ی کاری', 'Job Interview'], 'b1-36': ['مکالمه‌ی جامع A2: فرودگاه و تلفن', 'Review: Airport & Phone'],
    'b2-01': ['حال کامل: تجربه‌ها', 'Present Perfect: Experiences'], 'b2-02': ['for و since با حال کامل', 'For & Since'], 'b2-03': ['just, already و yet', 'Just, Already & Yet'], 'b2-04': ['گذشته‌ی کامل', 'Past Perfect'], 'b2-05': ['زمان‌های روایتی', 'Narrative Tenses'], 'b2-06': ['used to و be used to', 'Used To & Be Used To'],
    'b2-07': ['آینده‌ی استمراری', 'Future Continuous'], 'b2-08': ['آینده‌ی کامل', 'Future Perfect'], 'b2-09': ['حال ساده برای آینده و مرور آینده', 'Future Review'],
    'b2-10': ['مرور شرطی ۰ و ۱', 'Conditionals 0 & 1 Review'], 'b2-11': ['شرطی نوع ۲', 'Second Conditional'], 'b2-12': ['شرطی نوع ۳', 'Third Conditional'], 'b2-13': ['I wish و If only', 'Wishes'], 'b2-14': ['unless, as long as و in case', 'Other Conditionals'],
    'b2-15': ['مجهول حال', 'Present Passive'], 'b2-16': ['مجهول گذشته و آینده', 'Past & Future Passive'], 'b2-17': ['مجهول با مُدال‌ها', 'Passive with Modals'], 'b2-18': ['گزارش گفتار ۱: جمله‌های خبری', 'Reported Statements'], 'b2-19': ['گزارش گفتار ۲: سؤال‌ها', 'Reported Questions'], 'b2-20': ['گزارش گفتار ۳: درخواست و دستور', 'Reported Commands'], 'b2-21': ['say, tell, ask, talk و speak', 'Say vs Tell'],
    'b2-22': ['حدس با must, can\'t, might و may', 'Modals of Deduction'], 'b2-23': ['should have', 'Should Have'], 'b2-24': ['had to, need و needn\'t', 'Had To & Need'], 'b2-25': ['be able to و be allowed to', 'Be Able To'], 'b2-26': ['مُدال‌های کامل: must have و can\'t have', 'Modal Perfects'],
    'b2-27': ['gerund و infinitive ۱', 'Gerund & Infinitive 1'], 'b2-28': ['gerund و infinitive ۲: remember, forget, try, stop', 'Gerund vs Infinitive'], 'b2-29': ['افعال حس‌گر', 'Verbs of Perception'], 'b2-30': ['have/get something done و make/let', 'Causatives'], 'b2-31': ['ساختارهای با it', 'It-structures'], 'b2-32': ['افعال عبارتی پیشرفته', 'Advanced Phrasal Verbs'],
    'b2-33': ['جملات موصولی تعریفی و غیرتعریفی', 'Relative Clauses'], 'b2-34': ['جمله‌های تگ', 'Question Tags'], 'b2-35': ['سؤال غیرمستقیم', 'Indirect Questions'], 'b2-36': ['جمله‌های تأکزی', 'Cleft Sentences'], 'b2-37': ['واژه‌های ربط: however, although, despite', 'Linking Words'], 'b2-38': ['so, such, too و enough', 'So, Such, Too & Enough'], 'b2-39': ['ساختارهای مقایسه‌ای پیشرفته', 'Advanced Comparatives'],
    'b2-40': ['ساختن کلمه: پیشوند و پسوند', 'Word Building'], 'b2-41': ['رسمی در برابر غیررسمی', 'Formal vs Informal'], 'b2-42': ['راهبردهای مکالمه', 'Conversation Strategies'],
    'c1-01': ['خواندن مقاله‌ی علمی', 'Reading Academic Articles'], 'c1-02': ['استنتاج و زبان محتاط', 'Inference & Hedging'], 'c1-03': ['خلاصه و بازنویسی', 'Summary & Paraphrase'], 'c1-04': ['واژگان آکادمیک', 'Academic Vocabulary'],
    'c1-05': ['اصطلاحات ۱', 'Idioms 1'], 'c1-06': ['اصطلاحات ۲ و ترکیب‌ها', 'Idioms 2 & Collocations'], 'c1-07': ['مکالمه‌ی طبیعی', 'Natural Conversation'], 'c1-08': ['نظر و مخالفت مؤدبانه', 'Opinion & Disagreement'],
    'c1-09': ['پاراگراف آکادمیک', 'Academic Paragraph'], 'c1-10': ['انسجام و ارجاع', 'Cohesion & Reference'], 'c1-11': ['ایمیل رسمی', 'Formal Email'], 'c1-12': ['مقاله‌ی استدلالی', 'Argumentative Essay'],
    'c2-01': ['ظرافت معنا', 'Connotation & Nuance'], 'c2-02': ['کنایه، طعنه و کم‌گویی', 'Irony & Understatement'], 'c2-03': ['وارونه‌سازی و تأکید', 'Inversion & Emphasis'], 'c2-04': ['اسم‌سازی و مجهول رسمی', 'Nominalisation & Impersonal Passive'],
    'c2-05': ['مذاکره و متقاعدسازی', 'Negotiation'], 'c2-06': ['ارائه‌ی حرفه‌ای', 'Presentations'], 'c2-07': ['بحث آکادمیک', 'Academic Debate'], 'c2-08': ['سبک و ویرایش', 'Style & Editing'],
    'xl-01': ['آشنایی با آزمون آیلتس', 'Meet the IELTS'], 'xl-02': ['خواندن: skimming و scanning', 'Skimming & Scanning'], 'xl-03': ['خواندن: True/False/Not Given', 'TFNG & Completion'], 'xl-04': ['شنیدن: نکته‌برداری و تکمیل', 'Listening: Note-taking'], 'xl-05': ['گفتن: Part 1', 'Speaking Part 1'], 'xl-06': ['نوشتن: Task 2', 'Writing Task 2'], 'xl-07': ['نوشتن Task 1: توصیف نمودار', 'Writing Task 1'], 'xl-08': ['نوشتن Task 2: مقاله‌ی نظر', 'Writing Task 2']
  };
})();

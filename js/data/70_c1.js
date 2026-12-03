/* LingoLab — C1: academic reading, fluent conversation, idioms & academic writing (c1-01 … c1-12) */
(function () {
  'use strict';
  const D = window.LL.Data;
  D.addLessons([

  /* ─────────────────────────── c1-01 ─────────────────────────── */
  { id: 'c1-01', unit: 'c1-u1', steps: [
    { t: 'info', html: '<p>خواندن مقاله‌ی علمی 📄</p><p>هر مقاله‌ی پژوهشی معمولاً همین بخش‌ها را دارد:</p><table><tr><th>بخش</th><th>کارش</th></tr><tr><td>Abstract</td><td>خلاصه‌ی کل مقاله در ۱۵۰ کلمه</td></tr><tr><td>Introduction</td><td>مسئله و هدف پژوهش</td></tr><tr><td>Method</td><td>چطور تحقیق انجام شده</td></tr><tr><td>Results</td><td>یافته‌ها (اعداد و جدول‌ها)</td></tr><tr><td>Discussion</td><td>تفسیر و محدودیت‌ها</td></tr></table><p><span class="say" data-say="The findings suggest that regular exercise improves memory.">The findings suggest that regular exercise improves memory.</span></p><div class="tip">در خواندن آکادمیک اول abstract و بعد results را بخوان؛ introduction را آخر.</div>' },
    { t: 'vocab', title: 'واژه‌های مقاله', items: [
      { w: 'abstract', fa: 'چکیده', pr: 'AB-strakt', prFa: 'ابسترکت', ipa: 'ˈæbstrækt', emoji: '📄' },
      { w: 'findings', fa: 'یافته‌ها', pr: 'FAIN-dingz', prFa: 'فایندینگز', ipa: 'ˈfaɪndɪŋz', emoji: '📊' },
      { w: 'methodology', fa: 'روش‌شناسی', pr: 'me-thə-DO-lə-jee', prFa: 'مثدولوژی', ipa: 'ˌmeθəˈdɒlədʒi', emoji: '🧪' },
      { w: 'evidence', fa: 'شواهد', pr: 'EV-i-dəns', prFa: 'اویدنس', ipa: 'ˈevɪdəns', emoji: '🔍' },
      { w: 'significant', fa: 'معنادار، قابل‌توجه', pr: 'sig-NI-fə-kənt', prFa: 'سیگنیفیکنت', ipa: 'sɪɡˈnɪfɪkənt', emoji: '📈' },
      { w: 'conclude', fa: 'نتیجه گرفتن', pr: 'kən-KLOOD', prFa: 'کِنکلود', ipa: 'kənˈkluːd', emoji: '✅' }
    ] },
    { t: 'listen', say: 'The findings suggest that regular exercise improves memory.', q: 'یافته‌ها چه چیزی را نشان می‌دهند؟', opts: ['ورزش منظم حافظه را بهتر می‌کند', 'ورزش باعث بی‌خوابی می‌شود', 'حافظه به سن بستگی ندارد'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'The study ___ that sleep affects learning.', q: 'کدام شکل درست است؟', opts: ['suggests', 'suggest', 'is suggest'], a: 0, why: 'فاعل مفرد (the study) → suggests.', skill: 'reading' },
    { t: 'fill', text: 'The ___ of the study were published last month.', a: 'findings', why: 'جمعِ finding = یافته‌ها.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «شواهد از این ایده حمایت می‌کند.»', a: 'The evidence supports this idea.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['The', 'results', 'support', 'our', 'main', 'hypothesis'], a: 'The results support our main hypothesis', fa: 'نتایج فرضیه‌ی اصلی ما را تأیید می‌کند.', skill: 'writing' },
    { t: 'match', pairs: [['abstract', 'چکیده‌ی مقاله'], ['findings', 'یافته‌های پژوهش'], ['methodology', 'روش تحقیق'], ['evidence', 'شواهد و مدارک'], ['conclude', 'نتیجه‌گیری کردن']], q: 'واژه و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'Sleep and Learning', text: 'A recent study examined the link between sleep and learning in university students. The researchers collected data from 240 volunteers over one semester. Their findings suggest that students who slept at least seven hours performed significantly better in memory tests. The authors conclude that sleep should be treated as part of the learning process, not as lost time.', fa: 'پژوهشی تازه ارتباط خواب و یادگیری را در دانشجویان بررسی کرد. پژوهشگران در یک نیم‌سال از ۲۴۰ داوطلب داده جمع کردند. یافته‌ها نشان می‌دهد دانشجویانی که دست‌کم هفت ساعت می‌خوابیدند در آزمون‌های حافظه به‌طور معناداری بهتر عمل کردند. نویسندگان نتیجه می‌گیرند که خواب باید بخشی از فرایند یادگیری دانسته شود، نه وقت تلف‌شده.', questions: [
      { q: 'How many volunteers took part?', opts: ['240', '140', '420'], a: 0 },
      { q: 'What do the authors conclude?', opts: ['Sleep is part of learning', 'Students sleep too much', 'Memory tests are unfair'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Talking about an article', lines: [
      { who: 'Sara', en: 'Did you read the abstract of that sleep study?', fa: 'چکیده‌ی آن پژوهش خواب را خواندی؟' },
      { who: 'Reza', en: 'Yes. Their methodology looks solid.', fa: 'بله. روش‌شناسی‌شان محکم به نظر می‌رسد.' },
      { who: 'Sara', en: 'The findings are interesting, but the sample was small.', fa: 'یافته‌ها جالب‌اند، ولی نمونه کوچک بود.' },
      { who: 'Reza', en: 'True. Still, the evidence points in one direction.', fa: 'درست است. با این حال شواهد یک‌جهته است.' }
    ], role: 0, skill: 'speaking' },
    { t: 'speakq', q: 'Summarise a study or an article you have read recently.', qFa: 'خلاصه‌ی یک پژوهش یا مقاله را که اخیراً خواندی بگو.', model: 'The study examined how sleep affects memory. The researchers collected data from 240 students. Their findings suggest that seven hours of sleep improves test results. The authors conclude that sleep is part of learning.', modelFa: 'پژوهش بررسی کرد خواب چطور بر حافظه اثر می‌گذارد. پژوهشگران از ۲۴۰ دانشجو داده جمع کردند. یافته‌ها نشان می‌دهد هفت ساعت خواب نتایج آزمون را بهتر می‌کند. نویسندگان نتیجه می‌گیرند خواب بخشی از یادگیری است.', skill: 'speaking' },
    { t: 'write', prompt: 'در سه جمله یک پژوهش خیالی را خلاصه کن: what, findings, conclusion.', minWords: 25, keywords: ['study', 'findings', 'conclude'], model: 'The study examined the effect of music on concentration. The researchers collected data from 80 office workers. Their findings suggest that instrumental music helps people focus. The authors conclude that music can be a useful tool at work.', modelFa: 'پژوهش اثر موسیقی بر تمرکز را بررسی کرد. پژوهشگران از ۸۰ کارمند داده جمع کردند. یافته‌ها نشان می‌دهد موسیقی بی‌کلام به تمرکز کمک می‌کند. نویسندگان نتیجه می‌گیرند موسیقی می‌تواند ابزار مفیدی در کار باشد.', skill: 'writing' }
  ] },

  /* ─────────────────────────── c1-02 ─────────────────────────── */
  { id: 'c1-02', unit: 'c1-u1', steps: [
    { t: 'info', html: '<p>استنتاج و احتیاط علمی 🔍</p><p>در متن آکادمیک کمتر می‌گوییم «این ثابت شد»؛ بیشتر احتیاط می‌کنیم:</p><table><tr><th>قوی</th><th>محافظه‌کارانه</th></tr><tr><td>This proves…</td><td>This <b>suggests</b> that…</td></tr><tr><td>It is true that…</td><td>It <b>appears</b> that…</td></tr><tr><td>People are lazy.</td><td>People <b>tend to</b> avoid effort.</td></tr></table><p><span class="say" data-say="The data appears to support the second hypothesis.">The data appears to support the second hypothesis.</span></p><div class="tip">این کلمه‌ها را «hedging» می‌گویند: may, might, tend to, appear to, it is likely that.</div>' },
    { t: 'vocab', title: 'زبان محتاط', items: [
      { w: 'apparently', fa: 'ظاهراً', pr: 'ə-PA-rənt-lee', prFa: 'اپارنتلی', ipa: 'əˈpærəntli', emoji: '👀' },
      { w: 'tend to', fa: 'گرایش داشتن به', pr: 'TEND tə', prFa: 'تند تو', ipa: 'tend tə', emoji: '↗️' },
      { w: 'likely', fa: 'احتمالاً', pr: 'LAIK-lee', prFa: 'لایکلی', ipa: 'ˈlaɪkli', emoji: '🎲' },
      { w: 'assume', fa: 'فرض کردن', pr: 'ə-SYOOM', prFa: 'اَسیوم', ipa: 'əˈsjuːm', emoji: '🤔' },
      { w: 'indicate', fa: 'نشان دادن', pr: 'IN-di-kayt', prFa: 'ایندیکیت', ipa: 'ˈɪndɪkeɪt', emoji: '👉' },
      { w: 'limitation', fa: 'محدودیت', pr: 'li-mi-TAY-shən', prFa: 'لیمیتیشن', ipa: 'ˌlɪmɪˈteɪʃn', emoji: '🚧' }
    ] },
    { t: 'listen', say: 'The data appears to support the second hypothesis.', q: 'داده‌ها از کدام فرضیه حمایت می‌کنند؟', opts: ['فرضیه‌ی دوم', 'فرضیه‌ی اول', 'هیچ‌کدام'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'Children ___ to imitate their parents.', q: 'کدام گزینه طبیعی‌تر است؟', opts: ['tend', 'tends', 'tending'], a: 0, why: 'children جمع است → tend.', skill: 'reading' },
    { t: 'fill', text: 'It is ___ that the price will rise next year.', a: 'likely', why: 'it is likely that… = احتمالاً…', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی (محافظه‌کارانه): «به نظر می‌رسد این نتیجه درست باشد.»', a: 'This result appears to be correct.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['The', 'evidence', 'may', 'not', 'be', 'conclusive'], a: 'The evidence may not be conclusive', fa: 'شواهد ممکن است قطعی نباشد.', skill: 'writing' },
    { t: 'match', pairs: [['it seems that', 'به نظر می‌رسد که'], ['tend to', 'گرایش داشتن به'], ['it is likely that', 'احتمالاً'], ['apparently', 'ظاهراً'], ['limitation', 'محدودیت']], q: 'عبارت و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'Reading between the lines', text: 'The report indicates a rise in online learning, although the authors admit a clear limitation: most participants were under thirty. This suggests that the results may not apply to older learners. It is therefore likely that further research will be needed before any strong conclusion can be drawn.', fa: 'گزارش افزایش یادگیری آنلاین را نشان می‌دهد، هرچند نویسندگان محدودیت روشنی را می‌پذیرند: بیشتر شرکت‌کنندگان زیر سی سال بودند. این نشان می‌دهد نتایج ممکن است برای یادگیرندگان مسن‌تر صدق نکند. بنابراین احتمالاً پیش از هر نتیجه‌گیری قوی، پژوهش بیشتری لازم است.', questions: [
      { q: 'What limitation do the authors admit?', opts: ['Most participants were young', 'The data was lost', 'The report was short'], a: 0 },
      { q: 'What does the report indicate?', opts: ['A rise in online learning', 'A fall in school numbers', 'A change in exams'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'A careful reading', lines: [
      { who: 'Nima', en: 'So the report proves that online classes work?', fa: 'پس گزارش ثابت می‌کند کلاس‌های آنلاین کار می‌کنند؟' },
      { who: 'Lena', en: 'Not exactly. It suggests they may work for young learners.', fa: 'دقیقاً نه. نشان می‌دهد ممکن است برای یادگیرندگان جوان کار کنند.' },
      { who: 'Nima', en: 'Why so careful?', fa: 'چرا این‌قدر محتاط؟' },
      { who: 'Lena', en: 'Because the sample was small. That is a real limitation.', fa: 'چون نمونه کوچک بود. این یک محدودیت واقعی است.' }
    ], role: 0, skill: 'speaking' },
    { t: 'speakq', q: 'Describe a claim you are not completely sure about, using hedging words.', qFa: 'یک ادعا را که کاملاً مطمئن نیستی با کلمه‌های احتیاطی توضیح بده.', model: 'I think remote work is likely to grow, but it may not suit everyone. Some studies suggest that productivity rises, although the evidence tends to come from office jobs. It appears that more research is needed.', modelFa: 'فکر می‌کنم کار دور احتمالاً رشد می‌کند، ولی ممکن است برای همه مناسب نباشد. بعضی پژوهش‌ها نشان می‌دهند بهره‌وری بالا می‌رود، هرچند شواهد بیشتر از شغل‌های دفتری می‌آید. به نظر می‌رسد پژوهش بیشتری لازم است.', skill: 'speaking' },
    { t: 'write', prompt: 'دو جمله بنویس که با «may» و «tend to» ادعایی را محتاطانه بیان کند.', minWords: 18, keywords: ['may', 'tend'], model: 'Students may feel tired after long online classes. They tend to lose focus when lessons last more than an hour.', modelFa: 'دانشجویان ممکن است بعد از کلاس‌های آنلاین طولانی خسته شوند. وقتی درس بیش از یک ساعت طول می‌کشد، تمرکزشان کم می‌شود.', skill: 'writing' }
  ] },

  /* ─────────────────────────── c1-03 ─────────────────────────── */
  { id: 'c1-03', unit: 'c1-u1', steps: [
    { t: 'info', html: '<p>خلاصه و بازنویسی (paraphrase) ✍️</p><p>بازنویسی یعنی همان معنی با کلمه‌ها و ساختار تازه — نه کپی.</p><table><tr><th>راه</th><th>نمونه</th></tr><tr><td>تغییر نوع کلمه</td><td>He decided → His decision</td></tr><tr><td>مترادف</td><td>important → significant</td></tr><tr><td>جابه‌جایی ساختار</td><td>Because it rained, we stayed → We stayed <b>because of</b> the rain</td></tr></table><p><span class="say" data-say="The company’s decision led to a significant increase in sales.">The company’s decision led to a significant increase in sales.</span></p><div class="tip">در خلاصه فقط ایده‌های اصلی را بیاور؛ مثال و تکرار را حذف کن.</div>' },
    { t: 'vocab', title: 'واژه‌های خلاصه‌نویسی', items: [
      { w: 'paraphrase', fa: 'بازنویسی کردن', pr: 'PA-rə-frayz', prFa: 'پارافرِیز', ipa: 'ˈpærəfreɪz', emoji: '🔁' },
      { w: 'summary', fa: 'خلاصه', pr: 'SUM-ə-ree', prFa: 'سامری', ipa: 'ˈsʌməri', emoji: '📝' },
      { w: 'synonym', fa: 'مترادف', pr: 'SI-nə-nim', prFa: 'سینِنیم', ipa: 'ˈsɪnənɪm', emoji: '🟰' },
      { w: 'convey', fa: 'رساندن (معنی)', pr: 'kən-VAY', prFa: 'کِنوِی', ipa: 'kənˈveɪ', emoji: '📨' },
      { w: 'accurate', fa: 'دقیق', pr: 'A-kyə-rət', prFa: 'اکیورِت', ipa: 'ˈækjərət', emoji: '🎯' },
      { w: 'retain', fa: 'حفظ کردن', pr: 'ri-TAYN', prFa: 'ریتین', ipa: 'rɪˈteɪn', emoji: '💾' }
    ] },
    { t: 'listen', say: 'The company’s decision led to a significant increase in sales.', q: 'تصمیم شرکت چه نتیجه‌ای داشت؟', opts: ['افزایش چشمگیر فروش', 'کاهش فروش', 'تغییر محصول'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'He decided to leave. → His ___ to leave surprised us.', q: 'کدام شکل درست است؟', opts: ['decision', 'decide', 'deciding'], a: 0, why: 'اسمِ ساخته‌شده از decide: decision.', skill: 'reading' },
    { t: 'fill', text: 'The report ___ the main idea in two sentences.', a: 'conveys', why: 'convey = رساندن معنی؛ سوم‌شخص مفرد → conveys.', skill: 'writing' },
    { t: 'type', q: 'بازنویسی کن: «Because the weather was bad, the match was cancelled.» (با because of)', a: 'Because of the bad weather, the match was cancelled.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['The', 'summary', 'retains', 'only', 'the', 'main', 'points'], a: 'The summary retains only the main points', fa: 'خلاصه فقط نکته‌های اصلی را نگه می‌دارد.', skill: 'writing' },
    { t: 'match', pairs: [['paraphrase', 'بازنویسی با کلمه‌های تازه'], ['summary', 'خلاصه‌ی کوتاه'], ['synonym', 'کلمه‌ی هم‌معنی'], ['accurate', 'دقیق و درست'], ['retain', 'نگه داشتن']], q: 'واژه و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'A good summary', text: 'A good summary keeps the original meaning but uses new words. First, find the main idea of each paragraph. Then remove examples, repetitions and details that are not essential. Finally, check that your summary is accurate: a reader who has not seen the original text should still understand it.', fa: 'خلاصه‌ی خوب معنی اصلی را نگه می‌دارد ولی کلمه‌های تازه به کار می‌برد. اول ایده‌ی اصلی هر پاراگراف را پیدا کن. بعد مثال‌ها، تکرارها و جزئیات غیرضروری را حذف کن. در آخر بررسی کن خلاصه دقیق باشد: خواننده‌ای که متن اصلی را ندیده هم باید آن را بفهمد.', questions: [
      { q: 'What should you remove from a summary?', opts: ['Examples and repetition', 'The main idea', 'The conclusion'], a: 0 },
      { q: 'What is the final step?', opts: ['Check accuracy', 'Add examples', 'Copy the text'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Checking a paraphrase', lines: [
      { who: 'Tara', en: 'Is my paraphrase accurate?', fa: 'بازنویسی‌ام دقیق است؟' },
      { who: 'Omid', en: 'Mostly, but you kept too many words from the original.', fa: 'بیشتر بله، ولی کلمه‌های زیادی از متن اصلی نگه داشتی.' },
      { who: 'Tara', en: 'Should I use more synonyms?', fa: 'بیشتر از مترادف استفاده کنم؟' },
      { who: 'Omid', en: 'Yes, and change the sentence structure too.', fa: 'بله، و ساختار جمله را هم عوض کن.' }
    ], role: 0, skill: 'speaking' },
    { t: 'speakq', q: 'Paraphrase this sentence out loud: “Many students prefer online classes because they save time.”', qFa: 'این جمله را بلند بازنویسی کن: «Many students prefer online classes because they save time.»', model: 'A lot of learners choose online courses since they do not waste time travelling.', modelFa: 'خیلی از زبان‌آموزان دوره‌های آنلاین را انتخاب می‌کنند چون وقت سفر کردن را تلف نمی‌کنند.', skill: 'speaking' },
    { t: 'write', prompt: 'این جمله را در دو جمله بازنویسی کن: «The government increased taxes, so prices went up.»', minWords: 14, keywords: ['because', 'prices'], model: 'Prices rose because the government raised taxes. As a result, many families had to change their spending habits.', modelFa: 'قیمت‌ها بالا رفت چون دولت مالیات‌ها را افزایش داد. در نتیجه، بسیاری از خانواده‌ها مجبور شدند الگوی خرجشان را تغییر دهند.', skill: 'writing' }
  ] },

  /* ─────────────────────────── c1-04 ─────────────────────────── */
  { id: 'c1-04', unit: 'c1-u1', steps: [
    { t: 'info', html: '<p>واژگان آکادمیک پرکاربرد 🎓</p><table><tr><th>واژه</th><th>معنی</th><th>نمونه</th></tr><tr><td>approach</td><td>رویکرد</td><td>a new <b>approach</b> to teaching</td></tr><tr><td>establish</td><td>پایه‌گذاری/اثبات کردن</td><td><b>establish</b> a link</td></tr><tr><td>assess</td><td>ارزیابی کردن</td><td><b>assess</b> the impact</td></tr><tr><td>derive</td><td>گرفتن/استخراج کردن</td><td><b>derive</b> from data</td></tr></table><p><span class="say" data-say="Researchers assessed the impact of the new approach on students.">Researchers assessed the impact of the new approach on students.</span></p><div class="tip">این واژه‌ها معمولاً با اسم می‌آیند: assess the impact, establish a link, adopt an approach.</div>' },
    { t: 'vocab', title: 'کلمه‌های آکادمیک', items: [
      { w: 'approach', fa: 'رویکرد', pr: 'ə-PROACH', prFa: 'اپروچ', ipa: 'əˈprəʊtʃ', emoji: '🧭' },
      { w: 'establish', fa: 'پایه‌گذاری کردن', pr: 'i-STAB-lish', prFa: 'ایستابلیش', ipa: 'ɪˈstæblɪʃ', emoji: '🏛️' },
      { w: 'assess', fa: 'ارزیابی کردن', pr: 'ə-SES', prFa: 'اَسِس', ipa: 'əˈses', emoji: '📐' },
      { w: 'derive', fa: 'استخراج کردن', pr: 'di-RAIV', prFa: 'دیرایو', ipa: 'dɪˈraɪv', emoji: '⛏️' },
      { w: 'constitute', fa: 'تشکیل دادن', pr: 'KON-sti-tyoot', prFa: 'کانستیتیوت', ipa: 'ˈkɒnstɪtjuːt', emoji: '🧩' },
      { w: 'considerable', fa: 'قابل‌توجه', pr: 'kən-SI-də-rə-bl', prFa: 'کِنسیدرِبِل', ipa: 'kənˈsɪdərəbl', emoji: '📦' }
    ] },
    { t: 'listen', say: 'Researchers assessed the impact of the new approach on students.', q: 'پژوهشگران چه چیزی را ارزیابی کردند؟', opts: ['اثر رویکرد جدید بر دانشجویان', 'هزینه‌ی پژوهش', 'تعداد دانشجویان'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'The study ___ a clear link between stress and sleep.', q: 'کدام گزینه درست است؟', opts: ['established', 'establish', 'establishing'], a: 0, why: 'زمان گذشته: established.', skill: 'reading' },
    { t: 'fill', text: 'We need a different ___ to this problem.', a: 'approach', why: 'approach to = رویکرد به.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «این داده‌ها از یک نمونه‌ی بزرگ استخراج شده‌اند.»', a: 'These data are derived from a large sample.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['The', 'team', 'assessed', 'the', 'impact', 'of', 'the', 'policy'], a: 'The team assessed the impact of the policy', fa: 'تیم اثر سیاست را ارزیابی کرد.', skill: 'writing' },
    { t: 'match', pairs: [['approach', 'رویکرد'], ['establish', 'پایه‌گذاری کردن'], ['assess', 'ارزیابی کردن'], ['derive', 'استخراج کردن'], ['considerable', 'قابل‌توجه']], q: 'واژه و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'Choosing a method', text: 'The researchers adopted a mixed approach. They derived quantitative data from a survey of 500 households and qualitative data from twelve interviews. This combination constituted a considerable advantage, because numbers showed the pattern and interviews explained it. The team then assessed the reliability of each source separately.', fa: 'پژوهشگران رویکردی ترکیبی برگزیدند. داده‌های کمّی را از نظرسنجی ۵۰۰ خانوار و داده‌های کیفی را از دوازده مصاحبه استخراج کردند. این ترکیب مزیت قابل‌توجهی تشکیل می‌داد، چون اعداد الگو را نشان می‌داد و مصاحبه‌ها آن را توضیح می‌دادند. سپس تیم پایایی هر منبع را جداگانه ارزیابی کرد.', questions: [
      { q: 'How many households were surveyed?', opts: ['500', '50', '150'], a: 0 },
      { q: 'Why was the combination an advantage?', opts: ['Numbers showed the pattern and interviews explained it', 'It was cheaper', 'It took less time'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Planning a study', lines: [
      { who: 'Dr Karimi', en: 'Which approach will you adopt?', fa: 'کدام رویکرد را برمی‌گزینی؟' },
      { who: 'Elham', en: 'A mixed approach: a survey plus interviews.', fa: 'رویکردی ترکیبی: نظرسنجی به‌همراه مصاحبه.' },
      { who: 'Dr Karimi', en: 'Good. How will you assess reliability?', fa: 'خوب است. پایایی را چطور ارزیابی می‌کنی؟' },
      { who: 'Elham', en: 'I will compare the two sources and report any gap.', fa: 'دو منبع را مقایسه می‌کنم و هر شکافی را گزارش می‌دهم.' }
    ], role: 0, skill: 'speaking' },
    { t: 'speakq', q: 'Describe the approach you would use to study a problem in your field.', qFa: 'رویکردی را توضیح بده که برای بررسی یک مسئله در رشته‌ات به کار می‌بری.', model: 'I would adopt a mixed approach. First, I would collect quantitative data from a survey. Then I would conduct interviews to explain the numbers. Finally, I would assess the reliability of both sources.', modelFa: 'رویکردی ترکیبی برمی‌گزینم. اول داده‌های کمّی را از نظرسنجی جمع می‌کنم. بعد مصاحبه انجام می‌دهم تا اعداد را توضیح دهد. در آخر پایایی هر دو منبع را ارزیابی می‌کنم.', skill: 'speaking' },
    { t: 'write', prompt: 'دو جمله‌ی آکادمیک بنویس که در آن‌ها «assess» و «establish» به کار رفته باشد.', minWords: 18, keywords: ['assess', 'establish'], model: 'The study assessed the impact of remote work on productivity. It also established a link between flexible hours and job satisfaction.', modelFa: 'پژوهش اثر کار دور بر بهره‌وری را ارزیابی کرد. همچنین پیوندی میان ساعت‌های منعطف و رضایت شغلی برقرار ساخت.', skill: 'writing' }
  ] },

  /* ─────────────────────────── c1-05 ─────────────────────────── */
  { id: 'c1-05', unit: 'c1-u2', steps: [
    { t: 'info', html: '<p>اصطلاحات رایج ۱ 💬</p><table><tr><th>اصطلاح</th><th>معنی</th></tr><tr><td>break the ice</td><td>یخ مجلس را آب کردن</td></tr><tr><td>on the same page</td><td>هم‌نظر و هم‌فهم بودن</td></tr><tr><td>get the hang of it</td><td>راه‌اش را یاد گرفتن</td></tr><tr><td>cut corners</td><td>از سر و ته کار زدن</td></tr><tr><td>hit the ground running</td><td>سریع شروع کردن</td></tr></table><p><span class="say" data-say="She told a joke to break the ice at the meeting.">She told a joke to break the ice at the meeting.</span></p><div class="tip">اصطلاح‌ها را کامل و در جمله یاد بگیر؛ ترجمه‌ی کلمه‌به‌کلمه معمولاً بی‌معنی است.</div>' },
    { t: 'vocab', title: 'اصطلاح‌های کار', items: [
      { w: 'break the ice', fa: 'یخ مجلس را آب کردن', pr: 'brayk thə ais', prFa: 'بریک ذی آیِس', ipa: 'breɪk ði aɪs', emoji: '🧊' },
      { w: 'on the same page', fa: 'هم‌نظر بودن', pr: 'on thə saym payj', prFa: 'آن ذِ سِیم پیج', ipa: 'ɒn ðə seɪm peɪdʒ', emoji: '📄' },
      { w: 'get the hang of it', fa: 'راه‌اش را یاد گرفتن', pr: 'get thə hang əv it', prFa: 'گت ذِ هنگ آو ایت', ipa: 'ɡet ðə hæŋ əv ɪt', emoji: '🙌' },
      { w: 'cut corners', fa: 'از سر و ته کار زدن', pr: 'kut KOR-nəz', prFa: 'کات کورنِز', ipa: 'kʌt ˈkɔːnəz', emoji: '✂️' },
      { w: 'hit the ground running', fa: 'سریع و آماده شروع کردن', pr: 'hit thə grawnd RUH-ning', prFa: 'هیت ذِ گرانْد رانینگ', ipa: 'hɪt ðə ɡraʊnd ˈrʌnɪŋ', emoji: '🏃' }
    ] },
    { t: 'listen', say: 'She told a joke to break the ice at the meeting.', q: 'چرا او جوک گفت؟', opts: ['برای شکستن یخ مجلس', 'برای خنداندن رئیس', 'برای عوض کردن موضوع'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'Before we start, let’s make sure we are all ___ the same page.', q: 'کدام گزینه درست است؟', opts: ['on', 'in', 'at'], a: 0, why: 'on the same page — حرف اضافه‌ی ثابت on.', skill: 'reading' },
    { t: 'fill', text: 'Don’t ___ corners; the client will notice.', a: 'cut', why: 'cut corners = کم‌کاری کردن.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «یک هفته طول کشید تا راهش را یاد بگیرم.» (get the hang of)', a: 'It took me a week to get the hang of it.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['The', 'new', 'manager', 'hit', 'the', 'ground', 'running'], a: 'The new manager hit the ground running', fa: 'مدیر جدید سریع و آماده شروع کرد.', skill: 'writing' },
    { t: 'match', pairs: [['break the ice', 'یخ مجلس را آب کردن'], ['on the same page', 'هم‌نظر بودن'], ['get the hang of it', 'راه‌اش را یاد گرفتن'], ['cut corners', 'از سر و ته کار زدن'], ['hit the ground running', 'سریع شروع کردن']], q: 'اصطلاح و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'First day at work', text: 'On my first day, my manager told a funny story to break the ice. Then she made sure we were on the same page about the schedule. The software was hard at first, but I got the hang of it after a week. She warned me never to cut corners, because our clients read every report carefully. By the second week I was hitting the ground running.', fa: 'روز اول، مدیری‌ام برای شکستن یخ مجلس قصه‌ی خنده‌داری گفت. بعد مطمئن شد درباره‌ی برنامه هم‌نظریم. نرم‌افزار اول سخت بود، ولی بعد از یک هفته راهش را یاد گرفتم. هشدار داد هرگز از سر و ته کار نزنم، چون مشتری‌هایمان هر گزارش را دقیق می‌خوانند. تا هفته‌ی دوم سریع و آماده کار می‌کردم.', questions: [
      { q: 'Why did the manager tell a story?', opts: ['To break the ice', 'To test the team', 'To end the meeting'], a: 0 },
      { q: 'What did she warn against?', opts: ['Cutting corners', 'Working late', 'Asking questions'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Starting a workshop', lines: [
      { who: 'Host', en: 'Let’s begin with a quick game to break the ice.', fa: 'با یک بازی کوتاه شروع کنیم تا یخ مجلس آب شود.' },
      { who: 'Guest', en: 'Good idea. I don’t know anyone here.', fa: 'فکر خوبی است. من هیچ‌کس را این‌جا نمی‌شناسم.' },
      { who: 'Host', en: 'By the end of the day you’ll get the hang of the tools.', fa: 'تا آخر روز راه ابزارها را یاد می‌گیری.' },
      { who: 'Guest', en: 'I hope so. I’d like to hit the ground running tomorrow.', fa: 'امیدوارم. دوست دارم فردا سریع شروع کنم.' }
    ], role: 0, skill: 'speaking' },
    { t: 'speakq', q: 'Tell a short story using two of the idioms you learned.', qFa: 'یک قصه‌ی کوتاه با دو تا از این اصطلاح‌ها تعریف کن.', model: 'Last month I joined a new team. My manager broke the ice with a funny story, and soon we were on the same page about the project. The software was new to me, but I got the hang of it in a few days.', modelFa: 'ماه پیش به تیم جدیدی پیوستم. مدیری‌ام با یک قصه‌ی خنده‌دار یخ مجلس را آب کرد و زود درباره‌ی پروژه هم‌نظر شدیم. نرم‌افزار برایم تازه بود، ولی در چند روز راهش را یاد گرفتم.', skill: 'speaking' },
    { t: 'write', prompt: 'یک پاراگراف کوتاه بنویس و در آن «break the ice» و «cut corners» را به کار ببر.', minWords: 22, keywords: ['break the ice', 'cut corners'], model: 'Our trainer broke the ice by asking everyone to share one strange fact. She also said that we should never cut corners when we check the numbers, because one small mistake can cost a lot.', modelFa: 'مربی‌مان با این درخواست که هرکس یک نکته‌ی عجیب از خودش بگوید یخ مجلس را آب کرد. همچنین گفت هرگز در بررسی اعداد از سر و ته کار نزنیم، چون یک اشتباه کوچک گران تمام می‌شود.', skill: 'writing' }
  ] },

  /* ─────────────────────────── c1-06 ─────────────────────────── */
  { id: 'c1-06', unit: 'c1-u2', steps: [
    { t: 'info', html: '<p>اصطلاحات ۲ و ترکیب‌های ثابت 🧩</p><p>بعضی فعل‌ها با اسم خاصی می‌آیند و با کلمه‌ی دیگر نه:</p><table><tr><th>درست</th><th>نادرست</th></tr><tr><td><b>make</b> progress</td><td>do progress</td></tr><tr><td><b>take</b> responsibility</td><td>make responsibility</td></tr><tr><td><b>pay</b> attention</td><td>give attention</td></tr><tr><td><b>draw</b> a conclusion</td><td>make a conclusion</td></tr><tr><td><b>bear</b> in mind</td><td>keep in mind (هر دو درست، ولی bear رسمی‌تر)</td></tr></table><p><span class="say" data-say="Please bear in mind that the deadline cannot be changed.">Please bear in mind that the deadline cannot be changed.</span></p><div class="tip">این ترکیب‌ها را به‌صورت یک بسته‌ی کامل حفظ کن، نه کلمه‌به‌کلمه.</div>' },
    { t: 'vocab', title: 'ترکیب‌های ثابت', items: [
      { w: 'make progress', fa: 'پیشرفت کردن', pr: 'mayk PRO-gres', prFa: 'مِیک پراگرس', ipa: 'meɪk ˈprəʊɡres', emoji: '📈' },
      { w: 'take responsibility', fa: 'مسئولیت پذیرفتن', pr: 'tayk ri-spon-si-BI-lə-tee', prFa: 'تیک ریسپانسیبیلیتی', ipa: 'teɪk rɪˌspɒnsəˈbɪləti', emoji: '🙋' },
      { w: 'pay attention', fa: 'توجه کردن', pr: 'pay ə-TEN-shən', prFa: 'پِی اَتِنشن', ipa: 'peɪ əˈtenʃn', emoji: '👁️' },
      { w: 'draw a conclusion', fa: 'نتیجه گرفتن', pr: 'draw ə kən-KLOO-zhən', prFa: 'درا اِ کِنکلوشن', ipa: 'drɔː ə kənˈkluːʒn', emoji: '🧠' },
      { w: 'bear in mind', fa: 'در نظر داشتن', pr: 'bair in maind', prFa: 'بِر این مایند', ipa: 'beə(r) ɪn maɪnd', emoji: '💭' },
      { w: 'room for improvement', fa: 'جای بهبود', pr: 'room fər im-PROOV-mənt', prFa: 'روم فُر ایمپروومنت', ipa: 'ruːm fər ɪmˈpruːvmənt', emoji: '🔧' }
    ] },
    { t: 'listen', say: 'Please bear in mind that the deadline cannot be changed.', q: 'درباره‌ی مهلت چه گفت؟', opts: ['مهلت قابل تغییر نیست', 'مهلت تمدید شد', 'مهلت حذف شد'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'You have ___ real progress this term.', q: 'کدام گزینه درست است؟', opts: ['made', 'done', 'taken'], a: 0, why: 'make progress — ترکیب ثابت.', skill: 'reading' },
    { t: 'fill', text: 'Someone has to ___ responsibility for this mistake.', a: 'take', why: 'take responsibility.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «لطفاً در نظر داشته باشید که قیمت‌ها تغییر می‌کنند.»', a: 'Please bear in mind that prices change.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['We', 'can', 'draw', 'a', 'clear', 'conclusion', 'from', 'this'], a: 'We can draw a clear conclusion from this', fa: 'می‌توانیم از این نتیجه‌ی روشنی بگیریم.', skill: 'writing' },
    { t: 'match', pairs: [['make progress', 'پیشرفت کردن'], ['take responsibility', 'مسئولیت پذیرفتن'], ['pay attention', 'توجه کردن'], ['draw a conclusion', 'نتیجه گرفتن'], ['bear in mind', 'در نظر داشتن']], q: 'ترکیب و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'A fair review', text: 'At the end of the project, the manager asked the team to pay attention to two things. First, everyone should take responsibility for their own tasks. Second, they should bear in mind that the client reads every line. The team had made real progress, but there was still room for improvement. The manager drew a simple conclusion: clear communication saves time.', fa: 'در پایان پروژه، مدیر از تیم خواست به دو چیز توجه کنند. اول، هرکس باید مسئولیت کارهای خودش را بپذیرد. دوم، در نظر داشته باشند که مشتری هر خط را می‌خواند. تیم پیشرفت واقعی کرده بود، ولی هنوز جای بهبود داشت. مدیر نتیجه‌ی ساده‌ای گرفت: ارتباط روشن وقت را نجات می‌دهد.', questions: [
      { q: 'What was the manager’s conclusion?', opts: ['Clear communication saves time', 'The client is difficult', 'The project failed'], a: 0 },
      { q: 'What was still true about the team?', opts: ['There was room for improvement', 'They had finished everything', 'They needed a new manager'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Project feedback', lines: [
      { who: 'Manager', en: 'You’ve made real progress this month.', fa: 'این ماه پیشرفت واقعی داشته‌اید.' },
      { who: 'Dev', en: 'Thanks. There is still room for improvement, I know.', fa: 'ممنون. می‌دانم هنوز جای بهبود هست.' },
      { who: 'Manager', en: 'Just bear in mind the deadline.', fa: 'فقط مهلت را در نظر داشته باشید.' },
      { who: 'Dev', en: 'Understood. I’ll take responsibility for the final check.', fa: 'فهمیدم. مسئولیت بررسی نهایی را می‌پذیرم.' }
    ], role: 0, skill: 'speaking' },
    { t: 'speakq', q: 'Talk about a project where you made progress and what still needs work.', qFa: 'از پروژه‌ای بگو که در آن پیشرفت کردی و چه چیزی هنوز کار دارد.', model: 'Last term I made real progress in my English. I paid attention to pronunciation and took responsibility for my own practice. Still, there is room for improvement in writing, so I am working on short essays now.', modelFa: 'ترم گذشته در انگلیسی‌ام پیشرفت واقعی کردم. به تلفظ توجه کردم و مسئولیت تمرین خودم را پذیرفتم. با این حال در نوشتن جای بهبود هست، پس الان روی مقاله‌های کوتاه کار می‌کنم.', skill: 'speaking' },
    { t: 'write', prompt: 'یک پاراگراف بازخورد بنویس و در آن سه ترکیب ثابت به کار ببر.', minWords: 22, keywords: ['progress', 'responsibility', 'attention'], model: 'This term the team made good progress on the app. Everyone took responsibility for one feature and paid attention to user feedback. We can draw a positive conclusion, although there is still room for improvement.', modelFa: 'این ترم تیم در اپ پیشرفت خوبی کرد. هرکس مسئولیت یک قابلیت را پذیرفت و به بازخورد کاربران توجه کرد. می‌توانیم نتیجه‌ی مثبتی بگیریم، هرچند هنوز جای بهبود هست.', skill: 'writing' }
  ] },

  /* ─────────────────────────── c1-07 ─────────────────────────── */
  { id: 'c1-07', unit: 'c1-u2', steps: [
    { t: 'info', html: '<p>مکالمه‌ی طبیعی: پرکننده‌ها و نشانگرها 🗣️</p><p>انگلیسی‌زبان‌ها بین جمله‌ها از این کلمه‌ها استفاده می‌کنند تا گفت‌وگو روان شود:</p><table><tr><th>کلمه</th><th>کارش</th></tr><tr><td>Well…</td><td>شروع محتاطانه</td></tr><tr><td>I mean…</td><td>توضیح بیشتر</td></tr><tr><td>Actually…</td><td>اصلاح یا تعجب</td></tr><tr><td>To be honest…</td><td>صراحت</td></tr><tr><td>Anyway…</td><td>برگشت به موضوع</td></tr></table><p><span class="say" data-say="Well, to be honest, I haven’t decided yet.">Well, to be honest, I haven’t decided yet.</span></p><div class="tip">این کلمه‌ها را کم و به‌جا به کار ببر؛ در هر جمله یک «well» کافی است.</div>' },
    { t: 'vocab', title: 'نشانگرهای گفتار', items: [
      { w: 'to be honest', fa: 'راستش را بخواهی', pr: 'tə bee ON-ist', prFa: 'تو بی آنست', ipa: 'tə biː ˈɒnɪst', emoji: '🙏' },
      { w: 'actually', fa: 'در واقع', pr: 'AK-chə-ə-lee', prFa: 'اکچوولی', ipa: 'ˈæktʃuəli', emoji: '💡' },
      { w: 'I mean', fa: 'یعنی', pr: 'ai meen', prFa: 'آی مین', ipa: 'aɪ miːn', emoji: '🗨️' },
      { w: 'anyway', fa: 'به هر حال', pr: 'EN-ee-way', prFa: 'اِنیوِی', ipa: 'ˈeniweɪ', emoji: '↩️' },
      { w: 'fair enough', fa: 'قبوله', pr: 'fair i-NUF', prFa: 'فِر ایناف', ipa: 'feə(r) ɪˈnʌf', emoji: '🤝' },
      { w: 'come to think of it', fa: 'حالا که فکر می‌کنم', pr: 'kum tə think əv it', prFa: 'کام تو ثینک آو ایت', ipa: 'kʌm tə θɪŋk əv ɪt', emoji: '🤔' }
    ] },
    { t: 'listen', say: 'Well, to be honest, I haven’t decided yet.', q: 'او تصمیم گرفته است؟', opts: ['نه، هنوز تصمیم نگرفته', 'بله، تصمیم گرفته', 'نمی‌داند چه بگوید'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'I thought the film was boring. ___, the music was great.', q: 'کدام نشانگر مناسب است؟', opts: ['That said', 'Because', 'So that'], a: 0, why: 'That said = با این حال، برای آوردن نکته‌ی مخالف.', skill: 'reading' },
    { t: 'fill', text: '___ enough, I can see your point.', a: 'Fair', why: 'Fair enough = قبول، منطقی است.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «راستش، من با این ایده موافق نیستم.»', a: 'To be honest, I don’t agree with this idea.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['I', 'mean', 'we', 'could', 'try', 'another', 'way'], a: 'I mean we could try another way', fa: 'یعنی می‌توانیم راه دیگری را امتحان کنیم.', skill: 'writing' },
    { t: 'match', pairs: [['to be honest', 'راستش را بخواهی'], ['actually', 'در واقع'], ['I mean', 'یعنی'], ['anyway', 'به هر حال'], ['fair enough', 'قبوله']], q: 'نشانگر و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'Two friends talking', text: '“So, are you coming to the party?” “Well, to be honest, I’m not sure. I mean, I have an exam on Monday.” “Fair enough. Actually, I forgot about your exam.” “Anyway, I’ll decide tonight. Come to think of it, I could study in the morning.”', fa: '«پس به مهمانی می‌آیی؟» «خب، راستش مطمئن نیستم. یعنی دوشنبه امتحان دارم.» «قبوله. در واقع یادم رفته بود امتحان داری.» «به هر حال امشب تصمیم می‌گیرم. حالا که فکر می‌کنم، می‌توانم صبح درس بخوانم.»', questions: [
      { q: 'Why is the speaker unsure about the party?', opts: ['An exam on Monday', 'A football match', 'Work on Sunday'], a: 0 },
      { q: 'What does he decide to do?', opts: ['Study in the morning', 'Skip the exam', 'Cancel the party'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'A natural conversation', lines: [
      { who: 'Ava', en: 'So, how was the interview?', fa: 'خب، مصاحبه چطور بود؟' },
      { who: 'Ben', en: 'Well, to be honest, it was harder than I expected.', fa: 'خب، راستش از آنچه فکر می‌کردم سخت‌تر بود.' },
      { who: 'Ava', en: 'Oh no. What did they ask?', fa: 'ای وای. چه پرسیدند؟' },
      { who: 'Ben', en: 'Anyway, I’ll tell you later — I mean, after I’ve had coffee.', fa: 'به هر حال بعداً می‌گویم — یعنی بعد از این‌که قهوه بخورم.' }
    ], role: 0, skill: 'speaking' },
    { t: 'speakq', q: 'Answer naturally with two discourse markers: “Do you like your job?”', qFa: 'با دو نشانگر گفتار طبیعی جواب بده: «شغلت را دوست داری؟»', model: 'Well, to be honest, I like the people more than the tasks. I mean, the work is fine, but the team makes the day fun. Anyway, I’m thinking about a new role next year.', modelFa: 'خب، راستش آدم‌ها را بیشتر از کارها دوست دارم. یعنی کار خوب است، ولی تیم روز را خوش می‌کند. به هر حال دارم به نقش جدیدی برای سال بعد فکر می‌کنم.', skill: 'speaking' },
    { t: 'write', prompt: 'یک دیالوگ کوتاه چهارخطی بنویس که در آن از «well»، «actually» و «anyway» استفاده شده باشد.', minWords: 20, keywords: ['well', 'actually', 'anyway'], model: 'A: Well, did you finish the report? B: Actually, no. I mean, I wrote most of it. A: Fair enough. Anyway, we need it by five. B: I know, I’m on it.', modelFa: 'الف: خب، گزارش را تمام کردی؟ ب: در واقع نه. یعنی بیشترش را نوشتم. الف: قبوله. به هر حال تا پنج لازمش داریم. ب: می‌دانم، مشغولشم.', skill: 'writing' }
  ] },

  /* ─────────────────────────── c1-08 ─────────────────────────── */
  { id: 'c1-08', unit: 'c1-u2', steps: [
    { t: 'info', html: '<p>نظر دادن و مخالفت مؤدبانه 🤝</p><table><tr><th>کار</th><th>عبارت</th></tr><tr><td>نرم گفتن نظر</td><td><b>I’d say</b>… / <b>It seems to me</b>…</td></tr><tr><td>قبول بخشی</td><td><b>I see your point, but</b>…</td></tr><tr><td>مخالفت محترمانه</td><td><b>I’m not entirely convinced</b>…</td></tr><tr><td>مخالفت رسمی</td><td><b>With respect, I beg to differ.</b></td></tr></table><p><span class="say" data-say="I see your point, but I’m not entirely convinced by that argument.">I see your point, but I’m not entirely convinced by that argument.</span></p><div class="tip">هرگز نگو «You are wrong»؛ بگو «I see it differently» یا «I’m not sure that’s the whole picture».</div>' },
    { t: 'vocab', title: 'زبان مخالفت', items: [
      { w: 'convinced', fa: 'متقاعد', pr: 'kən-VINST', prFa: 'کِنوینست', ipa: 'kənˈvɪnst', emoji: '✅' },
      { w: 'point', fa: 'نکته', pr: 'poynt', prFa: 'پوینت', ipa: 'pɔɪnt', emoji: '📌' },
      { w: 'with respect', fa: 'با احترام', pr: 'with ri-SPEKT', prFa: 'ویذ ریسپکت', ipa: 'wɪð rɪˈspekt', emoji: '🙇' },
      { w: 'I beg to differ', fa: 'اجازه بدهید مخالف باشم', pr: 'ai beg tə DI-fər', prFa: 'آی بگ تو دیفر', ipa: 'aɪ beɡ tə ˈdɪfə(r)', emoji: '⚖️' },
      { w: 'valid', fa: 'معتبر، منطقی', pr: 'VA-lid', prFa: 'وَلید', ipa: 'ˈvælɪd', emoji: '🧾' },
      { w: 'compromise', fa: 'سازش', pr: 'KOM-prə-maiz', prFa: 'کامپرِمایز', ipa: 'ˈkɒmprəmaɪz', emoji: '🤲' }
    ] },
    { t: 'listen', say: 'I see your point, but I’m not entirely convinced by that argument.', q: 'گوینده چه موضعی دارد؟', opts: ['کاملاً متقاعد نشده', 'کاملاً موافق است', 'اصلاً گوش نداده'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'I see your point, ___ I still think we need more data.', q: 'کدام گزینه درست است؟', opts: ['but', 'so', 'because'], a: 0, why: 'مخالفت جزئی: I see your point, but…', skill: 'reading' },
    { t: 'fill', text: 'With ___, I think the numbers tell a different story.', a: 'respect', why: 'With respect = با احترام (مخالفت رسمی).', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی (مؤدبانه): «نکته‌ات درست است، ولی من طور دیگری می‌بینم.»', a: 'That’s a fair point, but I see it differently.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['I', 'am', 'not', 'entirely', 'convinced', 'by', 'that'], a: 'I am not entirely convinced by that', fa: 'من با آن کاملاً متقاعد نشده‌ام.', skill: 'writing' },
    { t: 'match', pairs: [['I’d say', 'به نظر من'], ['I see your point', 'نکته‌ات را می‌فهمم'], ['I’m not convinced', 'متقاعد نشده‌ام'], ['With respect', 'با احترام'], ['fair enough', 'قبوله']], q: 'عبارت و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'A polite disagreement', text: '“I think we should launch the product next week.” “I see your point, but I’m not entirely convinced. The tests are not finished, and a bad launch is hard to fix. With respect, I’d say we need ten more days.” “That’s a fair point. Could we compromise and launch a beta version?” “Now that sounds valid.”', fa: '«فکر می‌کنم باید هفته‌ی بعد محصول را عرضه کنیم.» «نکته‌ات را می‌فهمم، ولی کاملاً متقاعد نشده‌ام. آزمون‌ها تمام نشده و عرضه‌ی بد سخت جبران می‌شود. با احترام، من می‌گویم ده روز دیگر لازم داریم.» «نکته‌ی درستی است. می‌توانیم سازش کنیم و نسخه‌ی بتا عرضه کنیم؟» «این منطقی به نظر می‌رسد.»', questions: [
      { q: 'Why does the second speaker disagree?', opts: ['The tests are not finished', 'The price is too high', 'The team is on holiday'], a: 0 },
      { q: 'What compromise do they suggest?', opts: ['Launch a beta version', 'Cancel the product', 'Hire more people'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'In a meeting', lines: [
      { who: 'Chair', en: 'I’d say we should cut the budget.', fa: 'به نظر من باید بودجه را کم کنیم.' },
      { who: 'Member', en: 'I see your point, but I’m not convinced it will save money.', fa: 'نکته‌تان را می‌فهمم، ولی متقاعد نشده‌ام پول صرفه‌جویی شود.' },
      { who: 'Chair', en: 'With respect, what would you suggest?', fa: 'با احترام، شما چه پیشنهادی دارید؟' },
      { who: 'Member', en: 'A smaller cut now and a review in three months.', fa: 'کاهش کمتر الان و بازبینی سه ماه بعد.' }
    ], role: 0, skill: 'speaking' },
    { t: 'speakq', q: 'Disagree politely with this statement: “Exams are the best way to measure learning.”', qFa: 'با این جمله مؤدبانه مخالفت کن: «امتحان بهترین راه سنجش یادگیری است.»', model: 'I see the point, but I’m not entirely convinced. Exams measure memory under pressure. I’d say projects and presentations show real understanding, so perhaps we need both.', modelFa: 'نکته را می‌فهمم، ولی کاملاً متقاعد نشده‌ام. امتحان حافظه را زیر فشار می‌سنجد. به نظر من پروژه و ارائه فهم واقعی را نشان می‌دهد، پس شاید به هر دو نیاز داریم.', skill: 'speaking' },
    { t: 'write', prompt: 'سه جمله بنویس که در آن‌ها نظرت را نرم بگویی، بخشی را قبول کنی و مؤدبانه مخالفت کنی.', minWords: 22, keywords: ['I’d say', 'point', 'convinced'], model: 'I’d say online classes are useful for busy people. I see your point about social contact, but I’m not entirely convinced that classrooms are the only answer. A mix of both might work best.', modelFa: 'به نظر من کلاس‌های آنلاین برای افراد پرمشغله مفیدند. درباره‌ی ارتباط اجتماعی نکته‌ات را می‌فهمم، ولی کاملاً متقاعد نشده‌ام کلاس حضوری تنها راه باشد. ترکیبی از هر دو شاید بهترین باشد.', skill: 'writing' }
  ] },

  /* ─────────────────────────── c1-09 ─────────────────────────── */
  { id: 'c1-09', unit: 'c1-u3', steps: [
    { t: 'info', html: '<p>پاراگراف آکادمیک 📝</p><p>هر پاراگراف سه بخش دارد:</p><table><tr><th>بخش</th><th>کار</th></tr><tr><td>Topic sentence</td><td>ایده‌ی اصلی پاراگراف</td></tr><tr><td>Support</td><td>دلیل، مثال، داده</td></tr><tr><td>Concluding sentence</td><td>بستن و پیوند با پاراگراف بعد</td></tr></table><p><span class="say" data-say="Regular reading improves vocabulary more than memorising word lists.">Regular reading improves vocabulary more than memorising word lists.</span></p><div class="tip">همه‌ی جمله‌های پاراگراف باید همان یک ایده را پشتیبانی کنند؛ اگر نه، پاراگراف بعدی شروع می‌شود.</div>' },
    { t: 'vocab', title: 'ساختار پاراگراف', items: [
      { w: 'topic sentence', fa: 'جمله‌ی موضوع', pr: 'TO-pik SEN-təns', prFa: 'تاپیک سنتنس', ipa: 'ˈtɒpɪk ˈsentəns', emoji: '🏷️' },
      { w: 'evidence', fa: 'شواهد', pr: 'EV-i-dəns', prFa: 'اویدنس', ipa: 'ˈevɪdəns', emoji: '📊' },
      { w: 'coherent', fa: 'منسجم', pr: 'koh-HIR-ənt', prFa: 'کوهیرنت', ipa: 'kəʊˈhɪərənt', emoji: '🧵' },
      { w: 'cohesion', fa: 'انسجام', pr: 'koh-HEE-zhən', prFa: 'کوهیژن', ipa: 'kəʊˈhiːʒn', emoji: '🔗' },
      { w: 'paraphrase', fa: 'بازنویسی', pr: 'PA-rə-frayz', prFa: 'پارافرِیز', ipa: 'ˈpærəfreɪz', emoji: '🔁' },
      { w: 'concluding', fa: 'پایانی', pr: 'kən-KLOO-ding', prFa: 'کِنکلودینگ', ipa: 'kənˈkluːdɪŋ', emoji: '🏁' }
    ] },
    { t: 'listen', say: 'Regular reading improves vocabulary more than memorising word lists.', q: 'چه چیزی واژگان را بیشتر بهتر می‌کند؟', opts: ['خواندن منظم', 'حفظ فهرست کلمه', 'نوشتن فهرست'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'The first sentence of a paragraph usually gives the ___.', q: 'کدام گزینه درست است؟', opts: ['main idea', 'example', 'conclusion'], a: 0, why: 'topic sentence ایده‌ی اصلی را می‌دهد.', skill: 'reading' },
    { t: 'fill', text: 'A ___ paragraph stays on one idea from start to finish.', a: 'coherent', why: 'coherent = منسجم.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «این پاراگراف جمله‌ی موضوع روشنی ندارد.»', a: 'This paragraph does not have a clear topic sentence.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['The', 'evidence', 'supports', 'the', 'topic', 'sentence'], a: 'The evidence supports the topic sentence', fa: 'شواهد از جمله‌ی موضوع پشتیبانی می‌کند.', skill: 'writing' },
    { t: 'match', pairs: [['topic sentence', 'جمله‌ی ایده‌ی اصلی'], ['evidence', 'شواهد و داده'], ['coherent', 'منسجم'], ['cohesion', 'انسجام و پیوند'], ['concluding sentence', 'جمله‌ی پایانی']], q: 'اصطلاح و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'Why paragraphs matter', text: 'A strong paragraph begins with a clear topic sentence. For example, a writer may claim that reading builds vocabulary. The rest of the paragraph then offers evidence: studies, examples or numbers. Without support, the topic sentence is only an opinion. A short concluding sentence links the idea to the next paragraph and keeps the whole text coherent.', fa: 'پاراگراف قوی با جمله‌ی موضوع روشن شروع می‌شود. مثلاً نویسنده می‌تواند ادعا کند خواندن واژگان را می‌سازد. بقیه‌ی پاراگراف شواهد می‌آورد: پژوهش، مثال یا عدد. بدون پشتوانه، جمله‌ی موضوع فقط یک نظر است. یک جمله‌ی پایانی کوتاه ایده را به پاراگراف بعد پیوند می‌دهد و کل متن را منسجم نگه می‌دارد.', questions: [
      { q: 'What does the rest of the paragraph offer?', opts: ['Evidence', 'A new topic', 'A title'], a: 0 },
      { q: 'What is a topic sentence without support?', opts: ['Only an opinion', 'A conclusion', 'A summary'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Editing a paragraph', lines: [
      { who: 'Editor', en: 'What is the topic sentence here?', fa: 'جمله‌ی موضوع این‌جا کدام است؟' },
      { who: 'Writer', en: 'The first one: reading builds vocabulary.', fa: 'اولی: خواندن واژگان را می‌سازد.' },
      { who: 'Editor', en: 'Then this sentence about football does not belong.', fa: 'پس این جمله درباره‌ی فوتبال به این‌جا نمی‌خورد.' },
      { who: 'Writer', en: 'You’re right. I’ll move it to another paragraph.', fa: 'درست می‌گویید. به پاراگراف دیگری منتقلش می‌کنم.' }
    ], role: 0, skill: 'speaking' },
    { t: 'speakq', q: 'Say a topic sentence and two supporting ideas about learning a language.', qFa: 'یک جمله‌ی موضوع و دو ایده‌ی پشتیبان درباره‌ی یادگیری زبان بگو.', model: 'Learning a language requires daily contact with it. First, short daily practice is easier to keep than long weekly sessions. Second, speaking with real people turns passive knowledge into active skill.', modelFa: 'یادگیری زبان به تماس روزانه با آن نیاز دارد. اول، تمرین کوتاه روزانه از جلسه‌های بلند هفتگی راحت‌تر ادامه می‌یابد. دوم، صحبت با آدم‌های واقعی دانش غیرفعال را به مهارت فعال تبدیل می‌کند.', skill: 'speaking' },
    { t: 'write', prompt: 'یک پاراگراف چهار جمله‌ای بنویس: جمله‌ی موضوع، دو شاهد، جمله‌ی پایانی.', minWords: 35, keywords: ['because', 'for example'], model: 'Sleep is essential for learning. Research shows that students who sleep seven hours remember more than those who sleep five. For example, one study found better test results after a full night’s rest. In short, sleep is not lost time but part of the work.', modelFa: 'خواب برای یادگیری ضروری است. پژوهش‌ها نشان می‌دهد دانشجویانی که هفت ساعت می‌خوابند بیشتر از پنج‌ساعتی‌ها به یاد می‌آورند. مثلاً پژوهشی بعد از یک شب خواب کامل نتایج بهتری یافت. خلاصه این‌که خواب وقت تلف‌شده نیست، بخشی از کار است.', skill: 'writing' }
  ] },

  /* ─────────────────────────── c1-10 ─────────────────────────── */
  { id: 'c1-10', unit: 'c1-u3', steps: [
    { t: 'info', html: '<p>انسجام و ارجاع 🔗</p><p>به‌جای تکرار اسم، از این کلمه‌ها استفاده کن:</p><table><tr><th>ابزار</th><th>نمونه</th></tr><tr><td>this / these</td><td>Prices rose. <b>This</b> worried families.</td></tr><tr><td>such</td><td><b>Such</b> changes are rare.</td></tr><tr><td>the former / the latter</td><td>Speed or safety? <b>The latter</b> matters more.</td></tr><tr><td>thereby</td><td>He left early, <b>thereby</b> missing the call.</td></tr></table><p><span class="say" data-say="The company cut costs, thereby increasing its profit margin.">The company cut costs, thereby increasing its profit margin.</span></p><div class="tip">مراقب باش «this» به چه چیزی برمی‌گردد؛ اگر مبهم شد، اسم را تکرار کن.</div>' },
    { t: 'vocab', title: 'واژه‌های پیوند', items: [
      { w: 'moreover', fa: 'علاوه بر این', pr: 'mor-OH-və', prFa: 'مورُووِر', ipa: 'mɔːrˈəʊvə(r)', emoji: '➕' },
      { w: 'nevertheless', fa: 'با این حال', pr: 'ne-və-thə-LES', prFa: 'نِوِذِلِس', ipa: 'ˌnevəðəˈles', emoji: '↔️' },
      { w: 'thereby', fa: 'و از این راه', pr: 'thair-BAI', prFa: 'ذِرِبای', ipa: 'ˌðeəˈbaɪ', emoji: '🔗' },
      { w: 'the latter', fa: 'مورد دوم', pr: 'thə LA-tə', prFa: 'ذِ لَتَر', ipa: 'ðə ˈlætə(r)', emoji: '2️⃣' },
      { w: 'aforementioned', fa: 'پیش‌گفته', pr: 'ə-for-MEN-shənd', prFa: 'اِفورمنشند', ipa: 'əˌfɔːˈmenʃənd', emoji: '⬆️' },
      { w: 'whereas', fa: 'در حالی که', pr: 'wair-AZ', prFa: 'وِراز', ipa: 'ˌweərˈæz', emoji: '⚖️' }
    ] },
    { t: 'listen', say: 'The company cut costs, thereby increasing its profit margin.', q: 'نتیجه‌ی کاهش هزینه چه بود؟', opts: ['حاشیه‌ی سود بیشتر شد', 'کارکنان کم شدند', 'محصول گران شد'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'Prices rose sharply. ___, many families changed their habits.', q: 'کدام گزینه بهترین است؟', opts: ['As a result', 'Whereas', 'The latter'], a: 0, why: 'نتیجه‌گیری با As a result.', skill: 'reading' },
    { t: 'fill', text: 'He apologised, ___ ending the argument.', a: 'thereby', why: 'thereby + فعل ing = و از این راه…', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «او زود رفت و در نتیجه جلسه را از دست داد.» (thereby)', a: 'He left early, thereby missing the meeting.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['The', 'latter', 'option', 'is', 'much', 'safer'], a: 'The latter option is much safer', fa: 'گزینه‌ی دوم بسیار ایمن‌تر است.', skill: 'writing' },
    { t: 'match', pairs: [['moreover', 'علاوه بر این'], ['nevertheless', 'با این حال'], ['thereby', 'و از این راه'], ['the latter', 'مورد دوم'], ['whereas', 'در حالی که']], q: 'واژه و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'Two approaches', text: 'Some schools invest in digital tools; others prefer smaller classes. The former approach is cheaper, whereas the latter often produces stronger results. Nevertheless, neither method works without trained teachers. Moreover, schools that combine both tend to succeed, thereby creating a model that others can follow.', fa: 'بعضی مدرسه‌ها در ابزار دیجیتال سرمایه‌گذاری می‌کنند؛ بعضی کلاس‌های کوچک‌تر را ترجیح می‌دهند. رویکرد اول ارزان‌تر است، در حالی که دومی غالباً نتایج قوی‌تری می‌دهد. با این حال، هیچ‌کدام بدون معلم آموزش‌دیده کار نمی‌کند. علاوه بر این، مدرسه‌هایی که هر دو را ترکیب می‌کنند موفق‌ترند و از این راه الگویی می‌سازند که دیگران می‌توانند دنبال کنند.', questions: [
      { q: 'Which approach is cheaper?', opts: ['The former (digital tools)', 'The latter (small classes)', 'Neither'], a: 0 },
      { q: 'What do successful schools do?', opts: ['Combine both methods', 'Avoid technology', 'Hire fewer teachers'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Linking ideas', lines: [
      { who: 'Tutor', en: 'Why did you use “thereby” here?', fa: 'چرا این‌جا از «thereby» استفاده کردی؟' },
      { who: 'Student', en: 'To show the result of the action in one clause.', fa: 'تا نتیجه‌ی کار را در یک جمله نشان دهم.' },
      { who: 'Tutor', en: 'Good. But “this” is vague in your next sentence.', fa: 'خوب است. ولی «this» در جمله‌ی بعدی مبهم است.' },
      { who: 'Student', en: 'I’ll replace it with “this change”.', fa: 'جایش می‌نویسم «this change».' }
    ], role: 0, skill: 'speaking' },
    { t: 'speakq', q: 'Explain a cause and its result using “thereby” and “moreover”.', qFa: 'یک علت و نتیجه را با «thereby» و «moreover» توضیح بده.', model: 'Many people work from home, thereby saving two hours of travel each day. Moreover, they often cook at home, which improves their diet. Nevertheless, some feel isolated.', modelFa: 'خیلی‌ها از خانه کار می‌کنند و از این راه روزی دو ساعت رفت‌وآمد صرفه‌جویی می‌کنند. علاوه بر این، بیشتر در خانه غذا می‌پزند که تغذیه‌شان را بهتر می‌کند. با این حال، بعضی احساس تنهایی می‌کنند.', skill: 'speaking' },
    { t: 'write', prompt: 'دو جمله بنویس و با «whereas» و «nevertheless» دو ایده را به هم پیوند بده.', minWords: 20, keywords: ['whereas', 'nevertheless'], model: 'Online courses are flexible, whereas classroom courses offer direct contact. Nevertheless, both can be effective when the teacher gives clear feedback.', modelFa: 'دوره‌های آنلاین انعطاف‌پذیرند، در حالی که کلاس‌های حضوری تماس مستقیم می‌دهند. با این حال، هر دو وقتی معلم بازخورد روشن بدهد می‌توانند مؤثر باشند.', skill: 'writing' }
  ] },

  /* ─────────────────────────── c1-11 ─────────────────────────── */
  { id: 'c1-11', unit: 'c1-u3', steps: [
    { t: 'info', html: '<p>ایمیل و نامه‌ی رسمی ✉️</p><table><tr><th>غیررسمی</th><th>رسمی</th></tr><tr><td>Hi Tom,</td><td>Dear Mr Smith,</td></tr><tr><td>I want to ask…</td><td>I am writing to enquire…</td></tr><tr><td>Can you…?</td><td>I would appreciate it if you could…</td></tr><tr><td>Thanks,</td><td>Yours sincerely,</td></tr></table><p><span class="say" data-say="I am writing to enquire about the position advertised on your website.">I am writing to enquire about the position advertised on your website.</span></p><div class="tip">اگر اسم مخاطب را می‌دانی: Dear Mr Smith / Yours sincerely. اگر نمی‌دانی: Dear Sir or Madam / Yours faithfully.</div>' },
    { t: 'vocab', title: 'زبان نامه‌ی رسمی', items: [
      { w: 'enquire', fa: 'پرس‌وجو کردن', pr: 'in-KWAIR', prFa: 'اینکوایِر', ipa: 'ɪnˈkwaɪə(r)', emoji: '❓' },
      { w: 'regarding', fa: 'درباره‌ی', pr: 'ri-GAR-ding', prFa: 'ریگاردینگ', ipa: 'rɪˈɡɑːdɪŋ', emoji: '📎' },
      { w: 'appreciate', fa: 'قدردان بودن', pr: 'ə-PREE-shee-ayt', prFa: 'اپریشیِیت', ipa: 'əˈpriːʃieɪt', emoji: '🙏' },
      { w: 'attached', fa: 'پیوست', pr: 'ə-TACHT', prFa: 'اَتَچت', ipa: 'əˈtætʃt', emoji: '📄' },
      { w: 'sincerely', fa: 'از صمیم قلب (در پایان نامه)', pr: 'sin-SIR-lee', prFa: 'سینسیرلی', ipa: 'sɪnˈsɪəli', emoji: '✍️' },
      { w: 'convenient', fa: 'مناسب', pr: 'kən-VEE-nee-ənt', prFa: 'کِنوینیِنت', ipa: 'kənˈviːniənt', emoji: '🗓️' }
    ] },
    { t: 'listen', say: 'I am writing to enquire about the position advertised on your website.', q: 'چرا این ایمیل نوشته شده؟', opts: ['برای پرس‌وجو درباره‌ی یک موقعیت شغلی', 'برای شکایت از شرکت', 'برای لغو قرارداد'], a: 0, skill: 'listening' },
    { t: 'choice', show: 'I would ___ it if you could send the form.', q: 'کدام گزینه درست است؟', opts: ['appreciate', 'enjoy', 'thank'], a: 0, why: 'I would appreciate it if… = ممنون می‌شوم اگر…', skill: 'reading' },
    { t: 'fill', text: 'Please find the report ___ to this email.', a: 'attached', why: 'attached to this email = پیوست این ایمیل.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی (رسمی): «در حال نوشتن هستم تا درباره‌ی دوره پرس‌وجو کنم.»', a: 'I am writing to enquire about the course.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['I', 'would', 'appreciate', 'a', 'quick', 'reply'], a: 'I would appreciate a quick reply', fa: 'از پاسخ سریع سپاسگزار می‌شوم.', skill: 'writing' },
    { t: 'match', pairs: [['I am writing to…', 'بدین‌وسیله می‌نویسم تا…'], ['regarding', 'درباره‌ی'], ['I would appreciate…', 'سپاسگزار می‌شوم…'], ['attached', 'پیوست'], ['Yours sincerely', 'با احترام (پایان نامه)']], q: 'عبارت و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'A formal email', text: 'Dear Ms Rahimi, I am writing to enquire about the marketing course advertised on your website. Could you please confirm the starting date and the fee? I would also appreciate it if you could send the timetable. I have attached my CV for your consideration. I look forward to hearing from you. Yours sincerely, Ali Karimi', fa: 'خانم رحیمی محترم، بدین‌وسیله درباره‌ی دوره‌ی بازاریابی که در وب‌سایتتان آگهی شده پرس‌وجو می‌کنم. آیا می‌توانید تاریخ شروع و شهریه را تأیید کنید؟ همچنین سپاسگزار می‌شوم برنامه‌ی زمانی را بفرستید. رزومه‌ام را برای بررسی پیوست کرده‌ام. منتظر پاسخ شما هستم. با احترام، علی کریمی', questions: [
      { q: 'What is attached to the email?', opts: ['A CV', 'An invoice', 'A photo'], a: 0 },
      { q: 'What does the writer ask for?', opts: ['The date, fee and timetable', 'A new job', 'A refund'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Checking an email', lines: [
      { who: 'Sara', en: 'Does my email sound too direct?', fa: 'ایمیلم زیادی مستقیم نیست؟' },
      { who: 'Boss', en: 'A little. Add “I would appreciate it if…”.', fa: 'کمی. اضافه کن «I would appreciate it if…».' },
      { who: 'Sara', en: 'And how should I close it?', fa: 'و چطور تمامش کنم؟' },
      { who: 'Boss', en: '“Yours sincerely” if you know the name.', fa: 'اگر اسم طرف را می‌دانی «Yours sincerely».' }
    ], role: 0, skill: 'speaking' },
    { t: 'speakq', q: 'Write and say the opening two sentences of a formal email asking about a course.', qFa: 'دو جمله‌ی اول یک ایمیل رسمی را بگو که درباره‌ی یک دوره پرس‌وجو می‌کند.', model: 'Dear Sir or Madam, I am writing to enquire about the English course starting in July. I would appreciate it if you could send me the timetable and the fee.', modelFa: 'خانم/آقای محترم، بدین‌وسیله درباره‌ی دوره‌ی انگلیسی که تیرماه شروع می‌شود پرس‌وجو می‌کنم. سپاسگزار می‌شوم برنامه و شهریه را بفرستید.', skill: 'speaking' },
    { t: 'write', prompt: 'یک ایمیل رسمی کوتاه بنویس (۴ جمله) و درباره‌ی یک دوره یا شغل پرس‌وجو کن.', minWords: 35, keywords: ['Dear', 'writing', 'appreciate'], model: 'Dear Mr Ahmadi, I am writing to enquire about the data course advertised on your website. Could you please confirm the starting date and the fee? I would appreciate it if you could also send the timetable. Yours sincerely, Mina Rezaei', modelFa: 'آقای احمدی محترم، بدین‌وسیله درباره‌ی دوره‌ی داده که در وب‌سایتتان آگهی شده پرس‌وجو می‌کنم. لطفاً تاریخ شروع و شهریه را تأیید کنید. سپاسگزار می‌شوم برنامه‌ی زمانی را هم بفرستید. با احترام، مینا رضایی', skill: 'writing' }
  ] },

  /* ─────────────────────────── c1-12 ─────────────────────────── */
  { id: 'c1-12', unit: 'c1-u3', steps: [
    { t: 'info', html: '<p>مقاله‌ی استدلالی 🧱</p><table><tr><th>بخش</th><th>محتوا</th></tr><tr><td>Introduction</td><td>موضوع + تز (thesis)</td></tr><tr><td>Body 1</td><td>دلیل اصلی + شاهد</td></tr><tr><td>Body 2</td><td>مخالفت (concession) + پاسخ</td></tr><tr><td>Conclusion</td><td>جمع‌بندی بدون ایده‌ی تازه</td></tr></table><p><span class="say" data-say="Although remote work saves time, it can weaken team relationships.">Although remote work saves time, it can weaken team relationships.</span></p><div class="tip">در بدنه‌ی دوم اول مخالفت را منصفانه بگو، بعد پاسخ بده؛ این کار مقاله را قوی‌تر می‌کند.</div>' },
    { t: 'vocab', title: 'واژه‌های استدلال', items: [
      { w: 'thesis', fa: 'تز، ادعای اصلی', pr: 'THEE-sis', prFa: 'تیسیس', ipa: 'ˈθiːsɪs', emoji: '🎯' },
      { w: 'concession', fa: 'امتیاز دادن (به مخالف)', pr: 'kən-SESH-ən', prFa: 'کِنسِشن', ipa: 'kənˈseʃn', emoji: '🤝' },
      { w: 'refute', fa: 'رد کردن', pr: 'ri-FYOOT', prFa: 'ریفْیوت', ipa: 'rɪˈfjuːt', emoji: '🚫' },
      { w: 'compelling', fa: 'متقاعدکننده', pr: 'kəm-PEL-ing', prFa: 'کِمپلینگ', ipa: 'kəmˈpelɪŋ', emoji: '💪' },
      { w: 'arguably', fa: 'به‌احتمال قوی', pr: 'AR-gyoo-ə-blee', prFa: 'آرگیوُبلی', ipa: 'ˈɑːɡjuəbli', emoji: '🗣️' },
      { w: 'in conclusion', fa: 'در نتیجه', pr: 'in kən-KLOO-zhən', prFa: 'این کِنکلوشن', ipa: 'ɪn kənˈkluːʒn', emoji: '🏁' }
    ] },
    { t: 'listen', say: 'Although remote work saves time, it can weaken team relationships.', q: 'مخالفت نویسنده با کار دور چیست؟', opts: ['می‌تواند روابط تیمی را ضعیف کند', 'وقت را هدر می‌دهد', 'هزینه را بالا می‌برد'], a: 0, skill: 'listening' },
    { t: 'choice', show: '___ it saves money, the plan has risks.', q: 'کدام گزینه درست است؟', opts: ['Although', 'Because', 'So'], a: 0, why: 'Although + جمله = هرچند.', skill: 'reading' },
    { t: 'fill', text: 'The writer ___ the second argument with clear evidence.', a: 'refutes', why: 'refute = رد کردن با دلیل.', skill: 'writing' },
    { t: 'type', q: 'به انگلیسی: «در نتیجه، مزایا بر معایب می‌چربد.»', a: 'In conclusion, the advantages outweigh the disadvantages.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['The', 'evidence', 'for', 'this', 'claim', 'is', 'compelling'], a: 'The evidence for this claim is compelling', fa: 'شواهد این ادعا متقاعدکننده است.', skill: 'writing' },
    { t: 'match', pairs: [['thesis', 'ادعای اصلی مقاله'], ['concession', 'پذیرفتن بخشی از حرف مخالف'], ['refute', 'رد کردن با دلیل'], ['compelling', 'متقاعدکننده'], ['arguably', 'به‌احتمال قوی']], q: 'واژه و معنی را وصل کن', skill: 'reading' },
    { t: 'read', title: 'Should city centres ban cars?', text: 'City centres across Europe are banning private cars. The main argument is compelling: cleaner air means fewer health problems. Critics make a fair concession, however, when they point out that small shops may lose customers. Cities such as Oslo refute this by offering free public transport on weekends. Arguably, the real question is not whether to reduce cars, but how quickly and with what support for local business.', fa: 'مرکز شهرهای اروپا خودروهای شخصی را ممنوع می‌کنند. استدلال اصلی متقاعدکننده است: هوای پاک‌تر یعنی مشکلات سلامتی کمتر. با این حال منتقدان امتیاز منصفانه‌ای می‌دهند وقتی می‌گویند مغازه‌های کوچک ممکن است مشتری از دست بدهند. شهرهایی مثل اسلو این را با حمل‌ونقل عمومی رایگان آخر هفته‌ها رد می‌کنند. به‌احتمال قوی، پرسش واقعی این نیست که خودروها کم شوند یا نه، بلکه با چه سرعت و با چه حمایتی از کسب‌وکار محلی.', questions: [
      { q: 'What do critics point out?', opts: ['Small shops may lose customers', 'Air quality will improve', 'Buses are always late'], a: 0 },
      { q: 'How does Oslo answer the criticism?', opts: ['Free public transport at weekends', 'Higher parking fees', 'New shopping malls'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Planning an essay', lines: [
      { who: 'Teacher', en: 'What is your thesis?', fa: 'تز تو چیست؟' },
      { who: 'Student', en: 'Cities should ban cars in the centre.', fa: 'شهرها باید خودرو را در مرکز ممنوع کنند.' },
      { who: 'Teacher', en: 'Good. Now make a concession to critics.', fa: 'خوب است. حالا به منتقدان امتیاز بده.' },
      { who: 'Student', en: 'Small shops may suffer, but free buses can bring customers back.', fa: 'مغازه‌های کوچک ممکن است ضرر کنند، ولی اتوبوس رایگان می‌تواند مشتری را برگرداند.' }
    ], role: 0, skill: 'speaking' },
    { t: 'speakq', q: 'Give a thesis, one supporting reason and one concession about this topic: “University should be free.”', qFa: 'درباره‌ی «دانشگاه باید رایگان باشد» یک تز، یک دلیل و یک امتیاز به مخالف بده.', model: 'University should be free because talent is spread evenly but money is not. Graduates also pay more tax later. Admittedly, governments must find the money, but the long-term return is compelling.', modelFa: 'دانشگاه باید رایگان باشد چون استعداد یکسان تقسیم شده ولی پول نه. دانش‌آموختگان بعداً مالیات بیشتری می‌دهند. می‌پذیرم که دولت‌ها باید پولش را پیدا کنند، ولی بازگشت بلندمدت متقاعدکننده است.', skill: 'speaking' },
    { t: 'write', prompt: 'یک پاراگراف چهار جمله‌ای برای مقاله‌ی استدلالی بنویس: تز، دلیل، امتیاز به مخالف، پاسخ.', minWords: 40, keywords: ['thesis', 'although', 'in conclusion'], model: 'School uniforms should be compulsory. They reduce pressure to buy expensive clothes, which helps poorer families. Although some students say uniforms limit self-expression, most schools allow clubs and sports for that. In conclusion, the benefits outweigh the small cost to personal style.', modelFa: 'یونیفرم مدرسه باید اجباری باشد. فشار خرید لباس گران را کم می‌کند که به خانواده‌های کم‌درآمد کمک می‌کند. هرچند بعضی دانش‌آموزان می‌گویند یونیفرم بیان خود را محدود می‌کند، بیشتر مدرسه‌ها برای آن باشگاه و ورزش دارند. در نتیجه، مزایا از هزینه‌ی کوچکِ سبک شخصی بیشتر است.', skill: 'writing' }
  ] }

  ]);
})();

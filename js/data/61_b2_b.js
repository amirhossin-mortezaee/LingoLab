/* LingoLab â€” B1 lessons: passive, reported speech & modals (b1-15 â€¦ b1-28) */
(function () {
  'use strict';
  const D = window.LL.Data;
  D.addLessons([

  /* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ b1-15 â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  { id: 'b2-15', unit: 'b2-u5', steps: [
    { t: 'info', html: '<p>Ù…Ø¬Ù‡ÙˆÙ„ Ø­Ø§Ù„ (Present Passive) ðŸ­</p><p>ÙˆÙ‚ØªÛŒ <b>Ú©Ù†Ù†Ø¯Ù‡â€ŒÛŒ Ú©Ø§Ø±</b> Ù…Ù‡Ù… Ù†ÛŒØ³Øª ÛŒØ§ Ù…Ø¹Ù„ÙˆÙ… Ù†ÛŒØ³ØªØŒ Ù…ÙØ¹ÙˆÙ„ Ø±Ø§ Ø§ÙˆÙ„ Ø¬Ù…Ù„Ù‡ Ù…ÛŒâ€ŒØ¢ÙˆØ±ÛŒÙ…: <span class="say" data-say="The office is cleaned every morning.">The office is cleaned every morning.</span></p><table><tr><th>Ù…Ø¹Ù„ÙˆÙ…</th><th>Ù…Ø¬Ù‡ÙˆÙ„</th></tr><tr><td>They clean the office.</td><td>The office is cleaned.</td></tr><tr><td>Someone delivers the letters.</td><td>The letters are delivered.</td></tr><tr><td>They teach English here.</td><td>English is taught here.</td></tr></table><div class="tip">Ø³Ø§Ø®ØªØ§Ø±: am / is / are + Ù‚Ø³Ù…Øª Ø³ÙˆÙ… ÙØ¹Ù„ (past participle). Ø§Ú¯Ø± Ú©Ù†Ù†Ø¯Ù‡ Ù…Ù‡Ù… Ø¨Ø§Ø´Ø¯ Ø¨Ø§ by Ù…ÛŒâ€ŒØ¢ÛŒØ¯: This song is loved by children.</div>' },
    { t: 'vocab', title: 'ØªÙˆÙ„ÛŒØ¯ Ùˆ Ø­Ù…Ù„â€ŒÙˆÙ†Ù‚Ù„', items: [
      { w: 'deliver', fa: 'ØªØ­ÙˆÛŒÙ„ Ø¯Ø§Ø¯Ù†', pr: 'di-LIV-er', prFa: 'Ø¯ÛŒÙ„ÛŒÙˆÙØ±', ipa: 'dÉªËˆlÉªvÉ™r', emoji: 'ðŸ“¦' },
      { w: 'repair', fa: 'ØªØ¹Ù…ÛŒØ± Ú©Ø±Ø¯Ù†', pr: 'ri-PAIR', prFa: 'Ø±ÛŒÙ¾ÙØ±', ipa: 'rÉªËˆpeÉ™r', emoji: 'ðŸ”§' },
      { w: 'publish', fa: 'Ù…Ù†ØªØ´Ø± Ú©Ø±Ø¯Ù†', pr: 'PUB-lish', prFa: 'Ù¾Ø§Ø¨Ù„ÛŒØ´', ipa: 'ËˆpÊŒblÉªÊƒ', emoji: 'ðŸ“°' },
      { w: 'employ', fa: 'Ø§Ø³ØªØ®Ø¯Ø§Ù… Ú©Ø±Ø¯Ù†', pr: 'im-PLOY', prFa: 'Ø§ÛŒÙ…Ù¾Ù„ÙˆÛŒ', ipa: 'ÉªmËˆplÉ”Éª', emoji: 'ðŸ‘”' },
      { w: 'manufacture', fa: 'ØªÙˆÙ„ÛŒØ¯ Ú©Ø±Ø¯Ù†', pr: 'man-yuh-FAK-cher', prFa: 'Ù…ÙŽÙ†ÛŒÙˆÙÙŽÚ©Ú†ÙØ±', ipa: 'ËŒmÃ¦njuËˆfÃ¦ktÊƒÉ™r', emoji: 'ðŸ­' },
      { w: 'harvest', fa: 'Ø¨Ø±Ø¯Ø§Ø´Øª Ú©Ø±Ø¯Ù†', pr: 'HAR-vist', prFa: 'Ù‡Ø§Ø±ÙˆÛŒØ³Øª', ipa: 'ËˆhÉ‘ËrvÉªst', emoji: 'ðŸŒ¾' },
      { w: 'translate', fa: 'ØªØ±Ø¬Ù…Ù‡ Ú©Ø±Ø¯Ù†', pr: 'tranz-LAYT', prFa: 'ØªØ±Ù†Ø²Ù„ÛŒØª', ipa: 'trÃ¦nzËˆleÉªt', emoji: 'ðŸŒ' },
      { w: 'export', fa: 'ØµØ§Ø¯Ø± Ú©Ø±Ø¯Ù†', pr: 'ik-SPORT', prFa: 'Ø§ÛŒÚ©Ø³Ù¾ÙˆØ±Øª', ipa: 'ÉªkËˆspÉ”Ërt', emoji: 'ðŸš¢' }
    ] },
    { t: 'listen', say: 'The letters are delivered every morning.', q: 'Ú©Ø¯ÙˆÙ… Ø¬Ù…Ù„Ù‡ Ø±Ùˆ Ø´Ù†ÛŒØ¯ÛŒØŸ', opts: ['The letters are delivered every morning.', 'The letters deliver every morning.', 'The letters are delivering every morning.'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'English is taught in many schools.', q: 'Ú©Ø¯ÙˆÙ… Ø¬Ù…Ù„Ù‡ Ø±Ùˆ Ø´Ù†ÛŒØ¯ÛŒØŸ', opts: ['English is taught in many schools.', 'English teaches in many schools.', 'English is teaching in many schools.'], a: 0, skill: 'listening' },
    { t: 'listenpair', pair: ['written', 'wrote'], a: 0, say: 'written', q: 'Ú©Ø¯ÙˆÙ… Ø±Ùˆ Ø´Ù†ÛŒØ¯ÛŒØŸ', skill: 'listening' },
    { t: 'choice', show: 'The office ___ every morning.', q: 'Ø¬Ø§ÛŒ Ø®Ø§Ù„ÛŒ Ú†ÛŒ Ù…ÛŒâ€ŒØ´Ù‡ØŸ', opts: ['is cleaned', 'cleans', 'is cleaning', 'clean'], a: 0, why: 'Ù…Ø¬Ù‡ÙˆÙ„ Ø­Ø§Ù„: is + Ù‚Ø³Ù…Øª Ø³ÙˆÙ… ÙØ¹Ù„ (cleaned).', skill: 'reading' },
    { t: 'fill', text: 'These cars ___ made in Japan.', a: 'are', why: 'cars Ø¬Ù…Ø¹ Ø§Ø³ØªØŒ Ù¾Ø³ are + made Ù…ÛŒâ€ŒØ¢ÛŒØ¯.', skill: 'writing' },
    { t: 'type', q: 'Ø¨Ù‡ Ø§Ù†Ú¯Ù„ÛŒØ³ÛŒ: Â«Ø§ÛŒÙ† Ú©ØªØ§Ø¨â€ŒÙ‡Ø§ Ø¯Ø± Ø§ÛŒØ±Ø§Ù† Ú†Ø§Ù¾ Ù…ÛŒâ€ŒØ´ÙˆÙ†Ø¯.Â»', a: 'These books are printed in Iran.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['The', 'windows', 'are', 'cleaned', 'every', 'Friday'], a: 'The windows are cleaned every Friday', fa: 'Ù¾Ù†Ø¬Ø±Ù‡â€ŒÙ‡Ø§ Ù‡Ø± Ø¬Ù…Ø¹Ù‡ ØªÙ…ÛŒØ² Ù…ÛŒâ€ŒØ´ÙˆÙ†Ø¯.', skill: 'writing' },
    { t: 'match', pairs: [['is cleaned', 'ØªÙ…ÛŒØ² Ù…ÛŒâ€ŒØ´ÙˆØ¯'], ['are sold', 'ÙØ±ÙˆØ®ØªÙ‡ Ù…ÛŒâ€ŒØ´ÙˆÙ†Ø¯'], ['is taught', 'Ø¯Ø±Ø³ Ø¯Ø§Ø¯Ù‡ Ù…ÛŒâ€ŒØ´ÙˆØ¯'], ['are made', 'Ø³Ø§Ø®ØªÙ‡ Ù…ÛŒâ€ŒØ´ÙˆÙ†Ø¯'], ['is spoken', 'ØµØ­Ø¨Øª Ù…ÛŒâ€ŒØ´ÙˆØ¯']], q: 'Ù…Ø¹Ù†ÛŒ Ù…Ø¬Ù‡ÙˆÙ„ Ø±Ø§ Ù¾ÛŒØ¯Ø§ Ú©Ù†.', skill: 'reading' },
    { t: 'read', title: 'Coffee in Our Town', text: 'Coffee is grown in many hot countries. In our town it is sold in three small shops. The beans are roasted in a factory near the river, and then they are packed in paper bags. Every morning fresh coffee is delivered to the cafes. Tourists often ask where the coffee comes from, and the shopkeepers are always happy to explain. The best coffee is usually bought by people who live in the old part of town. Nobody knows exactly when the first shop opened.', fa: 'Ù‚Ù‡ÙˆÙ‡ Ø¯Ø± Ø¨Ø³ÛŒØ§Ø±ÛŒ Ø§Ø² Ú©Ø´ÙˆØ±Ù‡Ø§ÛŒ Ú¯Ø±Ù…Ø³ÛŒØ±ÛŒ Ú©Ø´ØªÙ‡ Ù…ÛŒâ€ŒØ´ÙˆØ¯. Ø¯Ø± Ø´Ù‡Ø± Ù…Ø§ Ø¢Ù† Ø±Ø§ Ø¯Ø± Ø³Ù‡ Ù…ØºØ§Ø²Ù‡â€ŒÛŒ Ú©ÙˆÚ†Ú© Ù…ÛŒâ€ŒÙØ±ÙˆØ´Ù†Ø¯. Ø¯Ø§Ù†Ù‡â€ŒÙ‡Ø§ Ø¯Ø± Ú©Ø§Ø±Ø®Ø§Ù†Ù‡â€ŒØ§ÛŒ Ù†Ø²Ø¯ÛŒÚ© Ø±ÙˆØ¯Ø®Ø§Ù†Ù‡ Ø¨ÙˆØ¯Ø§Ø¯Ù‡ Ù…ÛŒâ€ŒØ´ÙˆÙ†Ø¯ Ùˆ Ø¨Ø¹Ø¯ Ø¯Ø± Ú©ÛŒØ³Ù‡â€ŒÙ‡Ø§ÛŒ Ú©Ø§ØºØ°ÛŒ Ø¨Ø³ØªÙ‡â€ŒØ¨Ù†Ø¯ÛŒ Ù…ÛŒâ€ŒØ´ÙˆÙ†Ø¯. Ù‡Ø± ØµØ¨Ø­ Ù‚Ù‡ÙˆÙ‡â€ŒÛŒ ØªØ§Ø²Ù‡ Ø¨Ù‡ Ú©Ø§ÙÙ‡â€ŒÙ‡Ø§ ØªØ­ÙˆÛŒÙ„ Ø¯Ø§Ø¯Ù‡ Ù…ÛŒâ€ŒØ´ÙˆØ¯. Ú¯Ø±Ø¯Ø´Ú¯Ø±Ù‡Ø§ Ø§ØºÙ„Ø¨ Ù…ÛŒâ€ŒÙ¾Ø±Ø³Ù†Ø¯ Ù‚Ù‡ÙˆÙ‡ Ø§Ø² Ú©Ø¬Ø§ Ù…ÛŒâ€ŒØ¢ÛŒØ¯ Ùˆ Ù…ØºØ§Ø²Ù‡â€ŒØ¯Ø§Ø±Ù‡Ø§ Ù‡Ù…ÛŒØ´Ù‡ Ø¨Ø§ Ø®ÙˆØ´Ø­Ø§Ù„ÛŒ ØªÙˆØ¶ÛŒØ­ Ù…ÛŒâ€ŒØ¯Ù‡Ù†Ø¯. Ø¨Ù‡ØªØ±ÛŒÙ† Ù‚Ù‡ÙˆÙ‡ Ø±Ø§ Ù…Ø¹Ù…ÙˆÙ„Ø§Ù‹ Ú©Ø³Ø§Ù†ÛŒ Ù…ÛŒâ€ŒØ®Ø±Ù†Ø¯ Ú©Ù‡ Ø¯Ø± Ø¨Ø®Ø´ Ù‚Ø¯ÛŒÙ…ÛŒ Ø´Ù‡Ø± Ø²Ù†Ø¯Ú¯ÛŒ Ù…ÛŒâ€ŒÚ©Ù†Ù†Ø¯. Ù‡ÛŒÚ†â€ŒÚ©Ø³ Ø¯Ù‚ÛŒÙ‚Ø§Ù‹ Ù†Ù…ÛŒâ€ŒØ¯Ø§Ù†Ø¯ Ø§ÙˆÙ„ÛŒÙ† Ù…ØºØ§Ø²Ù‡ Ú©ÙÛŒ Ø¨Ø§Ø² Ø´Ø¯.', questions: [
      { q: 'Where are the beans roasted?', opts: ['In a factory near the river', 'In the small shops', 'In the cafes'], a: 0 },
      { q: 'How often is fresh coffee delivered to the cafes?', opts: ['Every morning', 'Every evening', 'Once a week'], a: 0 },
      { q: 'Who usually buys the best coffee?', opts: ['People in the old part of town', 'Tourists', 'The shopkeepers'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'The new library', lines: [
      { who: 'Niloo', en: 'Is the new library finished?', fa: 'Ú©ØªØ§Ø¨Ø®Ø§Ù†Ù‡â€ŒÛŒ Ø¬Ø¯ÛŒØ¯ ØªÙ…Ø§Ù… Ø´Ø¯Ù‡ØŸ' },
      { who: 'Reza', en: 'Almost. The last windows are installed this week.', fa: 'ØªÙ‚Ø±ÛŒØ¨Ø§Ù‹. Ù¾Ù†Ø¬Ø±Ù‡â€ŒÙ‡Ø§ÛŒ Ø¢Ø®Ø± Ø§ÛŒÙ† Ù‡ÙØªÙ‡ Ù†ØµØ¨ Ù…ÛŒâ€ŒØ´ÙˆÙ†Ø¯.' },
      { who: 'Niloo', en: 'Are the old books moved too?', fa: 'Ú©ØªØ§Ø¨â€ŒÙ‡Ø§ÛŒ Ù‚Ø¯ÛŒÙ…ÛŒ Ù‡Ù… Ù…Ù†ØªÙ‚Ù„ Ù…ÛŒâ€ŒØ´ÙˆÙ†Ø¯ØŸ' },
      { who: 'Reza', en: 'Yes, they are cleaned and sorted first.', fa: 'Ø¨Ù„Ù‡ØŒ Ø§ÙˆÙ„ ØªÙ…ÛŒØ² Ùˆ Ù…Ø±ØªØ¨ Ù…ÛŒâ€ŒØ´ÙˆÙ†Ø¯.' },
      { who: 'Niloo', en: 'Great. And is a cafe built inside?', fa: 'Ø¹Ø§Ù„ÛŒ. Ø¯Ø§Ø®Ù„Ø´ Ú©Ø§ÙÙ‡ Ù‡Ù… Ø³Ø§Ø®ØªÙ‡ Ù…ÛŒâ€ŒØ´ÙˆØ¯ØŸ' },
      { who: 'Reza', en: 'Yes, a small cafe is built next to the entrance.', fa: 'Ø¨Ù„Ù‡ØŒ ÛŒÚ© Ú©Ø§ÙÙ‡â€ŒÛŒ Ú©ÙˆÚ†Ú© Ú©Ù†Ø§Ø± ÙˆØ±ÙˆØ¯ÛŒ Ø³Ø§Ø®ØªÙ‡ Ù…ÛŒâ€ŒØ´ÙˆØ¯.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'Where is your language spoken?', qFa: 'Ø²Ø¨Ø§Ù† ØªÙˆ Ú©Ø¬Ø§ ØµØ­Ø¨Øª Ù…ÛŒâ€ŒØ´ÙˆØ¯ØŸ', model: 'Persian is spoken in Iran, and it is also spoken by many people around the world.', modelFa: 'ÙØ§Ø±Ø³ÛŒ Ø¯Ø± Ø§ÛŒØ±Ø§Ù† ØµØ­Ø¨Øª Ù…ÛŒâ€ŒØ´ÙˆØ¯ Ùˆ Ø¨Ø³ÛŒØ§Ø±ÛŒ Ø§Ø² Ù…Ø±Ø¯Ù… Ø¬Ù‡Ø§Ù† Ù‡Ù… Ø¢Ù† Ø±Ø§ ØµØ­Ø¨Øª Ù…ÛŒâ€ŒÚ©Ù†Ù†Ø¯.', skill: 'speaking' },
    { t: 'write', prompt: 'Ø¯Ø±Ø¨Ø§Ø±Ù‡â€ŒÛŒ ÛŒÚ© Ù…Ø­ØµÙˆÙ„ ÛŒØ§ ØºØ°Ø§ÛŒ Ù…Ø¹Ø±ÙˆÙ Ø´Ù‡Ø±Øª Ø³Ù‡ Ø¬Ù…Ù„Ù‡ Ø¨Ø§ Ù…Ø¬Ù‡ÙˆÙ„ Ø¨Ù†ÙˆÛŒØ³ (is made / are grown / is sold).', minWords: 20, keywords: ['is made', 'are grown', 'is sold'], model: 'Saffron is grown in the east of Iran. It is picked by hand in autumn and then it is dried carefully. The best saffron is sold in small glass boxes.', modelFa: 'Ø²Ø¹ÙØ±Ø§Ù† Ø¯Ø± Ø´Ø±Ù‚ Ø§ÛŒØ±Ø§Ù† Ú©Ø´Øª Ù…ÛŒâ€ŒØ´ÙˆØ¯. Ø¯Ø± Ù¾Ø§ÛŒÛŒØ² Ø¨Ø§ Ø¯Ø³Øª Ú†ÛŒØ¯Ù‡ Ùˆ Ø¨Ø¹Ø¯ Ø¨Ø§ Ø¯Ù‚Øª Ø®Ø´Ú© Ù…ÛŒâ€ŒØ´ÙˆØ¯. Ø¨Ù‡ØªØ±ÛŒÙ† Ø²Ø¹ÙØ±Ø§Ù† Ø¯Ø± Ø¬Ø¹Ø¨Ù‡â€ŒÙ‡Ø§ÛŒ Ø´ÛŒØ´Ù‡â€ŒØ§ÛŒ Ú©ÙˆÚ†Ú© ÙØ±ÙˆØ®ØªÙ‡ Ù…ÛŒâ€ŒØ´ÙˆØ¯.', skill: 'writing' }
  ] },

  /* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ b1-16 â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  { id: 'b2-16', unit: 'b2-u5', steps: [
    { t: 'info', html: '<p>Ù…Ø¬Ù‡ÙˆÙ„ Ú¯Ø°Ø´ØªÙ‡ Ùˆ Ø¢ÛŒÙ†Ø¯Ù‡ ðŸ—ï¸</p><p>Ú¯Ø°Ø´ØªÙ‡: <span class="say" data-say="The bridge was built in 1998.">The bridge was built in 1998.</span> Â· Ø¢ÛŒÙ†Ø¯Ù‡: <span class="say" data-say="The results will be announced tomorrow.">The results will be announced tomorrow.</span></p><table><tr><th>Ø²Ù…Ø§Ù†</th><th>Ø³Ø§Ø®ØªØ§Ø±</th><th>Ù…Ø«Ø§Ù„</th></tr><tr><td>Ú¯Ø°Ø´ØªÙ‡</td><td>was / were + pp</td><td>The letter was sent.</td></tr><tr><td>Ø¢ÛŒÙ†Ø¯Ù‡</td><td>will be + pp</td><td>The letter will be sent.</td></tr><tr><td>Ú¯Ø°Ø´ØªÙ‡â€ŒÛŒ Ú©Ø§Ù…Ù„</td><td>had been + pp</td><td>The letter had been sent.</td></tr></table><div class="tip">ÙÙ‚Ø· ÙØ¹Ù„ be ØªØºÛŒÛŒØ± Ù…ÛŒâ€ŒÚ©Ù†Ø¯Ø› Ù‚Ø³Ù…Øª Ø³ÙˆÙ… ÙØ¹Ù„ Ù‡Ù…ÛŒØ´Ù‡ Ø«Ø§Ø¨Øª Ù…ÛŒâ€ŒÙ…Ø§Ù†Ø¯: is built Â· was built Â· will be built.</div>' },
    { t: 'vocab', title: 'Ø³Ø§Ø®ØªÙ† Ùˆ Ú©Ø´Ù Ú©Ø±Ø¯Ù†', items: [
      { w: 'invent', fa: 'Ø§Ø®ØªØ±Ø§Ø¹ Ú©Ø±Ø¯Ù†', pr: 'in-VENT', prFa: 'Ø§ÛŒÙ†ÙˆÙÙ†Øª', ipa: 'ÉªnËˆvent', emoji: 'ðŸ’¡' },
      { w: 'discover', fa: 'Ú©Ø´Ù Ú©Ø±Ø¯Ù†', pr: 'dis-KUH-ver', prFa: 'Ø¯ÛŒØ³Ú©Ø§ÙˆÙØ±', ipa: 'dÉªËˆskÊŒvÉ™r', emoji: 'ðŸ”­' },
      { w: 'destroy', fa: 'Ù†Ø§Ø¨ÙˆØ¯ Ú©Ø±Ø¯Ù†', pr: 'di-STROY', prFa: 'Ø¯ÛŒØ³ØªØ±Ð¾Ð¹', ipa: 'dÉªËˆstrÉ”Éª', emoji: 'ðŸ’¥' },
      { w: 'construct', fa: 'Ø³Ø§Ø®ØªÙ†', pr: 'kuhn-STRUKT', prFa: 'Ú©ÙÙ†Ø³ØªØ±Ø§Ú©Øª', ipa: 'kÉ™nËˆstrÊŒkt', emoji: 'ðŸ—ï¸' },
      { w: 'announce', fa: 'Ø§Ø¹Ù„Ø§Ù… Ú©Ø±Ø¯Ù†', pr: 'uh-NOUNS', prFa: 'Ø§ÙÙ†Ø§ÙˆÙ†Ø³', ipa: 'É™ËˆnaÊŠns', emoji: 'ðŸ“¢' },
      { w: 'complete', fa: 'ØªÚ©Ù…ÛŒÙ„ Ú©Ø±Ø¯Ù†', pr: 'kuhm-PLEET', prFa: 'Ú©ÙÙ…Ù¾Ù„ÛŒØª', ipa: 'kÉ™mËˆpliËt', emoji: 'âœ…' },
      { w: 'postpone', fa: 'Ø¨Ù‡ ØªØ¹ÙˆÛŒÙ‚ Ø§Ù†Ø¯Ø§Ø®ØªÙ†', pr: 'pohst-POHN', prFa: 'Ù¾ÙˆØ³ØªÙ¾ÙˆÙ†', ipa: 'pÉ™ËˆspoÊŠn', emoji: 'â³' },
      { w: 'rebuild', fa: 'Ø¨Ø§Ø²Ø³Ø§Ø²ÛŒ Ú©Ø±Ø¯Ù†', pr: 'ree-BILD', prFa: 'Ø±ÛŒØ¨ÛŒØ¯Ù„', ipa: 'ËŒriËËˆbÉªld', emoji: 'ðŸ§±' }
    ] },
    { t: 'listen', say: 'The bridge was built in 1998.', q: 'Ú©Ø¯ÙˆÙ… Ø¬Ù…Ù„Ù‡ Ø±Ùˆ Ø´Ù†ÛŒØ¯ÛŒØŸ', opts: ['The bridge was built in 1998.', 'The bridge was building in 1998.', 'The bridge built in 1998.'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'The results will be announced tomorrow.', q: 'Ú©Ø¯ÙˆÙ… Ø¬Ù…Ù„Ù‡ Ø±Ùˆ Ø´Ù†ÛŒØ¯ÛŒØŸ', opts: ['The results will be announced tomorrow.', 'The results will announce tomorrow.', 'The results are announced tomorrow.'], a: 0, skill: 'listening' },
    { t: 'listenpair', pair: ['built', 'build'], a: 0, say: 'built', q: 'Ú©Ø¯ÙˆÙ… Ø±Ùˆ Ø´Ù†ÛŒØ¯ÛŒØŸ', skill: 'listening' },
    { t: 'choice', show: 'The new hospital ___ next year.', q: 'Ø¬Ø§ÛŒ Ø®Ø§Ù„ÛŒ Ú†ÛŒ Ù…ÛŒâ€ŒØ´Ù‡ØŸ', opts: ['will be opened', 'will opened', 'will be open', 'will opening'], a: 0, why: 'Ø¢ÛŒÙ†Ø¯Ù‡â€ŒÛŒ Ù…Ø¬Ù‡ÙˆÙ„: will be + opened.', skill: 'reading' },
    { t: 'fill', text: 'This house ___ built in 1920.', a: 'was', why: 'Ú¯Ø°Ø´ØªÙ‡â€ŒÛŒ Ù…Ø¬Ù‡ÙˆÙ„ Ø¨Ø±Ø§ÛŒ ÛŒÚ© Ø®Ø§Ù†Ù‡: was built.', skill: 'writing' },
    { t: 'type', q: 'Ø¨Ù‡ Ø§Ù†Ú¯Ù„ÛŒØ³ÛŒ: Â«Ø§ÛŒÙ† Ù…Ø¯Ø±Ø³Ù‡ Ø¯Ø± Ø³Ø§Ù„ Û±Û¹Û·Û° Ø³Ø§Ø®ØªÙ‡ Ø´Ø¯.Â»', a: 'This school was built in 1970.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['The', 'new', 'hospital', 'will', 'be', 'opened', 'next', 'month'], a: 'The new hospital will be opened next month', fa: 'Ø¨ÛŒÙ…Ø§Ø±Ø³ØªØ§Ù† Ø¬Ø¯ÛŒØ¯ Ù…Ø§Ù‡ Ø¢ÛŒÙ†Ø¯Ù‡ Ø§ÙØªØªØ§Ø­ Ø®ÙˆØ§Ù‡Ø¯ Ø´Ø¯.', skill: 'writing' },
    { t: 'match', pairs: [['was built', 'Ø³Ø§Ø®ØªÙ‡ Ø´Ø¯'], ['will be sold', 'ÙØ±ÙˆØ®ØªÙ‡ Ø®ÙˆØ§Ù‡Ø¯ Ø´Ø¯'], ['were destroyed', 'Ù†Ø§Ø¨ÙˆØ¯ Ø´Ø¯Ù†Ø¯'], ['is going to be rebuilt', 'Ù‚Ø±Ø§Ø± Ø§Ø³Øª Ø¨Ø§Ø²Ø³Ø§Ø²ÛŒ Ø´ÙˆØ¯']], q: 'Ù…Ø¹Ù†ÛŒ Ø±Ø§ ÙˆØµÙ„ Ú©Ù†.', skill: 'reading' },
    { t: 'read', title: 'The Old Cinema', text: 'The old cinema on Main Street was built in 1952. For many years films were shown there every night, and tickets were sold at a small window near the door. In 2005 the building was damaged by a fire, and it was closed for a long time. Last year a group of young artists bought it. The inside is going to be repaired this summer, and the first new film will be shown in October. A small cafe will be opened next to the hall. Everyone in the town is excited.', fa: 'Ø³ÛŒÙ†Ù…Ø§ÛŒ Ù‚Ø¯ÛŒÙ…ÛŒ Ø®ÛŒØ§Ø¨Ø§Ù† Ø§ØµÙ„ÛŒ Ø¯Ø± Ø³Ø§Ù„ Û±Û¹ÛµÛ² Ø³Ø§Ø®ØªÙ‡ Ø´Ø¯. Ø³Ø§Ù„â€ŒÙ‡Ø§ Ù‡Ø± Ø´Ø¨ ÙÛŒÙ„Ù…â€ŒÙ‡Ø§ Ø¢Ù†Ø¬Ø§ Ù†Ù…Ø§ÛŒØ´ Ø¯Ø§Ø¯Ù‡ Ù…ÛŒâ€ŒØ´Ø¯ Ùˆ Ø¨Ù„ÛŒØªâ€ŒÙ‡Ø§ Ø¯Ø± Ù¾Ù†Ø¬Ø±Ù‡â€ŒÛŒ Ú©ÙˆÚ†Ú©ÛŒ Ú©Ù†Ø§Ø± Ø¯Ø± ÙØ±ÙˆØ®ØªÙ‡ Ù…ÛŒâ€ŒØ´Ø¯. Ø¯Ø± Ø³Ø§Ù„ Û²Û°Û°Ûµ Ø³Ø§Ø®ØªÙ…Ø§Ù† Ø¯Ø± Ø¢ØªØ´ Ø¢Ø³ÛŒØ¨ Ø¯ÛŒØ¯ Ùˆ Ù…Ø¯Øª Ø²ÛŒØ§Ø¯ÛŒ Ø¨Ø³ØªÙ‡ Ø¨ÙˆØ¯. Ø³Ø§Ù„ Ú¯Ø°Ø´ØªÙ‡ Ú¯Ø±ÙˆÙ‡ÛŒ Ø§Ø² Ù‡Ù†Ø±Ù…Ù†Ø¯Ø§Ù† Ø¬ÙˆØ§Ù† Ø¢Ù† Ø±Ø§ Ø®Ø±ÛŒØ¯Ù†Ø¯. Ù‚Ø±Ø§Ø± Ø§Ø³Øª ØªØ§Ø¨Ø³ØªØ§Ù† Ø§Ù…Ø³Ø§Ù„ Ø¯Ø§Ø®Ù„Ø´ Ø¨Ø§Ø²Ø³Ø§Ø²ÛŒ Ø´ÙˆØ¯ Ùˆ Ø§ÙˆÙ„ÛŒÙ† ÙÛŒÙ„Ù… Ø¬Ø¯ÛŒØ¯ Ø§Ú©ØªØ¨Ø± Ù†Ù…Ø§ÛŒØ´ Ø¯Ø§Ø¯Ù‡ Ø´ÙˆØ¯. Ú©Ø§ÙÙ‡â€ŒÛŒ Ú©ÙˆÚ†Ú©ÛŒ Ù‡Ù… Ú©Ù†Ø§Ø± Ø³Ø§Ù„Ù† Ø§ÙØªØªØ§Ø­ Ø®ÙˆØ§Ù‡Ø¯ Ø´Ø¯. Ù‡Ù…Ù‡â€ŒÛŒ Ø´Ù‡Ø± Ù‡ÛŒØ¬Ø§Ù†â€ŒØ²Ø¯Ù‡â€ŒØ§Ù†Ø¯.', questions: [
      { q: 'When was the cinema built?', opts: ['In 1952', 'In 2005', 'Last year'], a: 0 },
      { q: 'What happened in 2005?', opts: ['It was damaged by a fire', 'It was sold to artists', 'It was rebuilt'], a: 0 },
      { q: 'When will the first new film be shown?', opts: ['In October', 'In summer', 'Next year'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'A school trip', lines: [
      { who: 'Mina', en: 'Was the museum built before the war?', fa: 'Ù…ÙˆØ²Ù‡ Ù‚Ø¨Ù„ Ø§Ø² Ø¬Ù†Ú¯ Ø³Ø§Ø®ØªÙ‡ Ø´Ø¯ØŸ' },
      { who: 'Omid', en: 'Yes, it was built in 1930, but it was rebuilt later.', fa: 'Ø¨Ù„Ù‡ØŒ Ø¯Ø± Û±Û¹Û³Û° Ø³Ø§Ø®ØªÙ‡ Ø´Ø¯ØŒ ÙˆÙ„ÛŒ Ø¨Ø¹Ø¯Ø§Ù‹ Ø¨Ø§Ø²Ø³Ø§Ø²ÛŒ Ø´Ø¯.' },
      { who: 'Mina', en: 'Will our tickets be checked at the entrance?', fa: 'Ø¨Ù„ÛŒØªâ€ŒÙ‡Ø§ÛŒÙ…Ø§Ù† Ø¯Ù… ÙˆØ±ÙˆØ¯ÛŒ Ø¨Ø±Ø±Ø³ÛŒ Ù…ÛŒâ€ŒØ´ÙˆØ¯ØŸ' },
      { who: 'Omid', en: 'I think they will be checked by the teacher.', fa: 'ÙÚ©Ø± Ù…ÛŒâ€ŒÚ©Ù†Ù… Ù…Ø¹Ù„Ù… Ø¨Ø±Ø±Ø³ÛŒâ€ŒØ´Ø§Ù† Ú©Ù†Ø¯.' },
      { who: 'Mina', en: 'Good. Was the trip announced to our parents?', fa: 'Ø®ÙˆØ¨Ù‡. Ø³ÙØ± Ø¨Ù‡ ÙˆØ§Ù„Ø¯ÛŒÙ†Ù…Ø§Ù† Ø§Ø¹Ù„Ø§Ù… Ø´Ø¯ØŸ' },
      { who: 'Omid', en: 'Yes, a letter was sent home last week.', fa: 'Ø¨Ù„Ù‡ØŒ Ù‡ÙØªÙ‡â€ŒÛŒ Ù¾ÛŒØ´ Ù†Ø§Ù…Ù‡â€ŒØ§ÛŒ Ø¨Ù‡ Ø®Ø§Ù†Ù‡ ÙØ±Ø³ØªØ§Ø¯Ù‡ Ø´Ø¯.' }
    ], role: 2, skill: 'speaking' },
    { t: 'speakq', q: 'When was your school built?', qFa: 'Ù…Ø¯Ø±Ø³Ù‡â€ŒØ§Øª Ú©ÙÛŒ Ø³Ø§Ø®ØªÙ‡ Ø´Ø¯ØŸ', model: 'My school was built about thirty years ago. A new sports hall will be opened next year.', modelFa: 'Ù…Ø¯Ø±Ø³Ù‡â€ŒÛŒ Ù…Ù† Ø­Ø¯ÙˆØ¯ Ø³ÛŒ Ø³Ø§Ù„ Ù¾ÛŒØ´ Ø³Ø§Ø®ØªÙ‡ Ø´Ø¯. Ø³Ø§Ù„ Ø¢ÛŒÙ†Ø¯Ù‡ ÛŒÚ© Ø³Ø§Ù„Ù† ÙˆØ±Ø²Ø´ÛŒ Ø¬Ø¯ÛŒØ¯ Ø§ÙØªØªØ§Ø­ Ø®ÙˆØ§Ù‡Ø¯ Ø´Ø¯.', skill: 'speaking' },
    { t: 'write', prompt: 'Ø¯Ø±Ø¨Ø§Ø±Ù‡â€ŒÛŒ ÛŒÚ© Ø³Ø§Ø®ØªÙ…Ø§Ù† Ù‚Ø¯ÛŒÙ…ÛŒ Ø¯Ø± Ø´Ù‡Ø±Øª Ø¨Ù†ÙˆÛŒØ³: Ú©ÙÛŒ Ø³Ø§Ø®ØªÙ‡ Ø´Ø¯ØŒ Ú†Ù‡ Ø´Ø¯ Ùˆ Ø¯Ø± Ø¢ÛŒÙ†Ø¯Ù‡ Ú†Ù‡ Ø®ÙˆØ§Ù‡Ø¯ Ø´Ø¯.', minWords: 25, keywords: ['was built', 'was damaged', 'will be'], model: 'The old post office was built in 1940. It was damaged in an earthquake and then it was closed for years. Next spring it will be repaired and it will be opened as a small museum.', modelFa: 'Ø§Ø¯Ø§Ø±Ù‡â€ŒÛŒ Ù¾Ø³Øª Ù‚Ø¯ÛŒÙ…ÛŒ Ø¯Ø± Ø³Ø§Ù„ Û±Û¹Û´Û° Ø³Ø§Ø®ØªÙ‡ Ø´Ø¯. Ø¯Ø± Ø²Ù„Ø²Ù„Ù‡ Ø¢Ø³ÛŒØ¨ Ø¯ÛŒØ¯ Ùˆ Ø¨Ø¹Ø¯ Ø³Ø§Ù„â€ŒÙ‡Ø§ Ø¨Ø³ØªÙ‡ Ø¨ÙˆØ¯. Ø¨Ù‡Ø§Ø± Ø¢ÛŒÙ†Ø¯Ù‡ ØªØ¹Ù…ÛŒØ± Ù…ÛŒâ€ŒØ´ÙˆØ¯ Ùˆ Ø¨Ù‡â€ŒØ¹Ù†ÙˆØ§Ù† Ù…ÙˆØ²Ù‡â€ŒÛŒ Ú©ÙˆÚ†Ú©ÛŒ Ø¨Ø§Ø² Ø®ÙˆØ§Ù‡Ø¯ Ø´Ø¯.', skill: 'writing' }
  ] },

  /* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ b1-17 â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  { id: 'b2-17', unit: 'b2-u5', steps: [
    { t: 'info', html: '<p>Ù…Ø¬Ù‡ÙˆÙ„ Ø¨Ø§ Ù…ÙØ¯Ø§Ù„â€ŒÙ‡Ø§ ðŸ”</p><p>Ø³Ø§Ø®ØªØ§Ø±: Ù…ÙØ¯Ø§Ù„ + be + Ù‚Ø³Ù…Øª Ø³ÙˆÙ… ÙØ¹Ù„. <span class="say" data-say="This door must be kept closed.">This door must be kept closed.</span></p><table><tr><th>Ù…ÙØ¯Ø§Ù„</th><th>Ù…Ø¬Ù‡ÙˆÙ„</th><th>Ù…Ø«Ø§Ù„</th></tr><tr><td>can</td><td>can be + pp</td><td>The room can be booked.</td></tr><tr><td>must</td><td>must be + pp</td><td>The form must be signed.</td></tr><tr><td>should</td><td>should be + pp</td><td>The rules should be followed.</td></tr><tr><td>might</td><td>might be + pp</td><td>The flight might be delayed.</td></tr></table><div class="tip">Ø¨Ø¹Ø¯ Ø§Ø² Ù…ÙØ¯Ø§Ù„ Ù‡Ù…ÛŒØ´Ù‡ ÙØ¹Ù„ <b>Ø³Ø§Ø¯Ù‡</b> be Ù…ÛŒâ€ŒØ¢ÛŒØ¯ØŒ Ù†Ù‡ is ÛŒØ§ was: must <b>be</b> kept.</div>' },
    { t: 'vocab', title: 'Ù‚Ø§Ù†ÙˆÙ† Ùˆ Ù…Ù‚Ø±Ø±Ø§Øª', items: [
      { w: 'require', fa: 'Ù†ÛŒØ§Ø² Ø¯Ø§Ø´ØªÙ† / Ø§Ù„Ø²Ø§Ù… Ú©Ø±Ø¯Ù†', pr: 'ri-KWAIR', prFa: 'Ø±ÛŒÚ©ÙˆØ§ÛŒØ±', ipa: 'rÉªËˆkwaÉªÉ™r', emoji: 'ðŸ“‹' },
      { w: 'permit', fa: 'Ø§Ø¬Ø§Ø²Ù‡ Ø¯Ø§Ø¯Ù†', pr: 'per-MIT', prFa: 'Ù¾ÙØ±Ù…ÛŒØª', ipa: 'pÉ™rËˆmÉªt', emoji: 'âœ…' },
      { w: 'forbid', fa: 'Ù…Ù…Ù†ÙˆØ¹ Ú©Ø±Ø¯Ù†', pr: 'for-BID', prFa: 'ÙÙØ±Ø¨ÛŒØ¯', ipa: 'fÉ™rËˆbÉªd', emoji: 'ðŸš«' },
      { w: 'protect', fa: 'Ù…Ø­Ø§ÙØ¸Øª Ú©Ø±Ø¯Ù†', pr: 'pruh-TEKT', prFa: 'Ù¾ÙØ±ØªÙÚ©Øª', ipa: 'prÉ™Ëˆtekt', emoji: 'ðŸ›¡ï¸' },
      { w: 'handle', fa: 'Ø¬Ø§Ø¨Ù‡â€ŒØ¬Ø§ Ú©Ø±Ø¯Ù† / Ø±Ø³ÛŒØ¯Ú¯ÛŒ Ú©Ø±Ø¯Ù†', pr: 'HAN-dl', prFa: 'Ù‡Ù†Ø¯Ù„', ipa: 'ËˆhÃ¦ndl', emoji: 'ðŸ¤²' },
      { w: 'recycle', fa: 'Ø¨Ø§Ø²ÛŒØ§ÙØª Ú©Ø±Ø¯Ù†', pr: 'ree-SAI-kl', prFa: 'Ø±ÛŒØ³Ø§ÛŒÚ©Ù„', ipa: 'ËŒriËËˆsaÉªkl', emoji: 'â™»ï¸' },
      { w: 'install', fa: 'Ù†ØµØ¨ Ú©Ø±Ø¯Ù†', pr: 'in-STAWL', prFa: 'Ø§ÛŒÙ†Ø³ØªØ§Ù„', ipa: 'ÉªnËˆstÉ”Ël', emoji: 'ðŸ”Œ' },
      { w: 'lock', fa: 'Ù‚ÙÙ„ Ú©Ø±Ø¯Ù†', pr: 'lok', prFa: 'Ù„Ø§Ú©', ipa: 'lÉ’k', emoji: 'ðŸ”’' }
    ] },
    { t: 'listen', say: 'This door must be kept closed.', q: 'Ú©Ø¯ÙˆÙ… Ø¬Ù…Ù„Ù‡ Ø±Ùˆ Ø´Ù†ÛŒØ¯ÛŒØŸ', opts: ['This door must be kept closed.', 'This door must keep closed.', 'This door must be keeping closed.'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'Old batteries can be recycled at this shop.', q: 'Ú©Ø¯ÙˆÙ… Ø¬Ù…Ù„Ù‡ Ø±Ùˆ Ø´Ù†ÛŒØ¯ÛŒØŸ', opts: ['Old batteries can be recycled at this shop.', 'Old batteries can recycle at this shop.', 'Old batteries can recycling at this shop.'], a: 0, skill: 'listening' },
    { t: 'listenpair', pair: ['allowed', 'aloud'], a: 0, say: 'allowed', q: 'Ú©Ø¯ÙˆÙ… Ø±Ùˆ Ø´Ù†ÛŒØ¯ÛŒØŸ', skill: 'listening' },
    { t: 'choice', show: 'The form ___ signed by both parents.', q: 'Ø¬Ø§ÛŒ Ø®Ø§Ù„ÛŒ Ú†ÛŒ Ù…ÛŒâ€ŒØ´Ù‡ØŸ', opts: ['must be', 'must', 'must to be', 'must been'], a: 0, why: 'Ù…Ø¬Ù‡ÙˆÙ„ Ø¨Ø§ Ù…ÙØ¯Ø§Ù„: must be + signed.', skill: 'reading' },
    { t: 'fill', text: 'This machine ___ be cleaned after every use.', a: 'must', why: 'Ø§Ù„Ø²Ø§Ù… Ø¨Ø§ must Ø¨ÛŒØ§Ù† Ù…ÛŒâ€ŒØ´ÙˆØ¯: must be cleaned.', skill: 'writing' },
    { t: 'type', q: 'Ø¨Ù‡ Ø§Ù†Ú¯Ù„ÛŒØ³ÛŒ: Â«Ø§ÛŒÙ† Ù¾Ù†Ø¬Ø±Ù‡ Ù†Ø¨Ø§ÛŒØ¯ Ø¨Ø§Ø² Ø´ÙˆØ¯.Â»', a: 'This window must not be opened.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['These', 'documents', 'should', 'be', 'checked', 'carefully'], a: 'These documents should be checked carefully', fa: 'Ø§ÛŒÙ† Ù…Ø¯Ø§Ø±Ú© Ø¨Ø§ÛŒØ¯ Ø¨Ø§ Ø¯Ù‚Øª Ø¨Ø±Ø±Ø³ÛŒ Ø´ÙˆÙ†Ø¯.', skill: 'writing' },
    { t: 'match', pairs: [['can be used', 'Ù…ÛŒâ€ŒØªÙˆØ§Ù†Ø¯ Ø§Ø³ØªÙØ§Ø¯Ù‡ Ø´ÙˆØ¯'], ['must be worn', 'Ø¨Ø§ÛŒØ¯ Ù¾ÙˆØ´ÛŒØ¯Ù‡ Ø´ÙˆØ¯'], ['should be checked', 'Ø¨Ø§ÛŒØ¯ Ø¨Ø±Ø±Ø³ÛŒ Ø´ÙˆØ¯'], ['might be delayed', 'Ù…Ù…Ú©Ù† Ø§Ø³Øª Ø¨Ù‡ ØªØ¹ÙˆÛŒÙ‚ Ø¨ÛŒÙØªØ¯'], ['must not be opened', 'Ù†Ø¨Ø§ÛŒØ¯ Ø¨Ø§Ø² Ø´ÙˆØ¯']], q: 'Ù…Ø¹Ù†ÛŒ Ø±Ø§ ÙˆØµÙ„ Ú©Ù†.', skill: 'reading' },
    { t: 'read', title: 'Rules at the Museum', text: 'Visitors should be careful in the museum. Bags can be left in the small room near the entrance, but food and drinks must not be brought inside. Photographs may be taken, but the flash must be turned off. Children under ten must be accompanied by an adult. Some very old objects can only be seen behind glass, and they must never be touched. If you have a question, a guide can be asked for help. These rules are written to protect the collection for future visitors.', fa: 'Ø¨Ø§Ø²Ø¯ÛŒØ¯Ú©Ù†Ù†Ø¯Ú¯Ø§Ù† Ø¨Ø§ÛŒØ¯ Ø¯Ø± Ù…ÙˆØ²Ù‡ Ù…Ø±Ø§Ù‚Ø¨ Ø¨Ø§Ø´Ù†Ø¯. Ú©ÛŒÙâ€ŒÙ‡Ø§ Ø±Ø§ Ù…ÛŒâ€ŒØªÙˆØ§Ù† Ø¯Ø± Ø§ØªØ§Ù‚ Ú©ÙˆÚ†Ú© Ú©Ù†Ø§Ø± ÙˆØ±ÙˆØ¯ÛŒ Ú¯Ø°Ø§Ø´ØªØŒ ÙˆÙ„ÛŒ ØºØ°Ø§ Ùˆ Ù†ÙˆØ´ÛŒØ¯Ù†ÛŒ Ù†Ø¨Ø§ÛŒØ¯ Ø¯Ø§Ø®Ù„ Ø¢ÙˆØ±Ø¯Ù‡ Ø´ÙˆØ¯. Ø¹Ú©Ø³ Ú¯Ø±ÙØªÙ† Ù…Ø¬Ø§Ø² Ø§Ø³ØªØŒ ÙˆÙ„ÛŒ ÙÙ„Ø§Ø´ Ø¨Ø§ÛŒØ¯ Ø®Ø§Ù…ÙˆØ´ Ø´ÙˆØ¯. Ú©ÙˆØ¯Ú©Ø§Ù† Ø²ÛŒØ± Ø¯Ù‡ Ø³Ø§Ù„ Ø¨Ø§ÛŒØ¯ Ù‡Ù…Ø±Ø§Ù‡ ÛŒÚ© Ø¨Ø²Ø±Ú¯Ø³Ø§Ù„ Ø¨Ø§Ø´Ù†Ø¯. Ø¨Ø¹Ø¶ÛŒ Ø§Ø´ÛŒØ§ÛŒ Ø®ÛŒÙ„ÛŒ Ù‚Ø¯ÛŒÙ…ÛŒ ÙÙ‚Ø· Ù¾Ø´Øª Ø´ÛŒØ´Ù‡ Ø¯ÛŒØ¯Ù‡ Ù…ÛŒâ€ŒØ´ÙˆÙ†Ø¯ Ùˆ Ù‡Ø±Ú¯Ø² Ù†Ø¨Ø§ÛŒØ¯ Ù„Ù…Ø³ Ø´ÙˆÙ†Ø¯. Ø§Ú¯Ø± Ø³Ø¤Ø§Ù„ÛŒ Ø¯Ø§Ø´ØªÛŒØ¯ØŒ Ù…ÛŒâ€ŒØªÙˆØ§Ù†ÛŒØ¯ Ø§Ø² Ø±Ø§Ù‡Ù†Ù…Ø§ Ú©Ù…Ú© Ø¨Ø®ÙˆØ§Ù‡ÛŒØ¯. Ø§ÛŒÙ† Ù‚ÙˆØ§Ù†ÛŒÙ† Ø¨Ø±Ø§ÛŒ Ù…Ø­Ø§ÙØ¸Øª Ø§Ø² Ù…Ø¬Ù…ÙˆØ¹Ù‡ Ø¨Ø±Ø§ÛŒ Ø¨Ø§Ø²Ø¯ÛŒØ¯Ú©Ù†Ù†Ø¯Ú¯Ø§Ù† Ø¢ÛŒÙ†Ø¯Ù‡ Ù†ÙˆØ´ØªÙ‡ Ø´Ø¯Ù‡â€ŒØ§Ù†Ø¯.', questions: [
      { q: 'Where can bags be left?', opts: ['In a small room near the entrance', 'Behind the glass', 'With the guide'], a: 0 },
      { q: 'What must be turned off?', opts: ['The flash', 'The lights', 'The phones'], a: 0 },
      { q: 'Why were these rules written?', opts: ['To protect the collection', 'To sell more tickets', 'To keep the museum quiet'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'Instructions for the printer', lines: [
      { who: 'Sara', en: 'Can this printer be used by everyone?', fa: 'Ø§ÛŒÙ† Ù¾Ø±ÛŒÙ†ØªØ± Ø±Ø§ Ù‡Ù…Ù‡ Ù…ÛŒâ€ŒØªÙˆØ§Ù†Ù†Ø¯ Ø§Ø³ØªÙØ§Ø¯Ù‡ Ú©Ù†Ù†Ø¯ØŸ' },
      { who: 'Hamid', en: 'No, it must be connected to the office computer first.', fa: 'Ù†Ù‡ØŒ Ø§ÙˆÙ„ Ø¨Ø§ÛŒØ¯ Ø¨Ù‡ Ú©Ø§Ù…Ù¾ÛŒÙˆØªØ± Ø¯ÙØªØ± ÙˆØµÙ„ Ø´ÙˆØ¯.' },
      { who: 'Sara', en: 'Should the paper be changed every day?', fa: 'Ú©Ø§ØºØ° Ø¨Ø§ÛŒØ¯ Ù‡Ø± Ø±ÙˆØ² Ø¹ÙˆØ¶ Ø´ÙˆØ¯ØŸ' },
      { who: 'Hamid', en: 'Yes, and the ink must be checked once a week.', fa: 'Ø¨Ù„Ù‡ØŒ Ùˆ Ø¬ÙˆÙ‡Ø± Ø¨Ø§ÛŒØ¯ Ù‡ÙØªÙ‡â€ŒØ§ÛŒ ÛŒÚ© Ø¨Ø§Ø± Ø¨Ø±Ø±Ø³ÛŒ Ø´ÙˆØ¯.' },
      { who: 'Sara', en: 'What if it stops working?', fa: 'Ø§Ú¯Ø± Ø§Ø² Ú©Ø§Ø± Ø§ÙØªØ§Ø¯ Ú†ÛŒØŸ' },
      { who: 'Hamid', en: 'Then it can be repaired by the technician downstairs.', fa: 'Ø§ÙˆÙ†â€ŒÙˆÙ‚Øª ØªØ¹Ù…ÛŒØ±Ú©Ø§Ø± Ø·Ø¨Ù‚Ù‡â€ŒÛŒ Ù¾Ø§ÛŒÛŒÙ† Ù…ÛŒâ€ŒØªÙˆØ§Ù†Ø¯ ØªØ¹Ù…ÛŒØ±Ø´ Ú©Ù†Ø¯.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'What must be done in your classroom every day?', qFa: 'Ù‡Ø± Ø±ÙˆØ² Ø¯Ø± Ú©Ù„Ø§Ø³ Ø´Ù…Ø§ Ú†Ù‡ Ú©Ø§Ø±Ù‡Ø§ÛŒÛŒ Ø¨Ø§ÛŒØ¯ Ø§Ù†Ø¬Ø§Ù… Ø´ÙˆØ¯ØŸ', model: 'The board must be cleaned and the windows should be opened for a few minutes. Phones must not be used during the lesson.', modelFa: 'ØªØ®ØªÙ‡ Ø¨Ø§ÛŒØ¯ ØªÙ…ÛŒØ² Ø´ÙˆØ¯ Ùˆ Ù¾Ù†Ø¬Ø±Ù‡â€ŒÙ‡Ø§ Ø¨Ø§ÛŒØ¯ Ú†Ù†Ø¯ Ø¯Ù‚ÛŒÙ‚Ù‡ Ø¨Ø§Ø² Ø´ÙˆÙ†Ø¯. Ø¯Ø± Ø·ÙˆÙ„ Ø¯Ø±Ø³ Ù†Ø¨Ø§ÛŒØ¯ Ø§Ø² ØªÙ„ÙÙ† Ø§Ø³ØªÙØ§Ø¯Ù‡ Ø´ÙˆØ¯.', skill: 'speaking' },
    { t: 'write', prompt: 'Ø³Ù‡ Ù‚Ø§Ù†ÙˆÙ† Ø¨Ø±Ø§ÛŒ ÛŒÚ© Ù…Ú©Ø§Ù† Ø¹Ù…ÙˆÙ…ÛŒ Ø¨Ù†ÙˆÛŒØ³ Ùˆ Ø§Ø² Ù…Ø¬Ù‡ÙˆÙ„ Ø¨Ø§ Ù…ÙØ¯Ø§Ù„ Ø§Ø³ØªÙØ§Ø¯Ù‡ Ú©Ù† (must be / can be / should be).', minWords: 20, keywords: ['must be', 'can be', 'should be'], model: 'In the library, books must be returned before the due date. Food can be eaten in the small cafe, but it should not be brought into the reading room. Phones should be kept silent.', modelFa: 'Ø¯Ø± Ú©ØªØ§Ø¨Ø®Ø§Ù†Ù‡ØŒ Ú©ØªØ§Ø¨â€ŒÙ‡Ø§ Ø¨Ø§ÛŒØ¯ Ù‚Ø¨Ù„ Ø§Ø² ØªØ§Ø±ÛŒØ® Ø³Ø±Ø±Ø³ÛŒØ¯ Ø¨Ø±Ú¯Ø±Ø¯Ø§Ù†Ø¯Ù‡ Ø´ÙˆÙ†Ø¯. ØºØ°Ø§ Ø±Ø§ Ù…ÛŒâ€ŒØªÙˆØ§Ù† Ø¯Ø± Ú©Ø§ÙÙ‡â€ŒÛŒ Ú©ÙˆÚ†Ú© Ø®ÙˆØ±Ø¯ØŒ ÙˆÙ„ÛŒ Ù†Ø¨Ø§ÛŒØ¯ Ø¨Ù‡ Ø³Ø§Ù„Ù† Ù…Ø·Ø§Ù„Ø¹Ù‡ Ø¢ÙˆØ±Ø¯Ù‡ Ø´ÙˆØ¯. ØªÙ„ÙÙ†â€ŒÙ‡Ø§ Ø¨Ø§ÛŒØ¯ Ø¨ÛŒâ€ŒØµØ¯Ø§ Ø¨Ø§Ø´Ù†Ø¯.', skill: 'writing' }
  ] },

  /* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ b1-18 â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  { id: 'b2-18', unit: 'b2-u5', steps: [
    { t: 'info', html: '<p>Ú¯Ø²Ø§Ø±Ø´ Ú¯ÙØªØ§Ø± Û±: Ø¬Ù…Ù„Ù‡â€ŒÙ‡Ø§ÛŒ Ø®Ø¨Ø±ÛŒ ðŸ’¬</p><p>ÙˆÙ‚ØªÛŒ Ø­Ø±Ù Ú©Ø³ÛŒ Ø±Ø§ Ù†Ù‚Ù„ Ù…ÛŒâ€ŒÚ©Ù†ÛŒÙ…ØŒ ÙØ¹Ù„ Ù…Ø¹Ù…ÙˆÙ„Ø§Ù‹ <b>ÛŒÚ© Ø²Ù…Ø§Ù† Ø¹Ù‚Ø¨</b> Ù…ÛŒâ€ŒØ±ÙˆØ¯: <span class="say" data-say="She said she was tired.">She said she was tired.</span></p><table><tr><th>Ù…Ø³ØªÙ‚ÛŒÙ…</th><th>ØºÛŒØ±Ù…Ø³ØªÙ‚ÛŒÙ…</th></tr><tr><td>â€œI am tired.â€</td><td>She said she was tired.</td></tr><tr><td>â€œI saw him.â€</td><td>She said she had seen him.</td></tr><tr><td>â€œI will help you.â€</td><td>He said he would help me.</td></tr><tr><td>â€œI can swim.â€</td><td>She said she could swim.</td></tr><tr><td>â€œI must go.â€</td><td>He said he had to go.</td></tr></table><div class="tip">Ú©Ù„Ù…Ù‡â€ŒÙ‡Ø§ÛŒ Ø²Ù…Ø§Ù† Ùˆ Ù…Ú©Ø§Ù† Ù‡Ù… Ø¹ÙˆØ¶ Ù…ÛŒâ€ŒØ´ÙˆÙ†Ø¯: now â†’ then Â· today â†’ that day Â· tomorrow â†’ the next day Â· yesterday â†’ the day before Â· here â†’ there.</div>' },
    { t: 'vocab', title: 'ÙØ¹Ù„â€ŒÙ‡Ø§ÛŒ Ú¯Ø²Ø§Ø±Ø´ Ú©Ø±Ø¯Ù†', items: [
      { w: 'mention', fa: 'Ø§Ø´Ø§Ø±Ù‡ Ú©Ø±Ø¯Ù†', pr: 'MEN-shun', prFa: 'Ù…ÙÙ†Ø´ÙÙ†', ipa: 'ËˆmenÊƒn', emoji: 'ðŸ‘‰' },
      { w: 'explain', fa: 'ØªÙˆØ¶ÛŒØ­ Ø¯Ø§Ø¯Ù†', pr: 'ik-SPLAYN', prFa: 'Ø§ÛŒÚ©Ø³Ù¾Ù„ÛŒÙ†', ipa: 'ÉªkËˆspleÉªn', emoji: 'ðŸ§¾' },
      { w: 'admit', fa: 'Ø§Ø¹ØªØ±Ø§Ù Ú©Ø±Ø¯Ù†', pr: 'ad-MIT', prFa: 'Ø§ÙØ¯Ù…ÛŒØª', ipa: 'É™dËˆmÉªt', emoji: 'ðŸ˜³' },
      { w: 'claim', fa: 'Ø§Ø¯Ø¹Ø§ Ú©Ø±Ø¯Ù†', pr: 'klaym', prFa: 'Ú©Ù„ÛŒÙ…', ipa: 'kleÉªm', emoji: 'ðŸ—£ï¸' },
      { w: 'announce', fa: 'Ø§Ø¹Ù„Ø§Ù… Ú©Ø±Ø¯Ù†', pr: 'uh-NOUNS', prFa: 'Ø§ÙÙ†Ø§ÙˆÙ†Ø³', ipa: 'É™ËˆnaÊŠns', emoji: 'ðŸ“¢' },
      { w: 'deny', fa: 'Ø§Ù†Ú©Ø§Ø± Ú©Ø±Ø¯Ù†', pr: 'di-NAI', prFa: 'Ø¯ÛŒÙ†Ø§ÛŒ', ipa: 'dÉªËˆnaÉª', emoji: 'ðŸ™…' },
      { w: 'warn', fa: 'Ù‡Ø´Ø¯Ø§Ø± Ø¯Ø§Ø¯Ù†', pr: 'worn', prFa: 'ÙˆÙˆØ±Ù†', ipa: 'wÉ”Ërn', emoji: 'âš ï¸' },
      { w: 'promise', fa: 'Ù‚ÙˆÙ„ Ø¯Ø§Ø¯Ù†', pr: 'PROM-is', prFa: 'Ù¾Ø±Ø§Ù…ÛŒØ³', ipa: 'ËˆprÉ’mÉªs', emoji: 'ðŸ¤' }
    ] },
    { t: 'listen', say: 'She said she was very tired.', q: 'Ú©Ø¯ÙˆÙ… Ø¬Ù…Ù„Ù‡ Ø±Ùˆ Ø´Ù†ÛŒØ¯ÛŒØŸ', opts: ['She said she was very tired.', 'She said she was very busy.', 'She told that she was very tired.'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'He told me he would call later.', q: 'Ú©Ø¯ÙˆÙ… Ø¬Ù…Ù„Ù‡ Ø±Ùˆ Ø´Ù†ÛŒØ¯ÛŒØŸ', opts: ['He told me he would call later.', 'He told me he will call later.', 'He said me he would call later.'], a: 0, skill: 'listening' },
    { t: 'listenpair', pair: ['said', 'sad'], a: 0, say: 'said', q: 'Ú©Ø¯ÙˆÙ… Ø±Ùˆ Ø´Ù†ÛŒØ¯ÛŒØŸ', skill: 'listening' },
    { t: 'choice', show: 'Ù…Ø³ØªÙ‚ÛŒÙ…: â€œI am busy.â€ â€” ØºÛŒØ±Ù…Ø³ØªÙ‚ÛŒÙ…: She said she ___ busy.', q: 'Ú©Ø¯ÙˆÙ… Ø¯Ø±Ø³Øª Ø§Ø³ØªØŸ', opts: ['was', 'is', 'be', 'were'], a: 0, why: 'Ø­Ø§Ù„ Ø³Ø§Ø¯Ù‡ Ø¯Ø± Ú¯Ø²Ø§Ø±Ø´ Ú¯ÙØªØ§Ø± Ø¨Ù‡ Ú¯Ø°Ø´ØªÙ‡ ØªØ¨Ø¯ÛŒÙ„ Ù…ÛŒâ€ŒØ´ÙˆØ¯: was.', skill: 'reading' },
    { t: 'fill', text: 'He told me he ___ finished the report.', a: 'had', why: 'Ú¯Ø°Ø´ØªÙ‡â€ŒÛŒ Ø³Ø§Ø¯Ù‡ Ø¨Ù‡ Ú¯Ø°Ø´ØªÙ‡â€ŒÛŒ Ú©Ø§Ù…Ù„ ØªØ¨Ø¯ÛŒÙ„ Ù…ÛŒâ€ŒØ´ÙˆØ¯: had finished.', skill: 'writing' },
    { t: 'type', q: 'Ø¨Ù‡ Ø§Ù†Ú¯Ù„ÛŒØ³ÛŒ: Â«Ø§Ùˆ Ú¯ÙØª Ú©Ù‡ Ø®Ø³ØªÙ‡ Ø§Ø³Øª.Â»', a: 'She said she was tired.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['They', 'told', 'us', 'they', 'had', 'moved', 'to', 'Shiraz'], a: 'They told us they had moved to Shiraz', fa: 'Ø¢Ù†â€ŒÙ‡Ø§ Ø¨Ù‡ Ù…Ø§ Ú¯ÙØªÙ†Ø¯ Ú©Ù‡ Ø¨Ù‡ Ø´ÛŒØ±Ø§Ø² Ù†Ù‚Ù„ Ù…Ú©Ø§Ù† Ú©Ø±Ø¯Ù‡â€ŒØ§Ù†Ø¯.', skill: 'writing' },
    { t: 'match', pairs: [['â€œI am tired.â€', 'She said she was tired.'], ['â€œI will help you.â€', 'He said he would help me.'], ['â€œI can swim.â€', 'She said she could swim.'], ['â€œI have finished.â€', 'He said he had finished.']], q: 'Ù‡Ø± Ø¬Ù…Ù„Ù‡ Ø±Ø§ Ø¨Ø§ Ú¯Ø²Ø§Ø±Ø´ Ø¯Ø±Ø³ØªØ´ ÙˆØµÙ„ Ú©Ù†.', skill: 'reading' },
    { t: 'read', title: 'What the Coach Said', text: 'After the match, the coach spoke to the players. He said that they had played well in the first half, but he admitted that they had made too many mistakes near the end. He told them that he was proud of their effort. He also announced that the next training session would be on Tuesday instead of Monday. Finally, he warned them not to arrive late, because the new rules were strict. The players promised that they would be on time.', fa: 'Ø¨Ø¹Ø¯ Ø§Ø² Ù…Ø³Ø§Ø¨Ù‚Ù‡ØŒ Ù…Ø±Ø¨ÛŒ Ø¨Ø§ Ø¨Ø§Ø²ÛŒÚ©Ù†Ø§Ù† ØµØ­Ø¨Øª Ú©Ø±Ø¯. Ú¯ÙØª Ú©Ù‡ Ù†ÛŒÙ…Ù‡â€ŒÛŒ Ø§ÙˆÙ„ Ø®ÙˆØ¨ Ø¨Ø§Ø²ÛŒ Ú©Ø±Ø¯Ù‡â€ŒØ§Ù†Ø¯ØŒ ÙˆÙ„ÛŒ Ø§Ø¹ØªØ±Ø§Ù Ú©Ø±Ø¯ Ú©Ù‡ Ù†Ø²Ø¯ÛŒÚ© Ù¾Ø§ÛŒØ§Ù† Ø§Ø´ØªØ¨Ø§Ù‡â€ŒÙ‡Ø§ÛŒ Ø²ÛŒØ§Ø¯ÛŒ Ú©Ø±Ø¯Ù‡â€ŒØ§Ù†Ø¯. Ø¨Ù‡ Ø¢Ù†â€ŒÙ‡Ø§ Ú¯ÙØª Ú©Ù‡ Ø¨Ù‡ ØªÙ„Ø§Ø´Ø´Ø§Ù† Ø§ÙØªØ®Ø§Ø± Ù…ÛŒâ€ŒÚ©Ù†Ø¯. Ù‡Ù…Ú†Ù†ÛŒÙ† Ø§Ø¹Ù„Ø§Ù… Ú©Ø±Ø¯ Ú©Ù‡ ØªÙ…Ø±ÛŒÙ† Ø¨Ø¹Ø¯ÛŒ Ø³Ù‡â€ŒØ´Ù†Ø¨Ù‡ Ø¨Ù‡ Ø¬Ø§ÛŒ Ø¯ÙˆØ´Ù†Ø¨Ù‡ Ø¨Ø±Ú¯Ø²Ø§Ø± Ù…ÛŒâ€ŒØ´ÙˆØ¯. Ø¯Ø± Ø¢Ø®Ø± Ù‡Ø´Ø¯Ø§Ø± Ø¯Ø§Ø¯ Ú©Ù‡ Ø¯ÛŒØ± Ù†Ø±Ø³Ù†Ø¯ØŒ Ú†ÙˆÙ† Ù‚ÙˆØ§Ù†ÛŒÙ† Ø¬Ø¯ÛŒØ¯ Ø³Ø®Øªâ€ŒÚ¯ÛŒØ±Ø§Ù†Ù‡ Ø§Ø³Øª. Ø¨Ø§Ø²ÛŒÚ©Ù†Ø§Ù† Ù‚ÙˆÙ„ Ø¯Ø§Ø¯Ù†Ø¯ Ú©Ù‡ Ø³Ø± ÙˆÙ‚Øª Ø­Ø§Ø¶Ø± Ø´ÙˆÙ†Ø¯.', questions: [
      { q: 'How did the team play in the first half?', opts: ['Well', 'Badly', 'They did not play'], a: 0 },
      { q: 'When is the next training session?', opts: ['On Tuesday', 'On Monday', 'On Thursday'], a: 0 },
      { q: 'Why did the coach warn them?', opts: ['The new rules were strict', 'The match was cancelled', 'The weather was bad'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'What the teacher said', lines: [
      { who: 'Reza', en: 'Did the teacher say anything about the exam?', fa: 'Ù…Ø¹Ù„Ù… Ú†ÛŒØ²ÛŒ Ø¯Ø±Ø¨Ø§Ø±Ù‡â€ŒÛŒ Ø§Ù…ØªØ­Ø§Ù† Ú¯ÙØªØŸ' },
      { who: 'Ali', en: 'Yes, she said it would be on Thursday.', fa: 'Ø¨Ù„Ù‡ØŒ Ú¯ÙØª Ù¾Ù†Ø¬Ø´Ù†Ø¨Ù‡ Ø§Ø³Øª.' },
      { who: 'Reza', en: 'Did she tell you which pages we should study?', fa: 'Ø¨Ù‡ ØªÙˆ Ú¯ÙØª Ú©Ø¯Ø§Ù… ØµÙØ­Ù‡â€ŒÙ‡Ø§ Ø±Ø§ Ø¨Ø®ÙˆØ§Ù†ÛŒÙ…ØŸ' },
      { who: 'Ali', en: 'She told us to review chapters four and five.', fa: 'Ø¨Ù‡ Ù…Ø§ Ú¯ÙØª ÙØµÙ„â€ŒÙ‡Ø§ÛŒ Ú†Ù‡Ø§Ø± Ùˆ Ù¾Ù†Ø¬ Ø±Ø§ Ù…Ø±ÙˆØ± Ú©Ù†ÛŒÙ….' },
      { who: 'Reza', en: 'And did she mention the writing task?', fa: 'Ùˆ Ø¯Ø±Ø¨Ø§Ø±Ù‡â€ŒÛŒ ØªÙ…Ø±ÛŒÙ† Ù†ÙˆØ´ØªÙ† Ú†ÛŒØ²ÛŒ Ú¯ÙØªØŸ' },
      { who: 'Ali', en: 'She explained that we had to write about two hundred words.', fa: 'ØªÙˆØ¶ÛŒØ­ Ø¯Ø§Ø¯ Ú©Ù‡ Ø¨Ø§ÛŒØ¯ Ø­Ø¯ÙˆØ¯ Ø¯ÙˆÛŒØ³Øª Ú©Ù„Ù…Ù‡ Ø¨Ù†ÙˆÛŒØ³ÛŒÙ….' }
    ], role: 2, skill: 'speaking' },
    { t: 'speakq', q: 'What did someone tell you this morning?', qFa: 'Ú©Ø³ÛŒ Ø§Ù…Ø±ÙˆØ² ØµØ¨Ø­ Ú†Ù‡ Ú†ÛŒØ²ÛŒ Ø¨Ù‡ ØªÙˆ Ú¯ÙØªØŸ', model: 'My mother told me that we would visit my grandmother in the afternoon. She also said that I had to finish my homework before we left.', modelFa: 'Ù…Ø§Ø¯Ø±Ù… Ø¨Ù‡ Ù…Ù† Ú¯ÙØª Ú©Ù‡ Ø¨Ø¹Ø¯Ø§Ø²Ø¸Ù‡Ø± Ø¨Ù‡ Ø¯ÛŒØ¯Ù† Ù…Ø§Ø¯Ø±Ø¨Ø²Ø±Ú¯ Ù…ÛŒâ€ŒØ±ÙˆÛŒÙ…. Ù‡Ù…Ú†Ù†ÛŒÙ† Ú¯ÙØª Ú©Ù‡ Ø¨Ø§ÛŒØ¯ Ù‚Ø¨Ù„ Ø§Ø² Ø±ÙØªÙ† ØªÚ©Ø§Ù„ÛŒÙÙ… Ø±Ø§ ØªÙ…Ø§Ù… Ú©Ù†Ù….', skill: 'speaking' },
    { t: 'write', prompt: 'Ø¬Ù…Ù„Ù‡â€ŒØ§ÛŒ Ø±Ø§ Ú©Ù‡ Ø¯ÛŒØ±ÙˆØ² Ø§Ø² Ú©Ø³ÛŒ Ø´Ù†ÛŒØ¯ÛŒ Ú¯Ø²Ø§Ø±Ø´ Ú©Ù†. Ø§Ø² said / told Ø§Ø³ØªÙØ§Ø¯Ù‡ Ú©Ù† Ùˆ Ø²Ù…Ø§Ù† ÙØ¹Ù„ Ø±Ø§ Ø¹Ù‚Ø¨ Ø¨Ø¨Ø±.', minWords: 25, keywords: ['said', 'told', 'would'], model: 'Yesterday my friend told me that he had bought a new bike. He said it was much lighter than his old one, and he promised that he would let me ride it at the weekend.', modelFa: 'Ø¯ÛŒØ±ÙˆØ² Ø¯ÙˆØ³ØªÙ… Ø¨Ù‡ Ù…Ù† Ú¯ÙØª Ú©Ù‡ Ø¯ÙˆÚ†Ø±Ø®Ù‡â€ŒÛŒ Ø¬Ø¯ÛŒØ¯ÛŒ Ø®Ø±ÛŒØ¯Ù‡ Ø§Ø³Øª. Ú¯ÙØª Ú©Ù‡ Ø®ÛŒÙ„ÛŒ Ø³Ø¨Ú©â€ŒØªØ± Ø§Ø² Ø¯ÙˆÚ†Ø±Ø®Ù‡â€ŒÛŒ Ù‚Ø¨Ù„ÛŒâ€ŒØ§Ø´ Ø§Ø³Øª Ùˆ Ù‚ÙˆÙ„ Ø¯Ø§Ø¯ Ú©Ù‡ Ø¢Ø®Ø± Ù‡ÙØªÙ‡ Ø§Ø¬Ø§Ø²Ù‡ Ø¯Ù‡Ø¯ Ù…Ù† Ù‡Ù… Ø³ÙˆØ§Ø±Ø´ Ø´ÙˆÙ….', skill: 'writing' }
  ] },

  /* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ b1-19 â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  { id: 'b2-19', unit: 'b2-u5', steps: [
    { t: 'info', html: '<p>Ú¯Ø²Ø§Ø±Ø´ Ú¯ÙØªØ§Ø± Û²: Ø³Ø¤Ø§Ù„â€ŒÙ‡Ø§ â“</p><p>Ø³Ø¤Ø§Ù„ Ø¨Ù„Ù‡/Ø®ÛŒØ± Ø¨Ø§ <b>if</b> ÛŒØ§ <b>whether</b> Ú¯Ø²Ø§Ø±Ø´ Ù…ÛŒâ€ŒØ´ÙˆØ¯. Ø³Ø¤Ø§Ù„ wh Ø¨Ø§ Ù‡Ù…Ø§Ù† Ú©Ù„Ù…Ù‡ØŒ ÙˆÙ„ÛŒ <b>ØªØ±ØªÛŒØ¨ Ø¬Ù…Ù„Ù‡ Ø®Ø¨Ø±ÛŒ</b>.</p><table><tr><th>Ù…Ø³ØªÙ‚ÛŒÙ…</th><th>ØºÛŒØ±Ù…Ø³ØªÙ‚ÛŒÙ…</th></tr><tr><td>â€œWhere do you live?â€</td><td>He asked where I lived.</td></tr><tr><td>â€œAre you ready?â€</td><td>She asked if I was ready.</td></tr><tr><td>â€œDid you call?â€</td><td>He asked whether I had called.</td></tr></table><div class="tip">Ø¯Ø± Ø³Ø¤Ø§Ù„ ØºÛŒØ±Ù…Ø³ØªÙ‚ÛŒÙ… do / does / did Ø­Ø°Ù Ù…ÛŒâ€ŒØ´ÙˆØ¯ Ùˆ Ø¹Ù„Ø§Ù…Øª Ø³Ø¤Ø§Ù„ Ù‡Ù… Ù†Ù…ÛŒâ€ŒØ¢ÛŒØ¯: He asked where I worked.</div>' },
    { t: 'vocab', title: 'Ù¾Ø±Ø³ÛŒØ¯Ù† Ùˆ Ù¾Ø§Ø³Ø® Ø¯Ø§Ø¯Ù†', items: [
      { w: 'wonder', fa: 'Ú©Ù†Ø¬Ú©Ø§Ùˆ Ø¨ÙˆØ¯Ù† / ØªØ¹Ø¬Ø¨ Ú©Ø±Ø¯Ù†', pr: 'WUN-der', prFa: 'ÙˆØ§Ù†Ø¯ÙØ±', ipa: 'ËˆwÊŒndÉ™r', emoji: 'ðŸ¤”' },
      { w: 'inquire', fa: 'Ù¾Ø±Ø³â€ŒÙˆØ¬Ùˆ Ú©Ø±Ø¯Ù†', pr: 'in-KWAIR', prFa: 'Ø§ÛŒÙ†Ú©ÙˆØ§ÛŒØ±', ipa: 'ÉªnËˆkwaÉªÉ™r', emoji: 'ðŸ”Ž' },
      { w: 'whether', fa: 'Ø¢ÛŒØ§ (Ø¨Ø±Ø§ÛŒ Ø§Ù†ØªØ®Ø§Ø¨ Ø¯Ùˆ Ø­Ø§Ù„Øª)', pr: 'WETH-er', prFa: 'ÙˆÙØ¯ÙØ±', ipa: 'ËˆweÃ°É™r', emoji: 'ðŸ”€' },
      { w: 'reply', fa: 'Ù¾Ø§Ø³Ø® Ø¯Ø§Ø¯Ù†', pr: 'ri-PLAI', prFa: 'Ø±ÛŒÙ¾Ù„Ø§ÛŒ', ipa: 'rÉªËˆplaÉª', emoji: 'â†©ï¸' },
      { w: 'confirm', fa: 'ØªØ£ÛŒÛŒØ¯ Ú©Ø±Ø¯Ù†', pr: 'kuhn-FURM', prFa: 'Ú©ÙÙ†ÙÙØ±Ù…', ipa: 'kÉ™nËˆfÉœËrm', emoji: 'âœ”ï¸' },
      { w: 'suggest', fa: 'Ù¾ÛŒØ´Ù†Ù‡Ø§Ø¯ Ø¯Ø§Ø¯Ù†', pr: 'sug-JEST', prFa: 'Ø³ÙÚ¯Ø¬Ø³Øª', ipa: 'sÉ™ËˆdÊ’est', emoji: 'ðŸ’¡' },
      { w: 'admit', fa: 'Ø§Ø¹ØªØ±Ø§Ù Ú©Ø±Ø¯Ù†', pr: 'ad-MIT', prFa: 'Ø§ÙØ¯Ù…ÛŒØª', ipa: 'É™dËˆmÉªt', emoji: 'ðŸ˜³' },
      { w: 'refuse', fa: 'Ø§Ù…ØªÙ†Ø§Ø¹ Ú©Ø±Ø¯Ù†', pr: 'ri-FYOOZ', prFa: 'Ø±ÛŒÙØ¨ÙˆØ²', ipa: 'rÉªËˆfjuËz', emoji: 'ðŸ™…' }
    ] },
    { t: 'listen', say: 'He asked me where I lived.', q: 'Ú©Ø¯ÙˆÙ… Ø¬Ù…Ù„Ù‡ Ø±Ùˆ Ø´Ù†ÛŒØ¯ÛŒØŸ', opts: ['He asked me where I lived.', 'He asked me where I was living.', 'He asked me where did I live.'], a: 0, skill: 'listening' },
    { t: 'listen', say: 'She asked if I could help her.', q: 'Ú©Ø¯ÙˆÙ… Ø¬Ù…Ù„Ù‡ Ø±Ùˆ Ø´Ù†ÛŒØ¯ÛŒØŸ', opts: ['She asked if I could help her.', 'She asked if I can help her.', 'She asked that I could help her.'], a: 0, skill: 'listening' },
    { t: 'listenpair', pair: ['asked', 'ask'], a: 0, say: 'asked', q: 'Ú©Ø¯ÙˆÙ… Ø±Ùˆ Ø´Ù†ÛŒØ¯ÛŒØŸ', skill: 'listening' },
    { t: 'choice', show: 'She asked me ___ I had seen the film.', q: 'Ø¬Ø§ÛŒ Ø®Ø§Ù„ÛŒ Ú†ÛŒ Ù…ÛŒâ€ŒØ´Ù‡ØŸ', opts: ['whether', 'that', 'what', 'did'], a: 0, why: 'Ø³Ø¤Ø§Ù„ Ø¨Ù„Ù‡/Ø®ÛŒØ± Ø¨Ø§ whether (ÛŒØ§ if) Ú¯Ø²Ø§Ø±Ø´ Ù…ÛŒâ€ŒØ´ÙˆØ¯.', skill: 'reading' },
    { t: 'fill', text: 'He asked me where I ___ .', a: 'lived', why: 'Ø¯Ø± Ø³Ø¤Ø§Ù„ ØºÛŒØ±Ù…Ø³ØªÙ‚ÛŒÙ… ØªØ±ØªÛŒØ¨ Ø®Ø¨Ø±ÛŒ Ø§Ø³Øª: where I lived.', skill: 'writing' },
    { t: 'type', q: 'Ø¨Ù‡ Ø§Ù†Ú¯Ù„ÛŒØ³ÛŒ: Â«Ø§Ùˆ Ù¾Ø±Ø³ÛŒØ¯ Ú©Ø¬Ø§ Ø²Ù†Ø¯Ú¯ÛŒ Ù…ÛŒâ€ŒÚ©Ù†Ù….Â»', a: 'He asked where I lived.', hint: true, skill: 'writing' },
    { t: 'unscramble', words: ['She', 'asked', 'me', 'if', 'I', 'liked', 'coffee'], a: 'She asked me if I liked coffee', fa: 'Ø§Ùˆ Ø§Ø² Ù…Ù† Ù¾Ø±Ø³ÛŒØ¯ Ú©Ù‡ Ù‚Ù‡ÙˆÙ‡ Ø¯ÙˆØ³Øª Ø¯Ø§Ø±Ù… ÛŒØ§ Ù†Ù‡.', skill: 'writing' },
    { t: 'match', pairs: [['â€œWhere do you work?â€', 'He asked where I worked.'], ['â€œAre you ready?â€', 'She asked if I was ready.'], ['â€œWhy did you leave?â€', 'They asked why I had left.'], ['â€œCan you drive?â€', 'He asked if I could drive.']], q: 'Ø³Ø¤Ø§Ù„ Ù…Ø³ØªÙ‚ÛŒÙ… Ø±Ø§ Ø¨Ø§ Ú¯Ø²Ø§Ø±Ø´ Ø¯Ø±Ø³ØªØ´ ÙˆØµÙ„ Ú©Ù†.', skill: 'reading' },
    { t: 'read', title: 'A Job Interview', text: 'Lena applied for a job at a travel company last month. The manager asked her where she had studied and whether she had any experience in customer service. She explained that she had worked in a hotel for two years. Then he asked why she wanted to leave her old job. Lena replied that she was looking for a new challenge. Finally, he asked if she could start in June. She said she could, and then she asked when the training would begin.', fa: 'Ù„Ù†Ø§ Ù…Ø§Ù‡ Ú¯Ø°Ø´ØªÙ‡ Ø¨Ø±Ø§ÛŒ Ú©Ø§Ø±ÛŒ Ø¯Ø± ÛŒÚ© Ø´Ø±Ú©Øª Ù…Ø³Ø§ÙØ±ØªÛŒ Ø¯Ø±Ø®ÙˆØ§Ø³Øª Ø¯Ø§Ø¯. Ù…Ø¯ÛŒØ± Ù¾Ø±Ø³ÛŒØ¯ Ú©Ø¬Ø§ Ø¯Ø±Ø³ Ø®ÙˆØ§Ù†Ø¯Ù‡ Ùˆ Ø¢ÛŒØ§ ØªØ¬Ø±Ø¨Ù‡â€ŒØ§ÛŒ Ø¯Ø± Ø®Ø¯Ù…Ø§Øª Ù…Ø´ØªØ±ÛŒ Ø¯Ø§Ø±Ø¯. Ø§Ùˆ ØªÙˆØ¶ÛŒØ­ Ø¯Ø§Ø¯ Ú©Ù‡ Ø¯Ùˆ Ø³Ø§Ù„ Ø¯Ø± Ù‡ØªÙ„ Ú©Ø§Ø± Ú©Ø±Ø¯Ù‡ Ø§Ø³Øª. Ø¨Ø¹Ø¯ Ù¾Ø±Ø³ÛŒØ¯ Ú†Ø±Ø§ Ù…ÛŒâ€ŒØ®ÙˆØ§Ù‡Ø¯ Ú©Ø§Ø± Ù‚Ø¨Ù„ÛŒâ€ŒØ§Ø´ Ø±Ø§ ØªØ±Ú© Ú©Ù†Ø¯. Ù„Ù†Ø§ Ø¬ÙˆØ§Ø¨ Ø¯Ø§Ø¯ Ú©Ù‡ Ø¯Ù†Ø¨Ø§Ù„ Ú†Ø§Ù„Ø´ ØªØ§Ø²Ù‡â€ŒØ§ÛŒ Ø§Ø³Øª. Ø¯Ø± Ø¢Ø®Ø± Ù¾Ø±Ø³ÛŒØ¯ Ø¢ÛŒØ§ Ù…ÛŒâ€ŒØªÙˆØ§Ù†Ø¯ Ú˜ÙˆØ¦Ù† Ø´Ø±ÙˆØ¹ Ú©Ù†Ø¯. Ú¯ÙØª Ø¨Ù„Ù‡ Ùˆ Ø¨Ø¹Ø¯ Ù¾Ø±Ø³ÛŒØ¯ Ø¢Ù…ÙˆØ²Ø´ Ú©ÙÛŒ Ø´Ø±ÙˆØ¹ Ù…ÛŒâ€ŒØ´ÙˆØ¯.', questions: [
      { q: 'What did the manager ask about first?', opts: ['Her studies', 'Her family', 'Her salary'], a: 0 },
      { q: 'How long had Lena worked in a hotel?', opts: ['Two years', 'Three years', 'One year'], a: 0 },
      { q: 'What did Lena ask at the end?', opts: ['When the training would begin', 'How much the job paid', 'Where the office was'], a: 0 }
    ], skill: 'reading' },
    { t: 'dialogue', title: 'After the interview', lines: [
      { who: 'Lena', en: 'The manager asked me whether I had any experience.', fa: 'Ù…Ø¯ÛŒØ± Ø§Ø² Ù…Ù† Ù¾Ø±Ø³ÛŒØ¯ Ø¢ÛŒØ§ ØªØ¬Ø±Ø¨Ù‡â€ŒØ§ÛŒ Ø¯Ø§Ø±Ù….' },
      { who: 'Sara', en: 'What did you say?', fa: 'ØªÙˆ Ú†ÛŒ Ú¯ÙØªÛŒØŸ' },
      { who: 'Lena', en: 'I told him I had worked in a hotel for two years.', fa: 'Ø¨Ù‡ Ø§Ùˆ Ú¯ÙØªÙ… Ø¯Ùˆ Ø³Ø§Ù„ Ø¯Ø± Ù‡ØªÙ„ Ú©Ø§Ø± Ú©Ø±Ø¯Ù‡â€ŒØ§Ù….' },
      { who: 'Sara', en: 'Did he ask when you could start?', fa: 'Ù¾Ø±Ø³ÛŒØ¯ Ú©ÙÛŒ Ù…ÛŒâ€ŒØªÙˆØ§Ù†ÛŒ Ø´Ø±ÙˆØ¹ Ú©Ù†ÛŒØŸ' },
      { who: 'Lena', en: 'Yes, and he also asked why I wanted to change jobs.', fa: 'Ø¨Ù„Ù‡ØŒ Ùˆ Ù‡Ù…Ú†Ù†ÛŒÙ† Ù¾Ø±Ø³ÛŒØ¯ Ú†Ø±Ø§ Ù…ÛŒâ€ŒØ®ÙˆØ§Ù‡Ù… Ú©Ø§Ø±Ù… Ø±Ø§ Ø¹ÙˆØ¶ Ú©Ù†Ù….' },
      { who: 'Sara', en: 'It sounds like a good interview.', fa: 'Ø¨Ù‡ Ù†Ø¸Ø± Ù…ØµØ§Ø­Ø¨Ù‡â€ŒÛŒ Ø®ÙˆØ¨ÛŒ Ø¨ÙˆØ¯Ù‡.' }
    ], role: 1, skill: 'speaking' },
    { t: 'speakq', q: 'What questions did someone ask you recently?', qFa: 'Ø§Ø®ÛŒØ±Ø§Ù‹ Ú©Ø³ÛŒ Ú†Ù‡ Ø³Ø¤Ø§Ù„â€ŒÙ‡Ø§ÛŒÛŒ Ø§Ø² ØªÙˆ Ù¾Ø±Ø³ÛŒØ¯ØŸ', model: 'My teacher asked me if I had finished the project, and then she asked when I could present it to the class.', modelFa: 'Ù…Ø¹Ù„Ù…Ù… Ø§Ø² Ù…Ù† Ù¾Ø±Ø³ÛŒØ¯ Ø¢ÛŒØ§ Ù¾Ø±ÙˆÚ˜Ù‡ Ø±Ø§ ØªÙ…Ø§Ù… Ú©Ø±Ø¯Ù‡â€ŒØ§Ù… Ùˆ Ø¨Ø¹Ø¯ Ù¾Ø±Ø³ÛŒØ¯ Ú©ÙÛŒ Ù…ÛŒâ€ŒØªÙˆØ§Ù†Ù… Ø¢Ù† Ø±Ø§ Ø¨Ø±Ø§ÛŒ Ú©Ù„Ø§Ø³ Ø§Ø±Ø§Ø¦Ù‡ Ú©Ù†Ù….', skill: 'speaking' },
    { t: 'write', prompt: 'Ø¯Ùˆ Ø³Ø¤Ø§Ù„ÛŒ Ø±Ø§ Ú©Ù‡ Ú©Ø³ÛŒ Ø§Ø² ØªÙˆ Ù¾Ø±Ø³ÛŒØ¯Ù‡ Ø¨Ù‡ ØµÙˆØ±Øª ØºÛŒØ±Ù…Ø³ØªÙ‚ÛŒÙ… Ø¨Ù†ÙˆÛŒØ³ (asked if / asked where).', minWords: 20, keywords: ['asked', 'if', 'where'], model: 'Last week my friend asked me if I wanted to join a football team. He also asked where I had learned to play so well.', modelFa: 'Ù‡ÙØªÙ‡â€ŒÛŒ Ù¾ÛŒØ´ Ø¯ÙˆØ³ØªÙ… Ø§Ø² Ù…Ù† Ù¾Ø±Ø³ÛŒØ¯ Ø¢ÛŒØ§ Ù…ÛŒâ€ŒØ®ÙˆØ§Ù‡Ù… Ø¨Ù‡ ÛŒÚ© ØªÛŒÙ… ÙÙˆØªØ¨Ø§Ù„ Ø¨Ù¾ÛŒÙˆÙ†Ø¯Ù…. Ù‡Ù…Ú†Ù†ÛŒÙ† Ù¾Ø±Ø³ÛŒØ¯ Ú©Ø¬Ø§ Ø§ÛŒÙ†â€ŒÙ‚Ø¯Ø± Ø®ÙˆØ¨ Ø¨Ø§Ø²ÛŒ Ú©Ø±Ø¯Ù† Ø±Ø§ ÛŒØ§Ø¯ Ú¯Ø±ÙØªÙ‡â€ŒØ§Ù….', skill: 'writing' }
  ] }

  ]);
})();


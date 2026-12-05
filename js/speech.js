/* LingoLab — speech: pronunciation checking (Web Speech API + native Android bridge) */
(function (window) {
  'use strict';
  const LL = (window.LL = window.LL || {});

  /* ───────── text normalisation ───────── */
  const CONTRACTIONS = {
    "i'm": 'i am', "i've": 'i have', "i'll": 'i will', "i'd": 'i would',
    "you're": 'you are', "you've": 'you have', "you'll": 'you will', "you'd": 'you would',
    "he's": 'he is', "he'll": 'he will', "he'd": 'he would',
    "she's": 'she is', "she'll": 'she will', "she'd": 'she would',
    "it's": 'it is', "it'll": 'it will', "it'd": 'it would',
    "we're": 'we are', "we've": 'we have', "we'll": 'we will', "we'd": 'we would',
    "they're": 'they are', "they've": 'they have', "they'll": 'they will', "they'd": 'they would',
    "that's": 'that is', "there's": 'there is', "here's": 'here is', "what's": 'what is',
    "who's": 'who is', "where's": 'where is', "when's": 'when is', "how's": 'how is',
    "let's": 'let us', "don't": 'do not', "doesn't": 'does not', "didn't": 'did not',
    "isn't": 'is not', "aren't": 'are not', "wasn't": 'was not', "weren't": 'were not',
    "haven't": 'have not', "hasn't": 'has not', "hadn't": 'had not',
    "can't": 'cannot', "couldn't": 'could not', "won't": 'will not', "wouldn't": 'would not',
    "shouldn't": 'should not', "mustn't": 'must not', "needn't": 'need not',
    'gonna': 'going to', 'wanna': 'want to', 'gotta': 'got to', 'kinda': 'kind of', 'lemme': 'let me'
  };
  const HOMO = [
    ['to', 'too', 'two'], ['there', 'their'], ['here', 'hear'], ['see', 'sea'],
    ['one', 'won'], ['right', 'write'], ['no', 'know'], ['for', 'four'],
    ['by', 'buy', 'bye'], ['meet', 'meat'], ['week', 'weak'], ['weather', 'whether'],
    ['son', 'sun'], ['eye', 'i'], ['eight', 'ate'], ['flower', 'flour']
  ];
  const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
    'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

  function numWords(n) {
    if (n < 20) return ONES[n];
    if (n < 100) { const r = n % 10; return TENS[Math.floor(n / 10)] + (r ? ' ' + ONES[r] : ''); }
    if (n < 1000) { const r = n % 100; return ONES[Math.floor(n / 100)] + ' hundred' + (r ? ' ' + numWords(r) : ''); }
    if (n < 100000) { const r = n % 1000; return numWords(Math.floor(n / 1000)) + ' thousand' + (r ? ' ' + numWords(r) : ''); }
    return String(n);
  }

  function norm(text) {
    return String(text == null ? '' : text)
      .toLowerCase()
      .replace(/[\u2019\u2018\u0060]/g, "'")
      .replace(/[^a-z0-9'\s-]/g, ' ')
      .replace(/-/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function expand(text) {
    let s = norm(text);
    s = s.replace(/\bcannot\b/g, 'can not');
    s = s.replace(/\b([a-z]+(?:'[a-z]+)?)\b/g, function (m) { return CONTRACTIONS[m] || m; });
    s = s.replace(/\b\d+\b/g, function (m) {
      const n = parseInt(m, 10);
      return isFinite(n) && n >= 0 && n < 100000 ? numWords(n) : m;
    });
    return s.replace(/\s+/g, ' ').trim();
  }

  function words(text) {
    const s = expand(text);
    return s ? s.split(' ') : [];
  }

  function sameWord(a, b) {
    if (a === b) return true;
    for (let i = 0; i < HOMO.length; i++) {
      const g = HOMO[i];
      if (g.indexOf(a) >= 0 && g.indexOf(b) >= 0) return true;
    }
    return false;
  }

  function lev(a, b) {
    if (a === b) return 0;
    const m = a.length, n = b.length;
    if (!m) return n;
    if (!n) return m;
    let prev = new Array(n + 1);
    for (let j = 0; j <= n; j++) prev[j] = j;
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = cur;
    }
    return prev[n];
  }

  /* A recogniser often returns a near-miss for short words ("pen" → "pan").
     One edited letter is a clarity problem, not a missing word, so it earns
     half credit and its own colour instead of failing the whole phrase. */
  function closeWord(a, b) {
    if (sameWord(a, b)) return false;
    const len = Math.max(a.length, b.length);
    if (len < 3) return false;
    const d = lev(a, b);
    if (!d) return false;
    return d <= 1 || (len >= 7 && d <= 2) || d / len <= 0.2;
  }

  /* A list target — "pen, bed, top" / "cat · dog" — is read as a set: the order
     the learner says the words in must not cost points. Letter drills such as
     "A B C D" count as a list too. */
  function listParts(target) {
    const s = String(target == null ? '' : target).trim();
    if (!s) return [];
    if (/[,،;؛|•·\/\n]/.test(s)) {
      return s.split(/[,،;؛|•·\/\n]+/).map(function (p) { return p.trim(); })
        .filter(function (p) { return words(p).length; });
    }
    if (/^(?:[A-Za-z]\s+){2,}[A-Za-z]$/.test(s)) return s.split(/\s+/);
    return words(s).length ? [s] : [];
  }

  function isList(target) { return listParts(target).length >= 2; }

  /* ───────── word alignment + score ───────── */
  function scoreOf(a, b, out, extra) {
    let exact = 0, near = 0, wrong = 0, missing = 0;
    out.forEach(function (w) {
      if (w.status === 'ok') exact++;
      else if (w.status === 'near') near++;
      else if (w.status === 'wrong') wrong++;
      else missing++;
    });
    const n = a.length, m = b.length;
    const base = n ? (exact + 0.5 * near) / n : 0;
    const extraPenalty = Math.min(0.28, (extra.length / Math.max(4, m)) * 0.5);
    let score = Math.round(100 * Math.max(0, Math.min(1, base - extraPenalty)));
    if (!m) score = 0;
    /* Accent / clarity: a near-miss word is a word heard but not pronounced clearly,
       so it counts against the accent score even when the overall score forgives it. */
    const accent = n ? Math.round(100 * Math.max(0, Math.min(1, exact / n - extraPenalty))) : 0;
    return {
      score: score, accent: accent, exact: exact, near: near, wrong: wrong, missing: missing,
      total: n, spoken: m
    };
  }

  /* Order-sensitive alignment: normal phrases and sentences. */
  function alignSeq(a, b) {
    const n = a.length, m = b.length;
    const dp = [], op = [];
    for (let i = 0; i <= n; i++) {
      dp[i] = new Array(m + 1);
      op[i] = new Array(m + 1);
      dp[i][0] = i;
      op[i][0] = 'del';
    }
    for (let j = 0; j <= m; j++) { dp[0][j] = j; op[0][j] = 'ins'; }
    for (let i = 1; i <= n; i++) {
      for (let j = 1; j <= m; j++) {
        const same = sameWord(a[i - 1], b[j - 1]);
        const near = same ? false : closeWord(a[i - 1], b[j - 1]);
        const sub = dp[i - 1][j - 1] + (same ? 0 : near ? 0.5 : 1);
        const del = dp[i - 1][j] + 1;
        const ins = dp[i][j - 1] + 1;
        if (sub <= del && sub <= ins) { dp[i][j] = sub; op[i][j] = 'sub'; }
        else if (del <= ins) { dp[i][j] = del; op[i][j] = 'del'; }
        else { dp[i][j] = ins; op[i][j] = 'ins'; }
      }
    }
    let i = n, j = m;
    const pairs = [], extra = [];
    while (i > 0 || j > 0) {
      const o = op[i][j];
      if (o === 'sub') { pairs.push({ a: a[i - 1], b: b[j - 1] }); i--; j--; }
      else if (o === 'del') { pairs.push({ a: a[i - 1], b: null }); i--; }
      else if (o === 'ins') { extra.push(b[j - 1]); j--; }
      else break;
    }
    pairs.reverse();
    extra.reverse();
    const out = pairs.map(function (p) {
      if (p.b === null) return { w: p.a, status: 'miss', said: '' };
      if (sameWord(p.a, p.b)) return { w: p.a, status: 'ok', said: p.b };
      if (closeWord(p.a, p.b)) return { w: p.a, status: 'near', said: p.b };
      return { w: p.a, status: 'wrong', said: p.b };
    });
    return { out: out, extra: extra };
  }

  /* Order-free alignment: vocabulary lists and letter drills. */
  function alignSet(a, b) {
    const used = new Array(b.length).fill(false);
    const out = [];
    for (let i = 0; i < a.length; i++) {
      const w = a[i];
      let bestJ = -1, bestScore = 9;
      for (let j = 0; j < b.length; j++) {
        if (used[j]) continue;
        const sc = sameWord(w, b[j]) ? 0 : closeWord(w, b[j]) ? 0.5 : 1;
        if (sc < bestScore) { bestScore = sc; bestJ = j; if (!sc) break; }
      }
      if (bestJ >= 0 && bestScore < 1) {
        used[bestJ] = true;
        out.push({ w: w, status: bestScore === 0 ? 'ok' : 'near', said: b[bestJ] });
      } else {
        // attach a wrong heard word for useful feedback, but never award points
        let jj = -1;
        for (let j = 0; j < b.length; j++) if (!used[j]) { jj = j; break; }
        if (jj >= 0) { used[jj] = true; out.push({ w: w, status: 'wrong', said: b[jj] }); }
        else out.push({ w: w, status: 'miss', said: '' });
      }
    }
    const extra = b.filter(function (_, j) { return !used[j]; });
    return { out: out, extra: extra };
  }

  function align(target, said, opts) {
    opts = opts || {};
    const a = words(target), b = words(said);
    const list = opts.listMode == null ? isList(target) : !!opts.listMode;
    const r = list ? alignSet(a, b) : alignSeq(a, b);
    const s = scoreOf(a, b, r.out, r.extra);
    return {
      score: s.score, accent: s.accent, words: r.out, extra: r.extra, heard: String(said || '').trim(),
      exact: s.exact, near: s.near, wrong: s.wrong, missing: s.missing,
      total: s.total, spoken: s.spoken, list: list
    };
  }

  function verdict(a) {
    if (!a.total) return { title: 'چیزی نشنیدم', text: 'دوباره امتحان کن؛ نزدیک میکروفون و واضح بگو.', tone: 'bad' };
    if (!a.spoken) return { title: 'صدایی نرسید', text: 'میکروفون را چک کن و یک بار دیگر بلندتر بگو.', tone: 'bad' };
    if (a.score >= 92) {
      if (a.accent >= 95) return { title: 'فوق‌العاده! 🎉', text: 'هم کلمه‌ها درست بود هم لهجه‌ات شبیه مدل؛ همین‌طوری ادامه بده.', tone: 'good' };
      return { title: 'عالی بود! 🎉', text: 'کلمه‌ها را درست گفتی؛ برای لهجه‌ی طبیعی‌تر، استرس هجاها را کمی بیشتر تمرین کن.', tone: 'good' };
    }
    if (a.score >= 80) {
      if (a.accent < 70) return { title: 'خیلی خوب! 👏', text: 'جمله را درست گفتی، ولی چند کلمه لهجه‌ی فارسی دارد؛ کلمه‌های رنگی را جدا و آهسته تکرار کن.', tone: 'good' };
      return { title: 'خیلی خوب! 👏', text: 'فقط چند کلمه را می‌شود واضح‌تر گفت.', tone: 'good' };
    }
    if (a.score >= 65) return { title: 'خوب بود، نزدیک شدی.', text: 'کلمه‌های رنگی را یک‌بار جدا تمرین کن و دوباره بگو.', tone: 'warn' };
    if (a.score >= 40) return { title: 'قابل قبول، ولی جای کار دارد.', text: 'اول مدل را آهسته گوش کن، بعد جمله را تکه‌تکه بگو.', tone: 'warn' };
    return { title: 'بیا آرام‌تر دوباره', text: 'عجله نکن؛ هر کلمه را جدا و شفاف بگو.', tone: 'bad' };
  }

  function tipsFor(a) {
    const bad = a.words.filter(function (w) { return w.status !== 'ok'; });
    if (!bad.length) return [];
    const pool = (bad.length ? bad : a.words).map(function (w) { return w.w; });
    const tips = [];
    const add = function (title, text) {
      if (tips.length >= 3) return;
      if (tips.some(function (t) { return t.title === title; })) return;
      tips.push({ title: title, text: text });
    };
    /* multi-word drills: the biggest cause of a failed attempt is rushing the gap */
    if (a.list && a.missing + a.wrong > 0) {
      add('بین کلمه‌ها مکث کن', 'کلمه‌ها را پشت سر هم ولی چسبیده نگو؛ بعد از هر کلمه یک مکث کوتاه (حدود نیم ثانیه) بگذار تا موتور گفتار هر کلمه را جدا بشنود.');
    }
    /* accent first: the words the recogniser heard differently are exactly where the accent leaks */
    const near = a.words.filter(function (w) { return w.status === 'near' || w.status === 'wrong'; });
    if (near.length) {
      const list = near.slice(0, 3).map(function (w) { return '«' + w.w + '»'; }).join('، ');
      add('لهجه و استرس کلمه', 'در ' + list + ' هجای تأکیددار را کمی بلندتر و کشیده‌تر بگو و بقیه‌ی هجاها را کوتاه نگه دار؛ لهجه‌ی طبیعی از همین تفاوت استرس می‌آید.');
    }
    if (a.score >= 60 && a.accent < 85) {
      add('ریتم و اتصال کلمه‌ها', 'کلمه‌ها را جدا از هم و مثل ربات نگو؛ عبارت را یک‌نفس و با ریتم طبیعی بگو (مثلاً I am ten years old با استرس روی ten و years).');
    }
    if (pool.some(function (w) { return w.indexOf('th') >= 0; })) {
      add('صدای th', 'نوک زبانت را بین دندان‌های بالا و پایین بگذار و هوا را بیرون بده؛ /θ/ مثل think، نه /s/.');
    }
    const hasV = pool.some(function (w) { return w.charAt(0) === 'v'; });
    const hasW = pool.some(function (w) { return w.charAt(0) === 'w'; });
    if (hasV && hasW) add('/v/ و /w/', 'برای /v/ دندان‌های بالا را روی لب پایین بگذار (very)؛ برای /w/ لب‌ها را گرد کن (water).');
    else if (hasV) add('صدای /v/', 'لب پایین را به دندان‌های بالا نزدیک کن و صدا را با لرزش بده: very, visit, love.');
    else if (hasW) add('صدای /w/', 'لب‌ها را گرد کن و بدون برخورد دندان‌ها بگو: water, work, would.');
    if (pool.some(function (w) { return /ed$/.test(w); })) {
      add('پایان -ed', 'پایان کلمه را واضح بگو: worked = /wɜːrkt/، played = /pleɪd/، wanted = /ˈwɒntɪd/.');
    }
    if (pool.some(function (w) { return /(ee|ea|oo)/.test(w); })) {
      add('صدای کشیده', 'صدای /iː/ را بکش (sheep) ولی /ɪ/ کوتاه است (ship)؛ /uː/ را هم کشیده بگو (food).');
    }
    if (pool.some(function (w) { return /^r|r$/.test(w); })) {
      add('صدای /r/', 'نوک زبانت را عقب نگه دار و به سقف دهان نزن؛ /r/ شبیه «ر» غلتیده‌ی فارسی نیست.');
    }
    if (a.missing > 0) add('کلمه‌ها را جدا بگو', 'جمله را به تکه‌های کوتاه بشکن و هر تکه را یک‌بار واضح بگو، بعد پشت هم.');
    if (a.score < 55) add('آرام و شفاف', 'اول با دکمه‌ی 🐢 مدل را بشنو، بعد جمله را آرام و کمی بلندتر تکرار کن.');
    return tips;
  }

  function assess(target, said, opts) {
    const a = align(target, said, opts);
    a.verdict = verdict(a);
    a.tips = tipsFor(a);
    return a;
  }

  function best(target, alternatives, opts) {
    let top = null;
    (alternatives || []).forEach(function (t) {
      if (!t) return;
      const r = assess(target, t, opts);
      if (!top || r.score > top.score || (r.score === top.score && r.extra.length < top.extra.length)) top = r;
    });
    return top || assess(target, '', opts);
  }

  /* ───────── recognition ───────── */
  let session = null, seq = 0;

  function mkErr(code) { const e = new Error(code); e.code = code; return e; }

  function nativeBridge() { return !!(window.AndroidSTT && typeof window.AndroidSTT.start === 'function'); }

  function nativeAvailable() {
    if (!nativeBridge()) return false;
    try { return !!window.AndroidSTT.available(); } catch (e) { return false; }
  }

  function webSR() { return !!(window.SpeechRecognition || window.webkitSpeechRecognition); }

  function available() { return nativeAvailable() || webSR(); }

  function settle(s, err, res) {
    if (!s || s.done) return;
    s.done = true;
    clearTimeout(s.timer);
    if (session === s) session = null;
    if (err) s.reject(err); else s.resolve(res);
  }

  function abort() {
    const s = session;
    if (!s) return;
    settle(s, mkErr('aborted'), null);
    if (s.ctrl) { try { s.ctrl.stop(); } catch (e) { /* ignore */ } }
  }

  function startNative(timeout, opts) {
    return new Promise(function (resolve, reject) {
      const id = ++seq;
      const s = {
        id: id, via: 'android', done: false, resolve: resolve, reject: reject, timer: 0,
        onPartial: opts && opts.onPartial,
        ctrl: { stop: function () { try { window.AndroidSTT.stop(); } catch (e) { /* ignore */ } } }
      };
      session = s;
      s.timer = setTimeout(function () {
        try { s.ctrl.stop(); } catch (e) { /* ignore */ }
        settle(s, mkErr('timeout'), null);
      }, timeout);
      try { window.AndroidSTT.start(id, 'en-US'); }
      catch (e) { settle(s, mkErr('native'), null); }
    });
  }

  function startWeb(timeout, opts) {
    return new Promise(function (resolve, reject) {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      let rec;
      try { rec = new SR(); } catch (e) { reject(mkErr('unsupported')); return; }
      /* Continuous + interim results is the whole trick for multi-word drills:
         a one-shot recogniser closes after the first short pause and only the
         first word survives. Here every final chunk is accumulated and the take
         closes on a silence window (or the hard timeout), not on the first pause. */
      rec.lang = 'en-US';
      rec.interimResults = true;
      rec.continuous = true;
      rec.maxAlternatives = 4;
      const s = {
        id: ++seq, via: 'web', done: false, resolve: resolve, reject: reject, timer: 0,
        onPartial: opts && opts.onPartial,
        ctrl: { stop: function () { try { rec.stop(); } catch (e) { /* ignore */ } } }
      };
      session = s;
      let finals = [];        // alt[0] of every final chunk
      let altLists = [];      // every alternative of every final chunk
      let interim = '';
      let lastLive = '';
      let silence = 0;
      let stopping = false;

      function liveText() {
        const done = finals.join(' ').trim();
        return (done + ' ' + interim).trim();
      }

      function deliver() {
        const base = liveText();
        if (base) {
          const alts = [base];
          try {
            const most = altLists.reduce(function (n, l) { return Math.max(n, l.length); }, 1);
            for (let k = 1; k < Math.min(most, 4); k++) {
              let v = altLists.map(function (l) { return l[k] || l[0] || ''; }).filter(Boolean).join(' ').trim();
              if (v && alts.indexOf(v) < 0) alts.push(v);
            }
          } catch (e) { /* ignore */ }
          settle(s, null, { alternatives: alts, via: 'web' });
        } else {
          settle(s, mkErr('no-speech'), null);
        }
      }

      function armSilence(ms) {
        clearTimeout(silence);
        silence = setTimeout(function () {
          if (s.done) return;
          stopping = true;
          try { rec.stop(); } catch (e) { /* ignore */ }
          deliver();
        }, ms);
      }

      s.timer = setTimeout(function () {
        clearTimeout(silence);
        if (liveText()) { stopping = true; try { rec.stop(); } catch (e) { /* ignore */ } deliver(); }
        else { try { rec.abort(); } catch (e) { /* ignore */ } settle(s, mkErr('timeout'), null); }
      }, timeout);

      rec.onresult = function (ev) {
        let touched = false;
        try {
          const start = typeof ev.resultIndex === 'number' ? ev.resultIndex : 0;
          for (let i = start; i < ev.results.length; i++) {
            const r = ev.results[i];
            if (!r) continue;
            const list = [];
            for (let k = 0; k < r.length; k++) {
              const t = String(r[k] && r[k].transcript || '').trim();
              if (t) list.push(t);
            }
            if (r.isFinal) {
              // guard against a browser repeating the same final chunk
              if (list.length && list[0] !== finals[finals.length - 1]) {
                finals.push(list[0]);
                altLists.push(list);
              }
              interim = '';
            } else if (list.length) {
              interim = list[0];
            }
            touched = true;
          }
        } catch (e) { /* ignore */ }
        const live = liveText();
        if (touched && live !== lastLive) {
          lastLive = live;
          if (s.onPartial) { try { s.onPartial(live); } catch (e) { /* ignore */ } }
        }
        if (touched) armSilence(opts && opts.silenceMs ? opts.silenceMs : 1500);
      };
      rec.onerror = function (ev) {
        const code = ev && ev.error === 'not-allowed' ? 'not-allowed' : ev && ev.error === 'audio-capture' ? 'no-mic' :
          ev && ev.error === 'network' ? 'network' : ev && ev.error === 'aborted' ? 'aborted' : ev && ev.error === 'no-speech' ? 'no-speech' : 'error';
        clearTimeout(silence);
        if (code === 'no-speech' && liveText()) { deliver(); return; }
        if (code === 'aborted' && (stopping || liveText())) { deliver(); return; }
        settle(s, mkErr(code), null);
      };
      rec.onend = function () {
        clearTimeout(silence);
        if (s.done) return;
        if (liveText()) deliver();
        else settle(s, mkErr('no-speech'), null);
      };
      try { rec.start(); } catch (e) { settle(s, mkErr('busy'), null); }
    });
  }

  function recognize(opts) {
    opts = opts || {};
    const timeout = Math.max(7000, Math.min(30000, opts.timeout || (isList(opts.text) ? 22000 : 16000)));
    if (session) abort();
    if (nativeAvailable()) return startNative(timeout, opts);
    if (webSR()) return startWeb(timeout, opts);
    if (nativeBridge()) return Promise.reject(mkErr('native-unavailable'));
    return Promise.reject(mkErr('unsupported'));
  }

  /* The native wrapper streams partial guesses so the UI can show live text
     while the learner is still speaking (multi-word drills need this). */
  window.__sttPartial = function (id, text) {
    const s = session;
    if (!s || s.via !== 'android' || s.id !== id || s.done) return;
    if (s.onPartial) { try { s.onPartial(String(text == null ? '' : text).trim()); } catch (e) { /* ignore */ } }
  };

  window.__sttResult = function (id, alts, ok, error) {
    const s = session;
    if (!s || s.via !== 'android' || s.id !== id || s.done) return;
    if (!ok) {
      let code = 'error';
      if (error === 7 || error === 6) code = 'no-speech';
      else if (error === 2 || error === 1) code = 'network';
      else if (error === 8) code = 'busy';
      else if (error === 9 || error === -9) code = 'not-allowed';
      else if (error === -2) code = 'native-unavailable';
      else if (error === -3) code = 'native';
      settle(s, mkErr(code), null);
      return;
    }
    const list = [];
    if (Object.prototype.toString.call(alts) === '[object Array]') {
      for (let i = 0; i < alts.length; i++) { const t = String(alts[i] || '').trim(); if (t) list.push(t); }
    }
    if (!list.length) { settle(s, mkErr('no-speech'), null); return; }
    settle(s, null, { alternatives: list, via: 'android' });
  };

  /* ───────── stats ───────── */
  function speechState() {
    const s = LL.Store && LL.Store.s;
    if (!s) return { attempts: 0, sum: 0, best: 0, prompts: {}, days: {} };
    if (!s.speech) s.speech = { attempts: 0, sum: 0, best: 0, prompts: {}, days: {} };
    if (!s.speech.prompts) s.speech.prompts = {};
    if (!s.speech.days) s.speech.days = {};
    return s.speech;
  }

  function record(promptId, score) {
    const sp = speechState();
    if (!LL.Store || !LL.Store.s) return;
    score = Math.max(0, Math.min(100, Math.round(score || 0)));
    sp.attempts = (sp.attempts || 0) + 1;
    sp.sum = (sp.sum || 0) + score;
    sp.best = Math.max(sp.best || 0, score);
    if (promptId) {
      const p = sp.prompts[promptId] || { tries: 0, best: 0 };
      p.tries = (p.tries || 0) + 1;
      p.best = Math.max(p.best || 0, score);
      p.last = score;
      sp.prompts[promptId] = p;
    }
    const day = LL.dateKey ? LL.dateKey() : new Date().toISOString().slice(0, 10);
    sp.days[day] = (sp.days[day] || 0) + 1;
    const keys = Object.keys(sp.days).sort();
    while (keys.length > 60) delete sp.days[keys.shift()];
    LL.Store.after();
  }

  function stats() {
    const sp = speechState();
    const day = LL.dateKey ? LL.dateKey() : new Date().toISOString().slice(0, 10);
    return {
      attempts: sp.attempts || 0,
      avg: sp.attempts ? Math.round(sp.sum / sp.attempts) : 0,
      best: sp.best || 0,
      today: sp.days[day] || 0,
      prompts: sp.prompts || {}
    };
  }

  /* ───────── UI widget ───────── */
  function errText(code) {
    switch (code) {
      case 'unsupported': return 'این مرورگر تشخیص گفتار ندارد؛ با Chrome/Edge یا نسخه‌ی اندروید امتحان کن.';
      case 'native-unavailable': return 'موتور تشخیص گفتار روی این گوشی نصب نیست. از تنظیمات اندروید، «Google» یا «Speech Recognition» را فعال کن.';
      case 'not-allowed': return 'اجازه‌ی میکروفون داده نشد. از تنظیمات، اجازه‌ی میکروفون را برای لینگولب روشن کن.';
      case 'no-mic': return 'میکروفون پیدا نشد یا در دسترس نیست.';
      case 'no-speech': return 'چیزی نشنیدم؛ یک‌بار نزدیک‌تر و واضح‌تر بگو.';
      case 'network': return 'تشخیص گفتار به اینترنت نیاز دارد (یا سرویس گفتار گوشی در دسترس نیست).';
      case 'busy': return 'الان مشغول گوش دادنم؛ یک لحظه صبر کن.';
      case 'timeout': return 'خیلی طول کشید؛ دوباره امتحان کن.';
      case 'aborted': return 'متوقف شد.';
      default: return 'تشخیص گفتار انجام نشد؛ دوباره امتحان کن.';
    }
  }

  function check(target, opts) {
    opts = opts || {};
    const h = LL.h;
    const parts = listParts(target);
    const multi = parts.length > 1;
    const box = h('div', { class: 'speech-check' });
    const head = h('div', { class: 'speech-head' },
      h('span', { class: 'speech-ico', text: '🎯' }),
      h('b', {}, 'تصحیح صحبت'),
      h('span', { class: 'tag', text: opts.tag || 'Pronunciation' }));
    const hint = h('p', { class: 'muted small speech-hint' }, opts.hint || (multi
      ? 'دکمه را بزن و کلمه‌ها را با یک مکث کوتاه پشت سر هم بگو؛ اگر سخت بود «کلمه‌به‌کلمه» را امتحان کن.'
      : 'دکمه را بزن و جمله را واضح بگو؛ متن شنیده‌شده و اشکال‌ها را نشان می‌دهم.'));
    const guide = h('details', { class: 'speech-guide' },
      h('summary', {}, '❓ چطور بگم که درست تشخیص بده؟'),
      h('ul', { class: 'bullets' },
        multi ? h('li', {}, 'کلمه‌ها را پشت هم ولی «جدا» بگو؛ بین هر دو کلمه حدود نیم ثانیه مکث کن. یک‌نفس و تند گفتن، بدترین حالت برای تشخیص است.') : null,
        h('li', {}, 'اول 🔊 را بزن و مدل را گوش کن؛ بعد همان ریتم را تکرار کن.'),
        h('li', {}, 'هر کلمه را کامل تمام کن؛ وسط کلمه مکث نکن و آخر کلمه را نخور.'),
        h('li', {}, 'دهان حدود ۱۰ تا ۱۵ سانت از میکروفون باشد و محیط ساکت باشد.'),
        h('li', {}, 'اگر باز تشخیص نداد، «🧩 کلمه‌به‌کلمه» را بزن؛ هر کلمه را جدا می‌پرسد و بعد همه را با هم نمره می‌دهد.'),
        opts.passScore ? h('li', {}, 'برای رد شدن این مرحله به نمره‌ی ' + (LL.faNum ? LL.faNum(opts.passScore) : opts.passScore) + ' یا بالاتر نیاز داری.') : null));
    const btn = h('button', { class: 'btn primary speech-listen', type: 'button' }, '🎤 بگو تا تصحیح کنم');
    const wbtn = multi ? h('button', { class: 'btn ghost speech-word-btn', type: 'button' }, '🧩 کلمه‌به‌کلمه بگو') : null;
    const status = h('div', { class: 'speech-status muted small' }, '');
    const live = h('div', { class: 'speech-live', dir: 'ltr' });
    const out = h('div', { class: 'speech-out' });
    let busy = false, passed = false, wbusy = false, at = 0, panel = null;
    const heard = [];

    function commit(a, via) {
      render(a, via);
      record(opts.promptId, a.score);
      if (opts.onScore) opts.onScore(a.score, a);
      if (!passed && opts.passScore && a.score >= opts.passScore) {
        passed = true;
        const badge = h('div', { class: 'speech-auto' }, '✅ نمره‌ی ' + (LL.faNum ? LL.faNum(a.score) : a.score) + ' — خودکار رفتیم مرحله‌ی بعد');
        out.append(badge);
        LL.autoDir(badge);
        if (opts.onPass) opts.onPass(a.score, a);
      }
    }

    async function start() {
      if (wbusy) return;
      if (busy) { abort(); return; }
      if (LL.Mic && LL.Mic.active) { status.textContent = 'اول ضبط را تمام کن، بعد تصحیح.'; return; }
      if (!available()) { status.textContent = errText(nativeBridge() ? 'native-unavailable' : 'unsupported'); return; }
      LL.clear(out);
      LL.Audio.stop();
      busy = true;
      if (wbtn) wbtn.disabled = true;
      btn.classList.add('on');
      LL.setLabel(btn, 'stop', 'توقف');
      live.textContent = '';
      LL.setRich(status, multi ? '🎧 گوش می‌دهم… کلمه‌ها را با مکث کوتاه بگو.' : '🎧 گوش می‌دهم… واضح و کمی بلندتر بگو.');
      try {
        const r = await recognize({
          text: target,
          timeout: multi ? 22000 : 16000,
          silenceMs: 1500,
          onPartial: function (t) {
            live.textContent = t || '';
            if (multi && t) {
              const n = best(target, [t]).missing;
              LL.setRich(status, n
                ? '🎧 گوش می‌دهم… ' + (LL.faNum ? LL.faNum(parts.length - n) : parts.length - n) + ' از ' + (LL.faNum ? LL.faNum(parts.length) : parts.length) + ' کلمه'
                : '🎧 همه را شنیدم؛ ادامه بده…');
            }
          }
        });
        const a = best(target, r.alternatives);
        commit(a, r.via);
      } catch (e) {
        if (e && e.code === 'aborted') status.textContent = 'متوقف شد.';
        else status.textContent = errText(e && e.code);
      } finally {
        busy = false;
        live.textContent = '';
        if (wbtn) wbtn.disabled = false;
        btn.classList.remove('on');
        LL.setLabel(btn, 'mic', 'بگو تا تصحیح کنم');
      }
    }

    /* ── word-by-word mode: one word per take, built for multi-word drills ── */
    function buildWords() {
      if (panel) return panel;
      panel = h('div', { class: 'swm' });
      const chips = h('div', { class: 'swm-chips', dir: 'ltr' });
      const count = h('div', { class: 'swm-count muted small' });
      const current = h('div', { class: 'swm-current', dir: 'ltr' });
      const note = h('div', { class: 'swm-note muted small' }, 'هر بار فقط یک کلمه می‌پرسم؛ همین که شنید، خودش می‌رود کلمه‌ی بعد.');
      const mic = h('button', { class: 'btn primary swm-mic', type: 'button' }, '🎤 این کلمه را بگو');
      const model = h('button', { class: 'btn ghost', type: 'button' }, '🔊 مدل');
      const again = h('button', { class: 'btn ghost', type: 'button' }, '↺ از اول');
      const close = h('button', { class: 'icon-btn swm-close', type: 'button', 'aria-label': 'بستن' }, '✕');

      function paint() {
        LL.clear(chips);
        parts.forEach(function (w, i) {
          chips.append(h('span', { class: 'swm-chip' + (i < at ? ' done' : i === at ? ' now' : '') }, w));
        });
        if (at < parts.length) {
          current.textContent = parts[at];
          mic.disabled = false;
          LL.setLabel(mic, 'mic', 'این کلمه را بگو');
        } else {
          LL.setRich(current, '✅ ' + (LL.faNum ? LL.faNum(parts.length) : parts.length) + ' از ' + (LL.faNum ? LL.faNum(parts.length) : parts.length));
          mic.disabled = true;
          mic.textContent = 'تمام شد';
        }
        count.textContent = (LL.faNum ? LL.faNum(Math.min(at, parts.length)) : Math.min(at, parts.length)) + ' / ' + (LL.faNum ? LL.faNum(parts.length) : parts.length);
      }

      async function listenOne() {
        if (wbusy || busy || at >= parts.length) return;
        if (!available()) { note.textContent = errText(nativeBridge() ? 'native-unavailable' : 'unsupported'); return; }
        wbusy = true;
        mic.disabled = true;
        LL.setLabel(mic, 'stop', 'در حال گوش دادن…');
        LL.setRich(note, '🎧 فقط «' + parts[at] + '» را بگو.');
        live.textContent = '';
        LL.Audio.stop();
        try {
          const r = await recognize({
            text: parts[at],
            timeout: 9000,
            silenceMs: 1200,
            onPartial: function (t) { live.textContent = t || ''; }
          });
          const a = best(parts[at], r.alternatives);
          if (a.score >= 50) {
            heard[at] = a.heard || parts[at];
            at++;
            LL.setRich(note, '✅ آفرین!');
            if (LL.Audio.sfx) LL.Audio.sfx('ok');
          } else {
            note.textContent = 'دوباره؛ «' + parts[at] + '» را واضح‌تر و بلندتر بگو.';
          }
        } catch (e) {
          if (e && e.code === 'aborted') note.textContent = 'متوقف شد.';
          else note.textContent = errText(e && e.code);
        }
        wbusy = false;
        live.textContent = '';
        paint();
        if (at >= parts.length) finishWords();
      }

      function finishWords() {
        const said = heard.map(function (x) { return x || ''; }).filter(Boolean).join(' ');
        if (!said) return;
        const a = best(target, [said], { listMode: true });
        LL.clear(out);
        commit(a, 'words');
        status.textContent = 'همه‌ی کلمه‌ها را گفتی ✓';
      }

      mic.addEventListener('click', listenOne);
      model.addEventListener('click', function () { LL.Audio.say(parts[at] || target, { rate: 0.62 }); });
      again.addEventListener('click', function () {
        at = 0; heard.length = 0; LL.clear(out); live.textContent = '';
        note.textContent = 'از اول؛ هر بار فقط یک کلمه.';
        paint();
      });
      close.addEventListener('click', function () { panel.remove(); panel = null; at = 0; heard.length = 0; live.textContent = ''; });
      panel.append(
        h('div', { class: 'swm-head' }, h('b', {}, '🧩 کلمه‌به‌کلمه'), count, close),
        chips, current,
        h('div', { class: 'swm-actions' }, model, mic, again),
        note);
      paint();
      return panel;
    }

    function openWords() {
      if (busy) return;
      if (LL.Mic && LL.Mic.active) { status.textContent = 'اول ضبط را تمام کن، بعد تصحیح.'; return; }
      const p = buildWords();
      if (!p.isConnected) box.append(p);
      p.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function render(a, via) {
      status.textContent = via === 'android' ? 'شنیده شد ✓ (تشخیص گفتار گوشی)' : via === 'words' ? 'نتیجه‌ی کلمه‌به‌کلمه ✓' : 'شنیده شد ✓';
      const ring = h('div', { class: 'score-ring' }, h('b', {}, LL.faNum ? LL.faNum(a.score) : String(a.score)));
      ring.style.setProperty('--p', String(a.score));
      ring.classList.add(a.score >= 80 ? 'good' : a.score >= 55 ? 'warn' : 'bad');
      const v = h('div', { class: 'speech-verdict' }, h('b', {}, a.verdict.title), h('div', { class: 'muted small' }, a.verdict.text));
      out.append(h('div', { class: 'speech-score ' + a.verdict.tone }, ring, v));

      const accent = h('div', { class: 'speech-accent' + (a.accent >= 90 ? ' good' : a.accent >= 70 ? ' warn' : ' bad') },
        '🎙 لهجه و وضوح: ', h('b', {}, (LL.faNum ? LL.faNum(a.accent) : a.accent) + '٪'));
      out.append(accent);

      out.append(h('div', { class: 'speech-heard' }, 'شنیدم: ', h('b', { dir: 'ltr' }, a.heard || '—')));

      const chips = h('div', { class: 'speech-words', dir: 'ltr' });
      a.words.forEach(function (w) {
        const el = h('span', { class: 'sw ' + w.status, title: w.said ? 'شنیدم: ' + w.said : 'گفته نشد' }, w.w);
        if ((w.status === 'wrong' || w.status === 'near') && w.said && w.said !== w.w) el.append(h('small', {}, ' → ' + w.said));
        chips.append(el);
      });
      out.append(chips);

      const fixes = [];
      const missing = a.words.filter(function (w) { return w.status === 'miss'; }).map(function (w) { return w.w; });
      if (missing.length) fixes.push(h('div', {}, h('span', { class: 'fx miss' }, '❌ نگفتی: '), h('b', { dir: 'ltr' }, missing.join(', '))));
      a.words.forEach(function (w) {
        if (w.status === 'wrong' && w.said && fixes.length < 5) {
          fixes.push(h('div', {}, h('span', { class: 'fx wrong' }, '🔁 '), 'گفتی ', h('b', { dir: 'ltr' }, w.said), ' → درست ', h('b', { dir: 'ltr' }, w.w)));
        }
      });
      if (a.extra.length) fixes.push(h('div', {}, h('span', { class: 'fx extra' }, '➕ اضافه: '), h('b', { dir: 'ltr' }, a.extra.slice(0, 6).join(', '))));
      if (fixes.length) out.append(h('div', { class: 'speech-fixes' }, fixes));

      if (a.tips.length) {
        out.append(h('div', { class: 'speech-tips' }, h('div', { class: 'speech-tips-title' }, '💡 نکته‌ی تلفظ'),
          a.tips.map(function (t) { return h('div', { class: 'speech-tip' }, h('b', {}, t.title), h('div', {}, t.text)); })));
      }

      const actions = [h('button', { class: 'btn primary', type: 'button', onclick: start }, '🔁 دوباره بگو'),
        h('button', { class: 'btn ghost', type: 'button', onclick: function () { LL.Audio.say(target, { rate: 0.62 }); } }, '🐢 مدل را بشنو')];
      if (multi) actions.push(h('button', { class: 'btn ghost', type: 'button', onclick: openWords }, '🧩 کلمه‌به‌کلمه'));
      out.append(h('div', { class: 'speech-actions' }, actions));
    }

    btn.addEventListener('click', start);
    if (wbtn) wbtn.addEventListener('click', openWords);
    box.append(head, guide, hint, btn);
    if (wbtn) box.append(wbtn);
    box.append(status, live, out);
    return box;
  }

  LL.Speech = {
    available: available,
    via: function () { return nativeAvailable() ? 'android' : webSR() ? 'web' : 'none'; },
    recognize: recognize,
    abort: abort,
    assess: assess,
    best: best,
    tips: tipsFor,
    stats: stats,
    record: record,
    check: check,
    _norm: norm,
    _words: words,
    _align: align,
    _isList: isList,
    _listParts: listParts
  };
})(window);

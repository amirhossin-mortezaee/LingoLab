/* LingoLab — audio: browser speech (TTS) for words & sentences, pre-generated clips for letters & phonemes, sound effects */
(function (window) {
  'use strict';
  const LL = (window.LL = window.LL || {});

  // Fallbacks if a clip file is ever missing: text that TTS reads as the letter name / the sound
  const LETTER_TTS = { a: 'ay', b: 'bee', c: 'see', d: 'dee', e: 'ee', f: 'eff', g: 'gee', h: 'aitch', i: 'eye', j: 'jay', k: 'kay', l: 'ell', m: 'em', n: 'en', o: 'oh', p: 'pee', q: 'cue', r: 'are', s: 'ess', t: 'tee', u: 'you', v: 'vee', w: 'double u', x: 'ex', y: 'why', z: 'zee' };
  const PH_TTS = { p: 'puh', b: 'buh', t: 'tuh', d: 'duh', k: 'kuh', g: 'guh', f: 'fff', v: 'vvv', th: 'th', dh: 'the', s: 'sss', z: 'zzz', sh: 'shh', zh: 'zh', h: 'hah', ch: 'ch', jh: 'juh', m: 'mmm', n: 'nnn', ng: 'ng', l: 'lll', r: 'rrr', y: 'yuh', w: 'wuh', ae: 'a', eh: 'e', ih: 'i', aa: 'o', ah: 'u', ax: 'a', uh: 'oo', iy: 'ee', ao: 'aw', uw: 'oo', er: 'er', ey: 'ay', ay: 'eye', oy: 'oy', aw: 'ow', ow: 'oh' };

  const Audio = (LL.Audio = {
    voices: [],
    voice: null,
    supported: 'speechSynthesis' in window,
    token: 0,
    speaking: false,
    _ctx: null,

    init() {
      if (!this.supported) return;
      const load = () => { this.voices = window.speechSynthesis.getVoices().filter((v) => /^en/i.test(v.lang || '')); this.pick(); };
      load();
      window.speechSynthesis.addEventListener('voiceschanged', load);
      // iOS only lets speech start from a user gesture — unlock once on the first tap
      const unlock = () => {
        try { window.speechSynthesis.speak(new SpeechSynthesisUtterance(' ')); } catch (e) { /* ignore */ }
        document.removeEventListener('pointerdown', unlock);
      };
      document.addEventListener('pointerdown', unlock);
    },

    rank(v) {
      const n = (v.name || '').toLowerCase(), lang = (v.lang || '').toLowerCase();
      let s = 0;
      if (lang.indexOf('en-us') === 0) s += 30; else if (lang.indexOf('en-gb') === 0) s += 26; else if (lang.indexOf('en') === 0) s += 20;
      if (/natural|neural|online/.test(n)) s += 40;
      if (/google/.test(n)) s += 30;
      if (/samantha|daniel|karen|moira|tessa|ava|allison|susan|alex|fiona|serena|jamie|oliver|kate/.test(n)) s += 22;
      if (/aria|jenny|guy|ana|andrew|brian|christopher|erica|michelle|roger|steffan|emma/.test(n)) s += 10;
      if (/zira|david|mark|hazel|george|libby|sonia|ryan/.test(n)) s += 8;
      if (v.localService) s += 1;
      return s;
    },
    pick() {
      const want = LL.Store.s.settings.voice;
      let v = want && this.voices.find((x) => x.name === want);
      if (!v) v = this.voices.slice().sort((a, b) => this.rank(b) - this.rank(a))[0] || null;
      this.voice = v;
      return v;
    },
    voiceName() { return this.voice ? this.voice.name.replace(/\s*-\s*English.*$/i, '').replace(/^Microsoft\s+/, '').replace(/\s+Online\s*\(Natural\)/i, '') : 'صدای پیش‌فرض'; },

    /** Speaks text. Resolves true when the whole text finished, false if it was cut off. */
    say(text, o) {
      o = o || {};
      return new Promise((resolve) => {
        text = String(text == null ? '' : text).trim();
        if (!text) return resolve(false);
        this.stop();
        if (!this.supported) return resolve(false);
        const rate = o.rate || LL.Store.s.settings.rate;
        const chunks = this.chunks(this.prep(text, o.rate ? true : false));
        const id = ++this.token;
        let i = 0;
        const next = () => {
          if (id !== this.token) return resolve(false);
          if (i >= chunks.length) { this.speaking = false; return resolve(true); }
          const u = new SpeechSynthesisUtterance(chunks[i++]);
          u.lang = (this.voice && this.voice.lang) || 'en-US';
          if (this.voice) u.voice = this.voice;
          u.rate = rate;
          u.pitch = o.pitch || 1;
          this.speaking = true;
          u.onend = next;
          u.onerror = (e) => { if (e.error === 'interrupted' || e.error === 'canceled') return resolve(false); next(); };
          window.speechSynthesis.speak(u);
        };
        next();
      });
    },
    stop() {
      this.token++;
      this.speaking = false;
      if (this.supported) { try { window.speechSynthesis.cancel(); } catch (e) { /* ignore */ } }
      if (this._el) { this._el.pause(); this._el = null; }
    },
    /** Single letters are read as words by TTS, so map them to their names. */
    prep(text, slow) {
      if (text.length === 1 && LETTER_TTS[text.toLowerCase()]) return LETTER_TTS[text.toLowerCase()];
      return text;
    },
    chunks(text) {
      const parts = text.match(/[^.!?\n]+[.!?]*["”’)]?\s*|["”’)]+\s*|\n+/g) || [text];
      const out = [];
      let cur = '';
      for (const p of parts) {
        if ((cur + p).length > 200 && cur) { out.push(cur.trim()); cur = p; } else cur += p;
      }
      if (cur.trim()) out.push(cur.trim());
      return out.length ? out : [text];
    },
    /** Slow replay button support. */
    saySlow(text) { return this.say(text, { rate: 0.58 }); },

    /** Plays a pre-generated clip; resolves false if it cannot be played. */
    file(src) {
      return new Promise((resolve) => {
        this.stop();
        // NB: this module's own name shadows the global Audio constructor, so use window.Audio.
        const el = new window.Audio();
        const id = this.token;
        el.preload = 'auto';
        el.src = src;
        this._el = el;
        el.onended = () => resolve(id === this.token);
        el.onerror = () => { if (this._el === el) this._el = null; resolve(false); };
        const played = el.play();
        if (played && played.catch) played.catch(() => { if (this._el === el) this._el = null; resolve(false); });
      });
    },
    teacher() { return LL.Store.s.settings.teacher === 'm' ? 'm' : 'f'; },
    async letter(ch) {
      ch = String(ch).toLowerCase();
      const ok = await this.file(LL.ASSET + 'letters/' + this.teacher() + '-' + ch + '.mp3');
      if (!ok) await this.say(LETTER_TTS[ch] || ch);
      return ok;
    },
    async phoneme(code) {
      const ok = await this.file(LL.ASSET + 'phonemes/' + this.teacher() + '-' + code + '.mp3');
      if (!ok) await this.say(PH_TTS[code] || code);
      return ok;
    },

    /* sound effects (synthesised, no files) */
    ctx() {
      if (!this._ctx) { try { this._ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } }
      if (this._ctx.state === 'suspended') this._ctx.resume().catch(() => {});
      return this._ctx;
    },
    tone(f, at, dur, type, gain) {
      const c = this._ctx, o = c.createOscillator(), g = c.createGain();
      o.type = type || 'sine';
      o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, at);
      g.gain.exponentialRampToValueAtTime(gain || 0.12, at + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
      o.connect(g); g.connect(c.destination);
      o.start(at); o.stop(at + dur + 0.02);
    },
    sfx(name) {
      if (!LL.Store.s.settings.sfx) return;
      const c = this.ctx();
      if (!c) return;
      const t = c.currentTime;
      if (name === 'ok') { this.tone(660, t, 0.1); this.tone(880, t + 0.09, 0.16); }
      else if (name === 'bad') { this.tone(196, t, 0.2, 'triangle', 0.09); }
      else if (name === 'win') { [523, 659, 784, 1047].forEach((f, i) => this.tone(f, t + i * 0.11, 0.22)); }
      else if (name === 'tap') { this.tone(520, t, 0.045, 'sine', 0.05); }
    }
  });

  /* Native Android bridge: WebView has no Web Speech API. The APK wrapper exposes
     window.AndroidTTS with speak(text, rate, id) / stop() and calls __ttsDone(id, ok). */
  if (window.AndroidTTS && typeof window.AndroidTTS.speak === 'function') {
    const A = LL.Audio;
    const pending = {};
    let seq = 0;

    window.__ttsDone = function (id, ok) {
      const cb = pending[id];
      if (cb) { delete pending[id]; cb(ok !== false); }
    };
    const resolveAll = (ok) => {
      Object.keys(pending).forEach((k) => { const cb = pending[k]; delete pending[k]; cb(ok); });
    };

    const webStop = A.stop.bind(A);
    A.supported = true;
    // WebView may expose speechSynthesis with no voices; native TTS needs no init.
    A.init = function () { };
    A.stop = function () {
      resolveAll(false);
      try { window.AndroidTTS.stop(); } catch (e) { /* ignore */ }
      webStop();
    };
    A.say = function (text, o) {
      text = String(text == null ? '' : text).trim();
      if (!text) return Promise.resolve(false);
      resolveAll(false);
      webStop();
      const rate = Math.min(1.5, Math.max(0.5, (o && o.rate) || LL.Store.s.settings.rate || 1));
      const id = ++seq;
      return new Promise((resolve) => {
        let timer = null;
        pending[id] = (ok) => { if (timer) clearTimeout(timer); resolve(ok); };
        timer = setTimeout(() => {
          if (pending[id]) { delete pending[id]; resolve(false); }
        }, Math.min(45000, Math.max(8000, text.length * 140)));
        try { window.AndroidTTS.speak(text, rate, id); }
        catch (e) { if (pending[id]) { delete pending[id]; clearTimeout(timer); resolve(false); } }
      });
    };
    A.saySlow = (text) => A.say(text, { rate: 0.58 });
  }
})(window);

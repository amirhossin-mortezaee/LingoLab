/* LingoLab — microphone: recording with a live level meter, plus optional browser speech recognition */
(function (window, navigator) {
  'use strict';
  const LL = (window.LL = window.LL || {});

  LL.Mic = {
    supported: !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder),
    recSupported: (function () { try { return !!(window.SpeechRecognition || window.webkitSpeechRecognition); } catch (e) { return false; } })(),
    stream: null,
    rec: null,
    chunks: [],
    active: false,
    level: 0,
    voicedMs: 0,
    startedAt: 0,
    _raf: 0,
    _ctx: null,

    /** Asks for permission and starts recording. onLevel(0..1) is called every frame. */
    async start(onLevel) {
      if (!this.supported) { const e = new Error('میکروفون در این مرورگر پشتیبانی نمی‌شه.'); e.code = 'unsupported'; throw e; }
      this.release();
      try {
        this.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
      } catch (err) {
        const e = new Error(err && err.name === 'NotAllowedError' ? 'اجازه‌ی میکروفون داده نشد. از تنظیمات مرورگر اجازه بده.' : 'میکروفون پیدا نشد یا در دسترس نیست.');
        e.code = (err && err.name) || 'failed';
        throw e;
      }
      const AC = window.AudioContext || window.webkitAudioContext;
      this._ctx = this._ctx || new AC();
      if (this._ctx.state === 'suspended') this._ctx.resume().catch(() => {});
      const src = this._ctx.createMediaStreamSource(this.stream);
      const an = (this.analyser = this._ctx.createAnalyser());
      an.fftSize = 512;
      src.connect(an);
      const mime = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus'].find((m) => MediaRecorder.isTypeSupported(m)) || '';
      this.chunks = [];
      this.rec = new MediaRecorder(this.stream, mime ? { mimeType: mime } : undefined);
      this.rec.ondataavailable = (e) => { if (e.data && e.data.size) this.chunks.push(e.data); };
      this.rec.start(100);
      this.active = true;
      this.voicedMs = 0;
      this.startedAt = performance.now();
      const buf = new Uint8Array(an.frequencyBinCount);
      let last = performance.now();
      const loop = (t) => {
        if (!this.active) return;
        an.getByteTimeDomainData(buf);
        let sum = 0;
        for (let i = 0; i < buf.length; i++) { const v = (buf[i] - 128) / 128; sum += v * v; }
        const rms = Math.sqrt(sum / buf.length);
        this.level = Math.min(1, rms * 3.2);
        const dt = t - last;
        last = t;
        if (rms > 0.03) this.voicedMs += dt;
        if (onLevel) onLevel(this.level);
        this._raf = requestAnimationFrame(loop);
      };
      this._raf = requestAnimationFrame(loop);
    },

    /** Stops recording and resolves with { blob, url, ms, voicedMs }. */
    stop() {
      return new Promise((resolve) => {
        const rec = this.rec;
        if (!rec) return resolve(null);
        this.active = false;
        cancelAnimationFrame(this._raf);
        this.level = 0;
        const finish = () => {
          const blob = new Blob(this.chunks, { type: rec.mimeType || 'audio/webm' });
          resolve({ blob, url: URL.createObjectURL(blob), ms: Math.round(performance.now() - this.startedAt), voicedMs: Math.round(this.voicedMs) });
        };
        if (rec.state === 'inactive') return finish();
        rec.onstop = finish;
        try { rec.stop(); } catch (e) { finish(); }
      });
    },

    /** Stops and throws the recording away. */
    cancel() {
      this.active = false;
      cancelAnimationFrame(this._raf);
      if (this.rec && this.rec.state !== 'inactive') { try { this.rec.stop(); } catch (e) { /* ignore */ } }
      this.chunks = [];
      this.rec = null;
    },

    /** Frees the microphone (turns off the browser's recording indicator). */
    release() {
      this.cancel();
      if (this.stream) { this.stream.getTracks().forEach((t) => t.stop()); this.stream = null; }
      if (this.analyser) { try { this.analyser.disconnect(); } catch (e) { /* ignore */ } this.analyser = null; }
    },

    /** Quick permission check for the settings page. */
    async check() {
      try { await this.start(); const r = await this.stop(); this.release(); return { ok: !!r, ms: r ? r.ms : 0 }; }
      catch (e) { this.release(); return { ok: false, error: e.message }; }
    },

    /** Optional: what did the browser hear? Needs Chrome/Edge + internet; rejects with a friendly code otherwise. */
    recognize(seconds) {
      return new Promise((resolve, reject) => {
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SR) { const e = new Error('not supported'); e.code = 'unsupported'; return reject(e); }
        const r = new SR();
        r.lang = 'en-US';
        r.interimResults = false;
        r.maxAlternatives = 1;
        let done = false;
        const end = (fn) => { if (done) return; done = true; clearTimeout(timer); try { r.stop(); } catch (e) { /* ignore */ } fn(); };
        const timer = setTimeout(() => end(() => { const e = new Error('timeout'); e.code = 'network'; reject(e); }), (seconds || 8) * 1000);
        r.onresult = (ev) => end(() => resolve((ev.results[0] && ev.results[0][0] ? ev.results[0][0].transcript : '').trim()));
        r.onerror = (ev) => end(() => { const e = new Error(ev.error || 'error'); e.code = ev.error === 'not-allowed' ? 'not-allowed' : 'network'; reject(e); });
        r.onend = () => end(() => { const e = new Error('no speech'); e.code = 'no-speech'; reject(e); });
        try { r.start(); } catch (e) { end(() => reject(Object.assign(new Error('busy'), { code: 'network' }))); }
      });
    }
  };
})(window, navigator);

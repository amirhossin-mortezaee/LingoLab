#!/usr/bin/env node
/* LingoLab audio checker — run: node tools/check_audio.js
   Verifies that every pre-generated clip referenced by the course exists,
   is a readable MP3 and is not empty, and lists the TTS-only strings. */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const ASSET = path.join(ROOT, 'assets', 'audio');
const sandbox = { console, window: {}, document: {} };
sandbox.window = sandbox; sandbox.globalThis = sandbox;
vm.createContext(sandbox);
const load = (f) => vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), sandbox, { filename: f });

load('js/core.js');
for (const f of fs.readdirSync(path.join(ROOT, 'js/data')).filter((x) => x.endsWith('.js')).sort()) load('js/data/' + f);
const D = sandbox.window.LL.Data;
const A = sandbox.window.LL.Audio;

const errors = [], warns = [];
const letters = new Set(), phonemes = new Set(), tts = new Set();

for (const l of D.lessons) {
  for (const st of l.steps) {
    if (st.t === 'abc') st.letters.forEach((ch) => letters.add(String(ch).toLowerCase()));
    if (st.t === 'phon') st.phonemes.forEach((p) => phonemes.add(p));
    if (st.t === 'listenpair' && st.pair) st.pair.forEach((p) => { if (/^[a-z]$/i.test(p)) letters.add(p.toLowerCase()); });
    if (st.say) tts.add(st.say);
    if (st.t === 'vocab') st.items.forEach((it) => { tts.add(it.w || ''); });
    if (st.t === 'dict') tts.add(st.say || '');
    if (st.t === 'speak') tts.add(st.say || '');
    if (st.t === 'dialogue') st.lines.forEach((ln) => tts.add(ln.en || ''));
    if (st.t === 'read') tts.add(st.text || '');
  }
}
for (const v of D.vocab) tts.add(v.w);

/* every letter of the alphabet should have both voices, even if unused */
for (const ch of 'abcdefghijklmnopqrstuvwxyz') letters.add(ch);

function checkClip(file, label) {
  if (!fs.existsSync(file)) { errors.push('فایل صوتی نیست: ' + label); return; }
  const buf = fs.readFileSync(file);
  if (buf.length < 1000) { errors.push('فایل صوتی خیلی کوچک/خالی: ' + label + ' (' + buf.length + ' بایت)'); return; }
  const id3 = buf.slice(0, 3).toString() === 'ID3';
  const sync = buf[0] === 0xff && (buf[1] & 0xe0) === 0xe0;
  if (!id3 && !sync) errors.push('هدر MP3 نامعتبر: ' + label);
}

let clipCount = 0;
for (const ch of [...letters].sort()) for (const voice of ['f', 'm']) {
  checkClip(path.join(ASSET, 'letters', voice + '-' + ch + '.mp3'), 'letters/' + voice + '-' + ch + '.mp3');
  clipCount++;
}
for (const p of [...phonemes].sort()) for (const voice of ['f', 'm']) {
  checkClip(path.join(ASSET, 'phonemes', voice + '-' + p + '.mp3'), 'phonemes/' + voice + '-' + p + '.mp3');
  clipCount++;
}

/* every file shipped must be valid, even if not referenced */
const shipped = [];
for (const dir of ['letters', 'phonemes']) {
  const abs = path.join(ASSET, dir);
  if (!fs.existsSync(abs)) { errors.push('پوشه‌ی صوتی نیست: ' + dir); continue; }
  for (const f of fs.readdirSync(abs)) if (f.endsWith('.mp3')) shipped.push(dir + '/' + f);
}
for (const rel of shipped) checkClip(path.join(ASSET, rel), rel);

/* duplicate-file check (same sound reused accidentally) */
const hashes = new Map();
const crypto = require('crypto');
for (const rel of shipped) {
  const h = crypto.createHash('md5').update(fs.readFileSync(path.join(ASSET, rel))).digest('hex');
  if (!hashes.has(h)) hashes.set(h, []);
  hashes.get(h).push(rel);
}
for (const [, group] of hashes) if (group.length > 1) warns.push('فایل‌های یکسان: ' + group.join(', '));

if (!phonemes.size) warns.push('هیچ آوایی در درس‌ها ارجاع نشده — درس‌های فونیکس را بررسی کن');

console.log('──────── گزارش صوتی لینگولب ────────');
console.log('فایل‌های MP3 موجود:', shipped.length, '| بررسی‌شده:', clipCount);
console.log('حروف ارجاع‌شده:', letters.size, '| آواهای ارجاع‌شده:', phonemes.size);
console.log('جملات/کلماتی که با TTS خوانده می‌شوند:', tts.size);
if (warns.length) { console.log('\n⚠️ هشدارها:'); warns.forEach((w) => console.log('  -', w)); }
if (errors.length) { console.log('\n❌ خطاها (' + errors.length + '):'); errors.forEach((e) => console.log('  -', e)); console.log('\nنتیجه: FAIL'); process.exit(1); }
console.log('\n✅ نتیجه: OK — همه‌ی کلیپ‌های صوتی موجود و سالم‌اند');

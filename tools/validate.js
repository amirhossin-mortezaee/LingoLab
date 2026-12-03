#!/usr/bin/env node
/* LingoLab content validator — run: node tools/validate.js */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');

/* minimal browser shims so data files can run in Node */
const sandbox = { console, window: {}, document: {} };
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
vm.createContext(sandbox);

function load(file) {
  const code = fs.readFileSync(path.join(ROOT, file), 'utf8');
  vm.runInContext(code, sandbox, { filename: file });
}
const SKILL_STEP_DEFAULTS = { info: null, inter: null, vocab: null };
const REQUIRED = {
  choice: ['q', 'opts', 'a'],
  listen: ['q', 'opts', 'a'],
  listenpair: ['pair', 'a'],
  type: ['q', 'a'],
  dict: ['say'],
  unscramble: ['words'],
  fill: ['text', 'a'],
  match: ['pairs'],
  tf: ['items'],
  read: ['text'],
  dialogue: ['lines'],
  speak: ['say'],
  speakq: ['q', 'model'],
  trace: [],
  keytyping: ['text'],
  abc: ['letters'],
  phon: ['phonemes'],
  sort: ['cats', 'items'],
  write: ['prompt', 'model'],
  info: ['html'],
  vocab: ['items'],
  inter: ['title']
};

const errors = [], warns = [], unitMissing = [];
const err = (f, msg) => errors.push(`[${path.basename(f)}] ${msg}`);
const warn = (f, msg) => warns.push(`[${path.basename(f)}] ${msg}`);

try { load('js/core.js'); } catch (e) { console.error('core.js failed to load in Node:', e.message); process.exit(1); }
const D = sandbox.window.LL.Data;
D.stage = D.stage.bind(D); D.addLessons = D.addLessons.bind(D); D.addPacks = D.addPacks.bind(D);

const dataFiles = fs.readdirSync(path.join(ROOT, 'js/data')).filter((f) => f.endsWith('.js')).sort();
for (const f of dataFiles) {
  if (f === '00_curriculum.js') continue; // handled after checks? no — needs to load first for units
  try { load('js/data/' + f); } catch (e) { err(f, 'خطای جاوااسکریپت: ' + e.message); }
}
load('js/data/00_curriculum.js');

/* ── check lessons ── */
const seen = new Set();
const SKILLS = ['reading', 'writing', 'listening', 'speaking'];
for (const l of D.lessons) {
  const f = l.id || '(no id)';
  if (!l.id || !l.unit || !Array.isArray(l.steps)) { err(f, 'درس بدون id/unit/steps'); continue; }
  if (seen.has(l.id)) err(f, 'شناسه‌ی تکراری: ' + l.id);
  seen.add(l.id);
    if (!D.unit[l.unit]) unitMissing.push(l.id); // resolved after finalize() registers units
  const skills = new Set();
  l.steps.forEach((st, i) => {
    const at = `${l.id} step${i + 1}`;
    if (!st || !st.t) { err(at, 'قدم بدون نوع (t)'); return; }
    if (!(st.t in REQUIRED)) { err(at, 'نوع ناشناخته: ' + st.t); return; }
    for (const k of REQUIRED[st.t]) {
      const v = st[k];
      if (v == null || v === '' || (Array.isArray(v) && !v.length)) err(at, `فیلد اجباری «${k}» خالی است`);
    }
    if (st.a != null && st.opts && typeof st.a === 'number' && (st.a < 0 || st.a >= st.opts.length)) err(at, 'شاخص پاسخ خارج از محدوده');
    if (st.opts && st.opts.length < 3 && ['choice', 'listen'].includes(st.t)) warn(at, 'کمتر از ۳ گزینه');
    if (st.opts && new Set(st.opts.map(String)).size !== st.opts.length) err(at, 'گزینه‌های تکراری');
    if (st.t === 'listenpair') {
      if (st.pair.length !== 2) err(at, 'pair باید دو عضو داشته باشد');
      if (st.a !== 0 && st.a !== 1) err(at, 'listenpair.a باید 0 یا 1 باشد');
      if (st.say && !st.pair.includes(st.say)) err(at, 'say باید یکی از pair باشد');
    }
    if (st.t === 'fill') {
      const n = String(st.text).split(/_+/).length - 1;
      if (n === 0) err(at, 'متن fill دارای ___ نیست');
      if (n > 1 && (!Array.isArray(st.a) || st.a.length < n)) err(at, `تعداد پاسخ‌ها (${Array.isArray(st.a) ? st.a.length : 1}) با تعداد جای خالی (${n}) نمی‌خواند`);
    }
    if (st.t === 'unscramble') {
      const sorted = (arr) => arr.slice().sort().join('|');
      if (st.a && sorted(String(st.a).split(/\s+/)) !== sorted(st.words)) err(at, 'a با کلمه‌های words نمی‌سازد');
    }
    if (st.t === 'match') {
      if (st.pairs.length < 3) warn(at, 'جفت‌های کمتر از ۳');
      if (st.pairs.length > 8) warn(at, 'بیش از ۸ جفت سخت می‌شود');
    }
    if (st.t === 'sort') {
      st.items.forEach((it, k) => { if (it.c == null || it.c >= st.cats.length) err(at, `item${k}: دسته‌ی نامعتبر c=${it.c}`); });
      st.cats.forEach((c, k) => { if (!st.items.some((it) => it.c === k)) warn(at, `دسته‌ی «${c}» هیچ آیتمی ندارد`); });
    }
    if (st.t === 'tf') st.items.forEach((it, k) => { if (typeof it.v !== 'boolean') err(at, `item${k}: v باید true/false باشد`); });
    if (st.t === 'dialogue') {
      if (st.role != null && st.role !== 0) {
        const who = [...new Set(st.lines.map((x) => x.who))];
        if (st.role < 1 || st.role > who.length) err(at, 'role خارج از محدوده');
      }
      st.lines.forEach((ln, k) => { if (!ln.who || !ln.en) err(at, `line${k}: who/en خالی`); });
    }
    if (st.t === 'abc') st.letters.forEach((ch) => { if (!sandbox.window.LL.Data.alphabet[ch.toLowerCase()]) err(at, 'حرف ناشناخته: ' + ch); });
    if (st.t === 'phon') st.phonemes.forEach((p) => { if (!sandbox.window.LL.Data.phonemeBy[p]) err(at, 'آوای ناشناخته: ' + p); });
    if (st.t === 'vocab') {
      st.items.forEach((it, k) => {
        if (!it.w) err(at, `item${k}: کلمه‌ی خالی`);
        if (!it.fa && it.w && !/^[a-z@._' -]+$/i.test(it.w)) warn(at, `«${it.w}»: بدون معنی فارسی`);
        if (it.say && !st.items.some((x) => x.w === it.w)) err(at, `item${k}: say بدون w`);
      });
      const words = st.items.map((it) => String(it.w).toLowerCase());
      if (new Set(words).size !== words.length) warn(at, 'کلمه‌ی تکراری در همین درس');
    }
    if (st.skill) {
      if (!SKILLS.includes(st.skill)) err(at, 'مهارت ناشناخته: ' + st.skill);
      else skills.add(st.skill);
    }
  });
  for (const sk of SKILLS) if (!skills.has(sk)) warn(l.id, 'بدون تمرین مهارت «' + sk + '»');
  if (l.steps.filter((s) => s.t !== 'info').length > 14) warn(l.id, 'درس بلندتر از ۱۴ قدم مفید');
}

/* curriculum ↔ lessons coherence (finalize first: it registers units into D.unit) */
D.finalize();
unitMissing.forEach((id) => {
  const l = D.lessons.find((x) => x.id === id);
  if (l && !D.unit[l.unit]) err(id, 'واحد ناشناخته: ' + l.unit);
});
for (const st of D.stages) {
  const defined = st.units.flatMap((u) => u.lessons).filter((id) => seen.has(id)).length;
  const total = st.units.flatMap((u) => u.lessons).length;
  if (defined === 0 && total > 0) warns.push(`[curriculum] مرحله‌ی «${st.title}» (${st.id}) هنوز محتوا ندارد — بعداً نوشته می‌شود`);
  else if (defined < total) for (const u of st.units) for (const id of u.lessons) if (!seen.has(id)) err('curriculum', 'درس تعریف‌نشده: ' + id);
}
for (const l of D.lessons) { const t = (D.titles || {})[l.id]; if (!l.title && !t && !/^(pk-)/.test(l.id)) err(l.id, 'بدون عنوان (title یا D.titles)'); }

/* vocabulary stats */
(sandbox.window.LL.Data.warnings || []).forEach((e) => warns.push('[finalize] ' + e));
sandbox.window.LL.Data.errors.forEach((e) => {
  if (/^warn:/.test(e)) warns.push('[finalize] ' + e.replace(/^warn:/, ''));
  else err('finalize', e);
});
const vocabCount = D.vocab.length;
const perStage = {};
for (const v of D.vocab) perStage[v.stage] = (perStage[v.stage] || 0) + 1;
const stepTypes = {};
for (const l of D.lessons) for (const s of l.steps) stepTypes[s.t] = (stepTypes[s.t] || 0) + 1;

/* skill coverage in vocab-bearing steps: check audio say-fields present */
console.log('─────────── گزارش اعتبارسنجی لینگولب ───────────');
console.log('درس‌ها:', D.lessons.length, '| مرحله‌ها:', D.stages.length, '| واحد:', Object.keys(D.unit).length);
console.log('لغت‌های یکتا:', vocabCount);
console.log('انواع قدم‌ها:', JSON.stringify(stepTypes));
console.log('مرحله‌ها:', D.stages.map((s) => `${s.id}:${s.total} درس`).join('  '));
console.log('کلمه به تفکیک مرحله:', JSON.stringify(perStage));
if (warns.length) { console.log('\n⚠️ هشدارها (' + warns.length + '):'); warns.slice(0, 60).forEach((w) => console.log('  -', w)); }
if (errors.length) { console.log('\n❌ خطاها (' + errors.length + '):'); errors.slice(0, 80).forEach((e) => console.log('  -', e)); console.log('\nنتیجه: FAIL'); process.exit(1); }
console.log('\n✅ نتیجه: OK — همه‌چیز معتبر است');

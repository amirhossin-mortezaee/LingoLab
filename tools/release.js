#!/usr/bin/env node
/* One command for a new release:
       node tools/release.js 1.4.9 "عنوان نسخه" "خلاصه‌ی تغییرات"
   1. bumps LL.VERSION + LL.VERSION_CODE (js/core.js), versionCode/Name in
      android/AndroidManifest.xml, android/build_apk.ps1 and android/build_aab.ps1
   2. bumps the ?v= cache-buster in index.html and the SW cache name
   3. writes the release entry into tools/github-text.json
   4. regenerates version.json

   Then build (android/build_apk.ps1 + build_aab.ps1), commit, push, and run
   tools/publish-release.js with RELEASE_TAG/GH_TOKEN. */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const version = process.argv[2];
const title = process.argv[3];
const summary = process.argv[4];

if (!/^\d+\.\d+\.\d+$/.test(version || '')) {
  console.error('usage: node tools/release.js <x.y.z> "<title>" "<summary>"');
  process.exit(1);
}

const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const write = (p, s) => fs.writeFileSync(path.join(ROOT, p), s, 'utf8');

const core = read('js/core.js');
const oldVersion = (core.match(/LL\.VERSION\s*=\s*'([^']+)'/) || [])[1];
const oldCode = Number((core.match(/LL\.VERSION_CODE\s*=\s*(\d+)/) || [])[1]);
const [maj, min, patch] = version.split('.').map(Number);
const code = Number(`${maj}${String(min).padStart(2, '0')}${String(patch).padStart(2, '0')}`);

if (oldVersion === version) throw new Error('version is already ' + version);
if (!(code > oldCode)) throw new Error('versionCode must grow: ' + code + ' <= ' + oldCode);

write('js/core.js', core
  .replace(/LL\.VERSION\s*=\s*'[^']+'/, `LL.VERSION = '${version}'`)
  .replace(/LL\.VERSION_CODE\s*=\s*\d+/, `LL.VERSION_CODE = ${code}`));

const manifest = read('android/AndroidManifest.xml')
  .replace(/android:versionCode="\d+"/, `android:versionCode="${code}"`)
  .replace(/android:versionName="[^"]+"/, `android:versionName="${version}"`);
write('android/AndroidManifest.xml', manifest);

write('android/build_apk.ps1', read('android/build_apk.ps1')
  .replace(/--version-code \d+ --version-name [\d.]+/, `--version-code ${code} --version-name ${version}`));

write('android/build_aab.ps1', read('android/build_aab.ps1')
  .replace(/\$verCode = \d+/, `$verCode = ${code}`)
  .replace(/\$verName = '[^']+'/, `$verName = '${version}'`));

/* asset cache-busters: every local script/style/manifest is pinned to the version */
write('index.html', read('index.html').replace(/\?v=[\d.]+/g, '?v=' + version));

const sw = read('sw.js');
const swVer = Number((sw.match(/const CACHE = 'lingolab-v(\d+)'/) || [])[1] || 0);
write('sw.js', sw.replace(/const CACHE = 'lingolab-v\d+'/, `const CACHE = 'lingolab-v${swVer + 1}'`));

/* release notes */
const cfgPath = 'tools/github-text.json';
const cfg = JSON.parse(read(cfgPath));
const notes = summary || 'به‌روزرسانی نسخه';
cfg.releases = Object.assign({
  ['v' + version]: {
    name: title || `لینگولب ${version}`,
    body: `## تازه‌ها\n- ${notes}\n\n## فایل‌ها\n- LingoLab.apk — نصب مستقیم روی گوشی (versionCode ${code}).\n- LingoLab.aab — آپلود در Google Play Console.\n- lingolab-offline.html — نسخه‌ی تک‌فایل آفلاین.`
  }
}, cfg.releases);
write(cfgPath, JSON.stringify(cfg, null, 2) + '\n');

require('./make_version.js');

console.log(`released ${oldVersion} -> ${version} (code ${oldCode} -> ${code})`);
console.log('next: android\\build_apk.ps1, android\\build_aab.ps1, tools/build_single.js, commit, push, publish-release');

#!/usr/bin/env node
/* Writes version.json (the file the app polls for updates) from core.js + the release notes.
   Run after bumping LL.VERSION / LL.VERSION_CODE and after the APK is built:
       node tools/make_version.js
   The asset URL is derived from git tag v<version>, matching tools/publish-release.js. */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const core = fs.readFileSync(path.join(ROOT, 'js/core.js'), 'utf8');
const version = (core.match(/LL\.VERSION\s*=\s*'([^']+)'/) || [])[1];
const code = Number((core.match(/LL\.VERSION_CODE\s*=\s*(\d+)/) || [])[1] || 0);
if (!version || !code) throw new Error('LL.VERSION / LL.VERSION_CODE not found in js/core.js');

let repo = 'amirhossin-mortezaee/LingoLab';
let notes = '';
try {
  const cfg = JSON.parse(fs.readFileSync(path.join(__dirname, 'github-text.json'), 'utf8'));
  if (cfg.repo) repo = cfg.repo;
  const rel = cfg.releases && cfg.releases['v' + version];
  if (rel) notes = String(rel.body || '').replace(/^##\s*/gm, '').replace(/^- /gm, '• ').slice(0, 400);
} catch (e) { /* notes are optional */ }

const base = 'https://github.com/' + repo + '/releases/download/v' + version;
const out = {
  version,
  code,
  notes,
  released: new Date().toISOString().slice(0, 10),
  page: 'https://amirhossin-mortezaee.github.io/LingoLab/',
  offline: base + '/lingolab-offline.html',
  android: {
    code,
    apk: base + '/LingoLab.apk',
    url: 'https://github.com/' + repo + '/releases/tag/v' + version
  }
};

fs.writeFileSync(path.join(ROOT, 'version.json'), JSON.stringify(out, null, 2) + '\n', 'utf8');
console.log('version.json ->', version, code);

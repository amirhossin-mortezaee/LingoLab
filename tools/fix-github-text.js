/* Fixes GitHub repo description + release names/bodies with real UTF-8 text. */
'use strict';
const fs = require('fs');
const path = require('path');

const token = process.env.GH_TOKEN;
if (!token) {
  console.error('GH_TOKEN is missing');
  process.exit(1);
}

const cfg = JSON.parse(fs.readFileSync(path.join(__dirname, 'github-text.json'), 'utf8'));
const repo = cfg.repo;
const headers = {
  Authorization: 'token ' + token,
  Accept: 'application/vnd.github+json',
  'User-Agent': 'LingoLab',
  'Content-Type': 'application/json; charset=utf-8'
};

async function req(method, url, body) {
  const res = await fetch(url, { method, headers, body: body ? JSON.stringify(body) : undefined });
  const txt = await res.text();
  if (!res.ok) throw new Error(method + ' ' + url + ' -> ' + res.status + ' ' + txt);
  return JSON.parse(txt);
}

(async () => {
  const r = await req('PATCH', 'https://api.github.com/repos/' + repo, {
    description: cfg.description,
    homepage: cfg.homepage
  });
  console.log('DESCRIPTION: ' + r.description);

  const releases = await req('GET', 'https://api.github.com/repos/' + repo + '/releases?per_page=20');
  for (const rel of releases) {
    const patch = cfg.releases[rel.tag_name];
    if (!patch) continue;
    const u = await req('PATCH', 'https://api.github.com/repos/' + repo + '/releases/' + rel.id, patch);
    console.log('RELEASE ' + u.tag_name + ': ' + u.name);
  }
})().catch((e) => { console.error(e.message); process.exit(1); });

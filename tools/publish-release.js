/* Creates a GitHub release for a tag (if missing) with the built assets, then
   syncs repo description + all release names/bodies from github-text.json (UTF-8). */
'use strict';
const fs = require('fs');
const path = require('path');

const token = process.env.GH_TOKEN;
if (!token) {
  console.error('GH_TOKEN is missing');
  process.exit(1);
}

const tag = process.env.RELEASE_TAG;
if (!tag) {
  console.error('RELEASE_TAG is missing');
  process.exit(1);
}

const cfg = JSON.parse(fs.readFileSync(path.join(__dirname, 'github-text.json'), 'utf8'));
const repo = cfg.repo;
const api = 'https://api.github.com/repos/' + repo;
const headers = {
  Authorization: 'token ' + token,
  Accept: 'application/vnd.github+json',
  'User-Agent': 'LingoLab'
};

async function req(method, url, body, raw) {
  const h = Object.assign({}, headers);
  let payload;
  if (raw) {
    h['Content-Type'] = raw.type;
    payload = fs.readFileSync(raw.file);
  } else if (body) {
    h['Content-Type'] = 'application/json; charset=utf-8';
    payload = Buffer.from(JSON.stringify(body), 'utf8');
  }
  const res = await fetch(url, { method, headers: h, body: payload });
  const txt = await res.text();
  if (!res.ok) throw new Error(method + ' ' + url + ' -> ' + res.status + ' ' + txt);
  return txt ? JSON.parse(txt) : null;
}

(async () => {
  const text = cfg.releases[tag];
  if (!text) throw new Error('no text configured for ' + tag);

  let rel = null;
  try {
    rel = await req('GET', api + '/releases/tags/' + tag);
  } catch (e) {
    if (!String(e.message).includes('404')) throw e;
  }

  if (!rel) {
    rel = await req('POST', api + '/releases', {
      tag_name: tag,
      name: text.name,
      body: text.body,
      draft: false,
      prerelease: false
    });
    console.log('CREATED: ' + rel.html_url);
  } else {
    rel = await req('PATCH', api + '/releases/' + rel.id, { name: text.name, body: text.body });
    console.log('UPDATED: ' + rel.html_url);
  }

  const assets = [
    { file: path.join(__dirname, '..', 'dist', 'LingoLab.apk'), name: 'LingoLab.apk', type: 'application/vnd.android.package-archive' },
    { file: path.join(__dirname, '..', 'dist', 'LingoLab.aab'), name: 'LingoLab.aab', type: 'application/octet-stream' },
    { file: path.join(__dirname, '..', 'dist', 'lingolab-offline.html'), name: 'lingolab-offline.html', type: 'text/html' }
  ];

  const current = await req('GET', api + '/releases/' + rel.id + '/assets?per_page=100');
  for (const a of assets) {
    const old = current.find((x) => x.name === a.name);
    if (old) {
      await req('DELETE', api + '/releases/assets/' + old.id);
      console.log('removed old asset: ' + a.name);
    }
    const up = await req('POST',
      'https://uploads.github.com/repos/' + repo + '/releases/' + rel.id + '/assets?name=' + encodeURIComponent(a.name),
      null, { file: a.file, type: a.type });
    console.log('asset: ' + up.name + ' ' + up.size + ' bytes');
  }

  const r = await req('PATCH', api, { description: cfg.description, homepage: cfg.homepage });
  console.log('DESCRIPTION: ' + r.description);

  const releases = await req('GET', api + '/releases?per_page=30');
  for (const item of releases) {
    const patch = cfg.releases[item.tag_name];
    if (!patch) continue;
    const u = await req('PATCH', api + '/releases/' + item.id, patch);
    console.log('RELEASE ' + u.tag_name + ': ' + u.name);
  }
})().catch((e) => { console.error(e.message); process.exit(1); });

'use strict';
const fs = require('fs');
const path = require('path');
const dir = 'js/data';
const pref = {};
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.js'))) {
  const s = fs.readFileSync(path.join(dir, f), 'utf8');
  const ids = s.match(/id: '([a-z]{2,3}-\d{2})'/g) || [];
  for (const m of ids) {
    const id = m.split("'")[1];
    const p = id.split('-')[0];
    pref[p] = (pref[p] || 0) + 1;
  }
}
console.log(pref);

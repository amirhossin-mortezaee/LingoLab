/* one-off: relabel the course levels (st->a1, a1->a2, a2->b1, b1->b2) */
'use strict';
const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, '..', 'js', 'data');

const subs = [
  ["'b1-", "'b2-"],
  ["'a2-", "'b1-"],
  ["'a1-", "'a2-"],
  ["'st-", "'a1-"],
  ["id: 'b1'", "id: 'b2'"],
  ["id: 'a2'", "id: 'b1'"],
  ["id: 'a1'", "id: 'a2'"],
  ["id: 'st'", "id: 'a1'"]
];

for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.js')).sort()) {
  const p = path.join(dir, f);
  let s = fs.readFileSync(p, 'utf8');
  const before = s;
  for (const [a, b] of subs) s = s.split(a).join(b);
  if (s !== before) { fs.writeFileSync(p, s, 'utf8'); console.log('updated', f); }
}

'use strict';
const fs = require('fs');
const p = 'js/data/20_phonics.js';
let s = fs.readFileSync(p, 'utf8');
const n = (s.match(/'a2-/g) || []).length;
s = s.split("'a2-").join("'a1-");
fs.writeFileSync(p, s, 'utf8');
console.log('reverted', n);

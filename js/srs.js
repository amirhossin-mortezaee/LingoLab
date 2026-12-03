/* LingoLab — spaced repetition (Leitner boxes) */
(function (window) {
  'use strict';
  const LL = (window.LL = window.LL || {});

  LL.SRS = {
    BOX: [1, 2, 4, 9, 21], // days until the next review, per box
    get(id) { return LL.Store.s.srs[id] || null; },
    /** Adds words to the system (existing ones are left alone). Returns how many were new. */
    add(ids) {
      const S = LL.Store.s, t = LL.dateKey();
      let n = 0;
      for (const id of ids || []) {
        if (!id || S.srs[id]) continue;
        S.srs[id] = { b: 0, due: LL.addDays(t, 1), n: 0, l: 0, a: t };
        n++;
      }
      if (n) LL.Store.save();
      return n;
    },
    due(limit) {
      const S = LL.Store.s.srs, t = LL.dateKey();
      return Object.keys(S)
        .filter((id) => S[id].b < 5 && S[id].due <= t)
        .sort((a, b) => S[a].due.localeCompare(S[b].due) || S[a].b - S[b].b)
        .slice(0, limit || 1000);
    },
    /** Words that were forgotten at least once — good for extra practice. */
    hard(limit) {
      const S = LL.Store.s.srs;
      return Object.keys(S).filter((id) => S[id].l > 0 && S[id].b < 5).sort((a, b) => S[b].l - S[a].l).slice(0, limit || 100);
    },
    grade(id, good) {
      const S = LL.Store.s, c = S.srs[id] || (S.srs[id] = { b: 0, due: LL.dateKey(), n: 0, l: 0, a: LL.dateKey() });
      const t = LL.dateKey();
      c.n++;
      if (good) c.b = Math.min(c.b + 1, 5);
      else { c.b = 0; c.l++; }
      c.due = c.b >= 5 ? LL.addDays(t, 365) : LL.addDays(t, this.BOX[c.b]);
      LL.Store.bump('reviews');
      return c;
    },
    counts() {
      const all = Object.values(LL.Store.s.srs), t = LL.dateKey();
      return {
        total: all.length,
        learning: all.filter((c) => c.b < 5).length,
        mastered: all.filter((c) => c.b >= 5).length,
        due: all.filter((c) => c.b < 5 && c.due <= t).length
      };
    },
    label(c) {
      if (!c) return 'جدید';
      if (c.b >= 5) return 'استاد شد ✅';
      return ['تازه', 'در حال یادگیری', 'تقریباً یاد گرفته', 'محکم', 'خیلی محکم'][c.b];
    }
  };
})(window);

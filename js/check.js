/* Проверка ответа, который человек напечатал сам.
   Чистая логика без DOM — легко тестировать.

   Три исхода:
   - right  — совпало (с учётом регистра, пробелов, «to», артикля)
   - almost — одна опечатка (не наказываем за палец)
   - wrong  — мимо
*/
(function () {
  'use strict';
  const E = (window.E = window.E || {});
  const C = (E.check = {});

  /** Приводит строку к виду для сравнения. */
  function normalize(s) {
    return String(s == null ? '' : s)
      .toLowerCase()
      .replace(/ё/g, 'е')
      .replace(/[’`´]/g, "'")
      .replace(/[.,!?;:"«»()\[\]]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /** Варианты ответа: «a / b», «a, b»; без «to» и артикля в начале. */
  function variants(answer) {
    return String(answer == null ? '' : answer)
      .split(/[\/,]/)
      .map(normalize)
      .map(v => v.replace(/^to\s+/, '').replace(/^(?:a|an|the)\s+/, ''))
      .filter(Boolean);
  }

  /** Расстояние: сколько правок надо сделать. Перестановка двух соседних букв = одна правка. */
  function distance(a, b) {
    if (a === b) return 0;
    const m = a.length;
    const n = b.length;
    if (!m) return n;
    if (!n) return m;
    let prev2 = new Array(n + 1).fill(0);
    let prev = new Array(n + 1);
    let cur = new Array(n + 1);
    for (let j = 0; j <= n; j++) prev[j] = j;
    for (let i = 1; i <= m; i++) {
      cur[0] = i;
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
        if (prev2 && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
          cur[j] = Math.min(cur[j], prev2[j - 2] + 1);
        }
      }
      const t = prev2;
      prev2 = prev;
      prev = cur;
      cur = t;
    }
    return prev[n];
  }

  function stripLead(v) {
    return v.replace(/^to\s+/, '').replace(/^(?:a|an|the)\s+/, '');
  }

  C.normalize = normalize;
  C.variants = variants;
  C.distance = distance;

  /** 'right' | 'almost' | 'wrong' */
  C.verdict = function (input, answer) {
    const got = normalize(input);
    if (!got) return 'wrong';
    const flat = stripLead(got);
    const list = variants(answer);
    for (const v of list) {
      if (got === v || flat === v) return 'right';
    }
    for (const v of list) {
      const len = Math.max(v.length, flat.length);
      const d = distance(flat, v);
      if (d === 1 && len >= 4) return 'almost';
      if (d === 2 && len >= 8) return 'almost';
    }
    return 'wrong';
  };

  /** Какой оценке соответствует исход. */
  C.ratingOf = { right: 'good', almost: 'hard', wrong: 'again' };
})();

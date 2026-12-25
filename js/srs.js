/* Интервальное повторение (упрощённый SM-2 / коробки Лейтнера).
   Чистая логика без DOM — её проверяет tests/srs-test.mjs. */
(function () {
  'use strict';
  const E = (window.E = window.E || {});
  const U = E.util;
  const srs = (E.srs = {});

  /** Интервалы в днях по «коробкам»: после 1-го верного ответа — 1 день и т.д. */
  srs.DAYS = [0, 1, 3, 7, 14, 30, 60, 120];
  srs.MAX_BOX = srs.DAYS.length - 1;

  /** Новая карточка. */
  srs.fresh = function (today) {
    return { box: 0, due: today || U.todayISO(), seen: 0, right: 0, wrong: 0, lapses: 0, last: null };
  };

  /** Красная кнопка «Не помню»: слово возвращается сегодня и теряет прогресс. */
  srs.again = function (p, today) {
    const n = Object.assign({}, p);
    n.box = 0;
    n.due = today;
    n.seen = (p.seen || 0) + 1;
    n.wrong = (p.wrong || 0) + 1;
    n.lapses = (p.lapses || 0) + 1;
    n.last = today;
    return n;
  };

  /** Жёлтая кнопка «С трудом»: остаёмся на месте, повтор через короткий срок. */
  srs.hard = function (p, today) {
    const n = Object.assign({}, p);
    const box = Math.max(1, p.box || 0);
    const base = srs.DAYS[box] || 1;
    const interval = Math.max(1, Math.round(base * 0.6));
    n.box = box;
    n.due = U.addDays(today, interval);
    n.seen = (p.seen || 0) + 1;
    n.right = (p.right || 0) + 1;
    n.last = today;
    return n;
  };

  /** Зелёная кнопка «Знаю»: поднимаемся на коробку выше. */
  srs.good = function (p, today) {
    const n = Object.assign({}, p);
    const box = Math.min(srs.MAX_BOX, (p.box || 0) + 1);
    n.box = box;
    n.due = U.addDays(today, srs.DAYS[box]);
    n.seen = (p.seen || 0) + 1;
    n.right = (p.right || 0) + 1;
    n.last = today;
    return n;
  };

  /** Один ответ: rating = 'again' | 'hard' | 'good'. */
  srs.review = function (p, rating, today) {
    const date = today || U.todayISO();
    if (rating === 'again') return srs.again(p, date);
    if (rating === 'hard') return srs.hard(p, date);
    return srs.good(p, date);
  };

  /** Сколько дней осталось до повторения (0 — сегодня или просрочено). */
  srs.daysUntil = function (p, today) {
    if (!p || !p.due) return 0;
    return Math.max(0, U.daysBetween(today || U.todayISO(), p.due));
  };

  /** Понятная подпись срока. */
  srs.whenLabel = function (p, today) {
    const d = srs.daysUntil(p, today);
    if (d === 0) return 'сегодня';
    if (d === 1) return 'завтра';
    if (d < 5) return 'через ' + d + ' дня';
    return 'через ' + d + ' дней';
  };
})();
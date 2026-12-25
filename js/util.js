/* Общие утилиты. E — пространство имён приложения. */
(function () {
  'use strict';
  const E = (window.E = window.E || {});
  const U = (E.util = {});

  const MONTHS = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  const WEEKDAYS = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];
  const WEEKDAYS_SHORT = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];

  function pad(n) { return String(n).padStart(2, '0'); }

  /** Локальная дата в формате YYYY-MM-DD (без сдвигов UTC). */
  function toISO(d) {
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }

  function parseISO(iso) {
    const [y, m, d] = String(iso).split('-').map(Number);
    return new Date(y, m - 1, d);
  }

  function todayISO() { return toISO(new Date()); }

  function addDays(iso, n) {
    const d = parseISO(iso);
    d.setDate(d.getDate() + n);
    return toISO(d);
  }

  /** Проверка, что строка — существующая календарная дата YYYY-MM-DD. */
  function isISODate(s) {
    if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
    const d = parseISO(s);
    return !isNaN(d.getTime()) && toISO(d) === s;
  }

  function daysBetween(aISO, bISO) {
    return Math.round((parseISO(bISO) - parseISO(aISO)) / 86400000);
  }

  /** «25 декабря 2026» */
  function fmtDate(iso) {
    const d = parseISO(iso);
    return d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear();
  }

  /** «чт, 25 дек» */
  function fmtDateShort(iso) {
    const d = parseISO(iso);
    return WEEKDAYS_SHORT[d.getDay()] + ', ' + d.getDate() + ' ' + MONTHS[d.getMonth()].slice(0, 3);
  }

  function weekdayName(iso) { return WEEKDAYS[parseISO(iso).getDay()]; }

  /** «сегодня» / «вчера» / «5 дней назад» / «25 дек» */
  function humanDay(iso) {
    const diff = daysBetween(iso, todayISO());
    if (diff === 0) return 'сегодня';
    if (diff === 1) return 'вчера';
    if (diff === -1) return 'завтра';
    if (diff > 1 && diff < 7) return diff + ' дн. назад';
    if (diff < -1 && diff > -7) return 'через ' + Math.abs(diff) + ' дн.';
    return fmtDateShort(iso);
  }

  function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  /** Приводит строку к виду для сравнения: нижний регистр, ё → е. */
  function norm(s) {
    return String(s == null ? '' : s).toLowerCase().replace(/ё/g, 'е').trim();
  }

  function plural(n, one, few, many) {
    const a = Math.abs(n) % 100;
    const b = a % 10;
    if (a > 10 && a < 20) return many;
    if (b > 1 && b < 5) return few;
    if (b === 1) return one;
    return many;
  }

  /** Перемешивание Фишера — Йетса (возвращает новый массив). */
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function pct(part, total) {
    if (!total) return 0;
    return Math.round(part / total * 100);
  }

  /** Произношение английского текста встроенным голосом (без сети). */
  function speak(text, lang) {
    try {
      if (typeof speechSynthesis === 'undefined' || typeof SpeechSynthesisUtterance === 'undefined') return false;
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text));
      u.lang = lang || 'en-US';
      u.rate = 0.85;
      u.pitch = 1;
      const voices = speechSynthesis.getVoices() || [];
      const en = voices.filter(v => /^en[-_]?/i.test(v.lang || ''));
      const preferred = en.find(v => /^en[-_](US|GB)/i.test(v.lang || '')) || en[0];
      if (preferred) u.voice = preferred;
      speechSynthesis.speak(u);
      return true;
    } catch (e) {
      return false;
    }
  }

  E.util = Object.assign(U, {
    toISO, parseISO, todayISO, addDays, daysBetween, isISODate,
    fmtDate, fmtDateShort, weekdayName, humanDay,
    clamp, esc, norm, plural, shuffle, pct, speak
  });
})();
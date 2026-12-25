/* Хранилище: localStorage, прогресс слов и грамматики, статистика, бэкап.
   Все данные — только на телефоне, ключ english.v1. */
(function () {
  'use strict';
  const E = (window.E = window.E || {});
  const U = E.util;
  const srs = E.srs;
  const data = E.data;
  const store = (E.store = {});

  const KEY = 'english.v1';
  const BACKUP_APP = 'english-cards';

  let state = null;
  let lastSaveOk = true;

  function hasLS() {
    try { return typeof window !== 'undefined' && !!window.localStorage; } catch (e) { return false; }
  }

  function readRaw() {
    if (hasLS()) {
      try { return localStorage.getItem(KEY); } catch (e) { /* приватный режим */ }
    }
    return store._mem || null;
  }

  function writeRaw(str) {
    store._mem = str;
    if (!hasLS()) return true;
    try {
      localStorage.setItem(KEY, str);
      return true;
    } catch (e) {
      return false;
    }
  }

  function R_TOPIC(id) {
    const list = data.READING || [];
    for (let i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function W_TOPIC(id) {
    const list = data.WRITING || [];
    for (let i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function int(v, def, min, max) {
    const n = Math.round(Number(v));
    if (!isFinite(n)) return def;
    return U.clamp(n, min, max);
  }

  function defaults() {
    return {
      v: 1,
      createdAt: U.todayISO(),
      settings: { goal: 10, sound: true, autoSpeak: true, theme: 'auto', typing: true },
      words: {},
      grammar: {},
      reading: {},
      writing: {},
      days: {}
    };
  }

  /** Приводит любые данные из хранилища/бэкапа к безопасному виду. */
  function migrate(raw) {
    const out = defaults();
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;

    const st = raw.settings;
    if (st && typeof st === 'object' && !Array.isArray(st)) {
      const goal = int(st.goal, 10, 5, 30);
      out.settings.goal = [5, 10, 15, 20, 30].includes(goal) ? goal : 10;
      out.settings.sound = st.sound !== false;
      out.settings.autoSpeak = st.autoSpeak !== false;
      out.settings.theme = ['auto', 'light', 'dark'].includes(st.theme) ? st.theme : 'auto';
      out.settings.typing = st.typing !== false;
    }
    if (U.isISODate(raw.createdAt)) out.createdAt = raw.createdAt;

    if (raw.words && typeof raw.words === 'object' && !Array.isArray(raw.words)) {
      Object.keys(raw.words).forEach(en => {
        const w = data.byWord[String(en).toLowerCase()];
        const p = raw.words[en];
        if (!w || !p || typeof p !== 'object' || Array.isArray(p)) return;
        out.words[w.en] = {
          box: int(p.box, 0, 0, srs.MAX_BOX),
          due: U.isISODate(p.due) ? p.due : U.todayISO(),
          seen: int(p.seen, 0, 0, 100000),
          right: int(p.right, 0, 0, 100000),
          wrong: int(p.wrong, 0, 0, 100000),
          lapses: int(p.lapses, 0, 0, 100000),
          last: U.isISODate(p.last) ? p.last : null
        };
      });
    }

    if (raw.grammar && typeof raw.grammar === 'object' && !Array.isArray(raw.grammar)) {
      Object.keys(raw.grammar).forEach(id => {
        const g = raw.grammar[id];
        if (!data.GRAMMAR_TOPIC[id] || !g || typeof g !== 'object' || Array.isArray(g)) return;
        out.grammar[id] = {
          right: int(g.right, 0, 0, 100000),
          total: int(g.total, 0, 0, 100000),
          best: int(g.best, 0, 0, 100),
          last: int(g.last, 0, 0, 100)
        };
        if (out.grammar[id].right > out.grammar[id].total) out.grammar[id].right = out.grammar[id].total;
      });
    }

    if (raw.reading && typeof raw.reading === 'object' && !Array.isArray(raw.reading)) {
      Object.keys(raw.reading).forEach(id => {
        const r = raw.reading[id];
        if (!R_TOPIC(id) || !r || typeof r !== 'object' || Array.isArray(r)) return;
        out.reading[id] = {
          right: int(r.right, 0, 0, 100000),
          total: int(r.total, 0, 0, 100000),
          best: int(r.best, 0, 0, 100),
          last: int(r.last, 0, 0, 100)
        };
        if (out.reading[id].right > out.reading[id].total) out.reading[id].right = out.reading[id].total;
      });
    }

    if (raw.writing && typeof raw.writing === 'object' && !Array.isArray(raw.writing)) {
      Object.keys(raw.writing).forEach(id => {
        const w = raw.writing[id];
        if (!W_TOPIC(id) || !w || typeof w !== 'object' || Array.isArray(w)) return;
        const text = typeof w.text === 'string' ? w.text.slice(0, 20000) : '';
        if (!text.trim()) return;
        out.writing[id] = { text: text, updatedAt: U.isISODate(w.updatedAt) ? w.updatedAt : U.todayISO() };
      });
    }

    if (raw.days && typeof raw.days === 'object' && !Array.isArray(raw.days)) {
      Object.keys(raw.days).forEach(date => {
        const d = raw.days[date];
        if (!U.isISODate(date) || !d || typeof d !== 'object' || Array.isArray(d)) return;
        const rec = {
          cards: int(d.cards, 0, 0, 100000),
          right: int(d.right, 0, 0, 100000),
          grammar: int(d.grammar, 0, 0, 100000),
          grammarRight: int(d.grammarRight, 0, 0, 100000)
        };
        if (rec.right > rec.cards) rec.right = rec.cards;
        if (rec.grammarRight > rec.grammar) rec.grammarRight = rec.grammar;
        if (rec.cards || rec.grammar) out.days[date] = rec;
      });
    }
    return out;
  }

  store.load = function () {
    store.loadCorrupt = false;
    const raw = readRaw();
    if (!raw) {
      state = defaults();
      return state;
    }
    try {
      const parsed = JSON.parse(raw);
      state = migrate(parsed);
    } catch (e) {
      store.loadCorrupt = true;
      state = defaults();
      try { if (hasLS()) localStorage.setItem(KEY + '.broken', raw); } catch (err) { /* ignore */ }
    }
    return state;
  };

  store.save = function () {
    if (!state) return false;
    lastSaveOk = writeRaw(JSON.stringify(state));
    return lastSaveOk;
  };

  store.lastSaveOk = function () { return lastSaveOk; };
  store.getState = function () { return state; };

  store.settings = function () { return state.settings; };

  store.updateSettings = function (patch) {
    const st = state.settings;
    if (!patch || typeof patch !== 'object') return st;
    if ('goal' in patch) {
      const g = int(patch.goal, st.goal, 5, 30);
      st.goal = [5, 10, 15, 20, 30].includes(g) ? g : st.goal;
    }
    if ('sound' in patch) st.sound = !!patch.sound;
    if ('autoSpeak' in patch) st.autoSpeak = !!patch.autoSpeak;
    if ('theme' in patch && ['auto', 'light', 'dark'].includes(patch.theme)) st.theme = patch.theme;
    store.save();
    return st;
  };

  /* ---------- слова ---------- */

  store.wordProgress = function (en) {
    return state.words[en] || null;
  };

  store.statusOf = function (en) {
    const p = state.words[en];
    if (!p || !p.seen) return 'new';
    return p.box >= 3 ? 'known' : 'learning';
  };

  store.dueWords = function (today) {
    const t = today || U.todayISO();
    return data.WORDS
      .filter(w => {
        const p = state.words[w.en];
        return p && p.seen && p.due <= t;
      })
      .sort((a, b) => {
        const pa = state.words[a.en], pb = state.words[b.en];
        if (pa.due !== pb.due) return pa.due < pb.due ? -1 : 1;
        return pa.box - pb.box;
      });
  };

  store.newWords = function () {
    return data.WORDS.filter(w => {
      const p = state.words[w.en];
      return !p || !p.seen;
    });
  };

  /** План занятия: повторения (не больше ~60% цели) + новые слова.
      levelId — необязательно: тогда берутся только слова этого уровня. */
  store.planSession = function (goal, levelId) {
    const g = U.clamp(int(goal || state.settings.goal, 10, 1, 100), 1, 100);
    const lv = levelId && data.levelById ? data.levelById(levelId) : null;
    const allowed = lv ? {} : null;
    if (lv) data.levelWords(levelId).forEach(w => { allowed[w.en] = 1; });
    const keep = w => !allowed || allowed[w.en];
    const due = store.dueWords().filter(keep);
    const news = store.newWords().filter(keep);
    const newTarget = Math.max(2, Math.round(g * 0.4));
    const dueTake = due.slice(0, Math.max(0, g - newTarget));
    const newTake = news.slice(0, Math.max(0, g - dueTake.length));
    return {
      items: U.shuffle(dueTake.concat(newTake)).map(w => w.en),
      dueCount: due.length,
      newCount: newTake.length,
      level: lv ? lv.id : '',
      levelLabel: lv ? lv.label : ''
    };
  };

  store.reviewWord = function (en, rating) {
    if (!data.byWord[en]) return null;
    const today = U.todayISO();
    const before = state.words[en] || srs.fresh(today);
    const after = srs.review(before, rating, today);
    state.words[en] = after;
    const day = ensureDay(today);
    day.cards += 1;
    if (rating !== 'again') day.right += 1;
    store.save();
    return after;
  };

  store.resetWord = function (en) {
    if (state.words[en]) {
      delete state.words[en];
      store.save();
      return true;
    }
    return false;
  };

  /* ---------- грамматика ---------- */

  store.grammarProgress = function (id) {
    return state.grammar[id] || null;
  };

  store.answerGrammar = function (id, ok) {
    const g = state.grammar[id] || (state.grammar[id] = { right: 0, total: 0, best: 0, last: 0 });
    g.total += 1;
    if (ok) g.right += 1;
    const day = ensureDay(U.todayISO());
    day.grammar += 1;
    if (ok) day.grammarRight += 1;
    store.save();
    return g;
  };

  store.finishGrammar = function (id, right, total) {
    const g = state.grammar[id] || (state.grammar[id] = { right: 0, total: 0, best: 0, last: 0 });
    const score = U.pct(right, total);
    g.last = score;
    g.best = Math.max(g.best || 0, score);
    store.save();
    return score;
  };

  /* ---------- чтение ---------- */

  store.readingProgress = function (id) {
    return state.reading[id] || null;
  };

  store.answerReading = function (id, ok) {
    const r = state.reading[id] || (state.reading[id] = { right: 0, total: 0, best: 0, last: 0 });
    r.total += 1;
    if (ok) r.right += 1;
    store.save();
    return r;
  };

  store.finishReading = function (id, right, total) {
    const r = state.reading[id] || (state.reading[id] = { right: 0, total: 0, best: 0, last: 0 });
    const score = U.pct(right, total);
    r.last = score;
    r.best = Math.max(r.best || 0, score);
    store.save();
    return score;
  };

  /* ---------- письмо ---------- */

  store.writingDraft = function (id) {
    const w = state.writing[id];
    return w ? w.text : '';
  };

  store.saveWriting = function (id, text) {
    if (!W_TOPIC(id)) return false;
    const t = String(text == null ? '' : text).slice(0, 20000);
    if (!t.trim()) {
      delete state.writing[id];
      store.save();
      return true;
    }
    state.writing[id] = { text: t, updatedAt: U.todayISO() };
    return store.save();
  };

  /* ---------- дни и статистика ---------- */

  function ensureDay(date) {
    if (!state.days[date]) state.days[date] = { cards: 0, right: 0, grammar: 0, grammarRight: 0 };
    return state.days[date];
  }

  function dayActive(rec) {
    return !!rec && ((rec.cards || 0) + (rec.grammar || 0) > 0);
  }

  function currentStreak(today) {
    let d = today;
    if (!dayActive(state.days[d])) d = U.addDays(today, -1);
    let n = 0;
    while (dayActive(state.days[d])) {
      n += 1;
      d = U.addDays(d, -1);
    }
    return n;
  }

  function bestStreak() {
    const dates = Object.keys(state.days).filter(d => dayActive(state.days[d])).sort();
    let best = 0, run = 0, prev = null;
    dates.forEach(d => {
      if (prev && U.daysBetween(prev, d) === 1) run += 1;
      else run = 1;
      if (run > best) best = run;
      prev = d;
    });
    return best;
  }

  store.day = function (date) {
    return state.days[date] || { cards: 0, right: 0, grammar: 0, grammarRight: 0 };
  };

  store.stats = function (today) {
    const t = today || U.todayISO();
    let seen = 0, known = 0, learning = 0, due = 0, right = 0, wrong = 0;
    data.WORDS.forEach(w => {
      const p = state.words[w.en];
      if (!p || !p.seen) return;
      seen += 1;
      right += p.right || 0;
      wrong += p.wrong || 0;
      if (p.box >= 3) known += 1;
      else learning += 1;
      if (p.due <= t) due += 1;
    });

    let gRight = 0, gTotal = 0, topicsStarted = 0;
    data.GRAMMAR.forEach(topic => {
      const g = state.grammar[topic.id];
      if (!g) return;
      gRight += g.right || 0;
      gTotal += g.total || 0;
      if ((g.total || 0) > 0) topicsStarted += 1;
    });

    const day = store.day(t);
    return {
      totalWords: data.WORDS.length,
      seen: seen,
      newCount: data.WORDS.length - seen,
      known: known,
      learning: learning,
      due: due,
      wordAccuracy: U.pct(right, right + wrong),
      wordRight: right,
      wordWrong: wrong,
      grammarRight: gRight,
      grammarTotal: gTotal,
      grammarAccuracy: U.pct(gRight, gTotal),
      topicsStarted: topicsStarted,
      topicsTotal: data.GRAMMAR.length,
      todayCards: day.cards || 0,
      todayRight: day.right || 0,
      todayGrammar: day.grammar || 0,
      todayGrammarRight: day.grammarRight || 0,
      activeToday: dayActive(day),
      streak: currentStreak(t),
      bestStreak: bestStreak()
    };
  };

  /** Последние n дней для полосок активности (старые → новые). */
  store.activity = function (n, today) {
    const t = today || U.todayISO();
    const out = [];
    for (let i = n - 1; i >= 0; i--) {
      const d = U.addDays(t, -i);
      const rec = state.days[d];
      out.push({
        date: d,
        cards: (rec && rec.cards) || 0,
        grammar: (rec && rec.grammar) || 0,
        active: dayActive(rec)
      });
    }
    return out;
  };

  store.streak = function (today) { return currentStreak(today || U.todayISO()); };

  /* ---------- бэкап и сброс ---------- */

  store.backup = function () {
    return {
      app: BACKUP_APP,
      exportedAt: new Date().toISOString(),
      data: JSON.parse(JSON.stringify(state))
    };
  };

  store.backupText = function () {
    return JSON.stringify(store.backup(), null, 2);
  };

  store.importJSON = function (obj) {
    if (obj && typeof obj === 'object' && obj.app && obj.app !== BACKUP_APP) {
      throw new Error('Это бэкап другого приложения, а не «Английского».');
    }
    let payload = obj;
    if (obj && typeof obj === 'object' && obj.data && typeof obj.data === 'object') payload = obj.data;
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error('Это не файл прогресса английского.');
    }
    if (!('words' in payload) && !('grammar' in payload) && !('days' in payload) &&
        !('settings' in payload) && !('reading' in payload) && !('writing' in payload)) {
      throw new Error('Это не файл прогресса английского.');
    }
    const next = migrate(payload);
    const prev = state;
    state = next;
    if (!store.save()) {
      state = prev;
      store.save();
      throw new Error('Не хватает места, чтобы сохранить. Освободи память и попробуй снова.');
    }
    store.loadCorrupt = false;
    return true;
  };

  store.reset = function () {
    state = defaults();
    store.loadCorrupt = false;
    try { if (hasLS()) localStorage.removeItem(KEY + '.broken'); } catch (e) { /* ignore */ }
    return store.save();
  };

  store.clearBroken = function () {
    store.loadCorrupt = false;
    state = defaults();
    try { if (hasLS()) localStorage.removeItem(KEY + '.broken'); } catch (e) { /* ignore */ }
    return store.save();
  };

  store.KEY = KEY;
  store.BACKUP_APP = BACKUP_APP;
})();
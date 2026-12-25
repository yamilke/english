/* «Микс дня»: десять заданий вперемешку — слова, пропуски и грамматика.
   Упор на то, в чём были ошибки. */
(function () {
  'use strict';
  const E = (window.E = window.E || {});
  const U = E.util;
  const C = E.check;
  const store = E.store;
  const data = E.data;
  const views = (E.views = E.views || {});

  const SIZE = 10;

  let session = null;

  function escapeRe(s) {
    return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  /** Предложение с пропуском вместо слова, если слово есть в примере. */
  function gapOf(w) {
    const re = new RegExp('(^|[^A-Za-z])(' + escapeRe(w.en) + ')(?=[^A-Za-z]|$)', 'i');
    const m = re.exec(w.ex || '');
    if (!m) return null;
    const start = m.index + m[1].length;
    return { before: w.ex.slice(0, start), after: w.ex.slice(start + m[2].length) };
  }

  function topicTitle(id) {
    const t = data.TOPICS.find(x => x.id === id);
    return t ? t.title : '';
  }

  /** Слова: сначала те, где были ошибки или пора повторить. */
  function wordPool() {
    const seen = [];
    const fresh = [];
    data.WORDS.forEach(w => {
      const p = store.wordProgress(w.en);
      if (p && p.seen) seen.push({ w: w, score: (p.wrong || 0) * 2 + (p.lapses || 0) });
      else fresh.push({ w: w, score: 0 });
    });
    seen.sort((a, b) => b.score - a.score);
    const ordered = seen.concat(fresh.map(f => f));
    return ordered.map(x => x.w);
  }

  function grammarQuestions(limit) {
    if (limit <= 0) return [];
    const started = [];
    const rest = [];
    data.GRAMMAR.forEach(t => {
      const g = store.grammarProgress(t.id);
      if (g && g.total > 0) started.push(t);
      else rest.push(t);
    });
    // сначала темы, где уже были ошибки, потом остальные — но всегда добираем до лимита
    const ordered = U.shuffle(started).concat(U.shuffle(rest));
    const questions = [];
    for (let i = 0; i < ordered.length && questions.length < limit; i++) {
      const t = ordered[i];
      const qs = U.shuffle(t.questions.slice());
      const q = qs[0];
      if (!q) continue;
      questions.push({ topicId: t.id, q: q });
    }
    return questions;
  }

  function shuffleOptions(q) {
    const pairs = q.options.map((opt, i) => ({ opt: opt, ok: i === q.a }));
    const mixed = U.shuffle(pairs);
    return {
      q: q.q,
      why: q.why,
      options: mixed.map(p => p.opt),
      a: mixed.findIndex(p => p.ok)
    };
  }

  function buildSession() {
    const words = wordPool();
    const picked = [];
    const used = {};
    const take = (filter) => {
      for (let i = 0; i < words.length; i++) {
        const w = words[i];
        if (used[w.en]) continue;
        if (filter && !filter(w)) continue;
        used[w.en] = true;
        picked.push(w);
        return w;
      }
      return null;
    };

    const typed = [];
    for (let i = 0; i < 4; i++) {
      const w = take(null);
      if (w) typed.push(w);
    }
    const gaps = [];
    for (let i = 0; i < 3; i++) {
      const w = take(x => !!gapOf(x));
      if (w) gaps.push(w);
    }

    const items = typed.map(w => ({ kind: 'word', en: w.en }))
      .concat(gaps.map(w => ({ kind: 'gap', en: w.en })));

    grammarQuestions(Math.min(3, SIZE - items.length)).forEach(g => {
      items.push({ kind: 'grammar', topicId: g.topicId, item: shuffleOptions(g.q) });
    });

    return {
      items: U.shuffle(items),
      idx: 0,
      right: 0,
      typed: '',
      verdict: null,
      chosen: null,
      done: false,
      byKind: { word: 0, gap: 0, grammar: 0 }
    };
  }

  function currentItem() {
    return session ? session.items[session.idx] : null;
  }

  function currentWord(item) {
    return item && data.byWord[item.en] ? data.byWord[item.en] : null;
  }

  /* ---------- стартовый экран ---------- */

  function renderHome(view) {
    session = null;
    const st = store.stats();
    const plan = store.planSession();
    const ready = plan.items.length > 0 || st.grammarTotal > 0 || st.seen > 0;

    view.innerHTML =
      '<div class="view-head"><h1>Микс дня</h1>' +
      '<p class="sub">10 заданий вперемешку: слова, пропуски, грамматика</p></div>' +
      '<section class="card mix-card">' +
      '<div class="mix-row"><span class="mix-ico">🔤</span><div><b>4 слова</b><p>Напечатать английское слово по переводу</p></div></div>' +
      '<div class="mix-row"><span class="mix-ico">✏️</span><div><b>3 пропуска</b><p>Вставить слово в предложение</p></div></div>' +
      '<div class="mix-row"><span class="mix-ico">📘</span><div><b>3 правила</b><p>Короткий вопрос по грамматике</p></div></div>' +
      '</section>' +
      (ready
        ? '<button type="button" class="btn primary big" data-action="mix-start">Начать микс</button>'
        : '<section class="empty"><div class="empty-ico">🌱</div><h2>Пока пусто</h2>' +
          '<p>Сначала выучи несколько слов — тогда микс соберётся сам.</p>' +
          '<button type="button" class="btn primary" data-goto="#/learn">К словам</button></section>') +
      (st.seen > 0
        ? '<p class="hint">Задания подбираются по твоим ошибкам: что забывается — встретится чаще.</p>'
        : '');

    const start = view.querySelector('[data-action="mix-start"]');
    if (start) start.addEventListener('click', () => { session = buildSession(); E.rerender(); });
  }

  /* ---------- занятие ---------- */

  function promptHtml(item) {
    const w = currentWord(item);
    if (!w) return '';
    const top = '<div class="flash-top"><span class="flash-pos">' + U.esc(w.pos) + ' · ' + U.esc(topicTitle(w.topic)) + '</span>' +
      '<span class="flash-badge learning">микс</span></div>';
    const gap = item.kind === 'gap' ? gapOf(w) : null;
    return '<div class="flash flash-typed">' + top +
      '<form class="type-form" data-type-form autocomplete="off">' +
      '<div class="type-body">' +
      (gap
        ? '<p class="type-ask">Вставь слово в предложение</p>' +
          '<p class="type-sentence">' + U.esc(gap.before) + '<span class="type-blank">___</span>' + U.esc(gap.after) + '</p>' +
          '<p class="type-sentence-ru">' + U.esc(w.exRu) + '</p>'
        : '<p class="type-ask">Как это по-английски?</p>' +
          '<p class="type-ru">' + U.esc(w.ru) + '</p>' +
          '<p class="type-hint">' + U.esc(w.pos) + '</p>') +
      '<input class="inp type-input" data-type-input value="' + U.esc(session.typed) + '" ' +
      'placeholder="напечатай слово" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="Твой ответ">' +
      '<div class="btn-col">' +
      '<button type="submit" class="btn primary big" data-action="mix-check">Проверить</button>' +
      '<button type="button" class="ghost-btn" data-action="mix-give-up">Не знаю — показать ответ</button>' +
      '</div></div></form></div>';
  }

  function resultHtml(item) {
    const w = currentWord(item);
    if (!w) return '';
    const v = session.verdict;
    const head = v === 'right' ? 'Верно' : v === 'almost' ? 'Почти' : 'Пока нет';
    const cls = v === 'right' ? 'is-right' : v === 'almost' ? 'is-almost' : 'is-wrong';
    const mine = session.typed && v !== 'right' ? '<div class="tr-mine">Ты: <b>' + U.esc(session.typed) + '</b></div>' : '';
    return '<div class="flash flash-result">' +
      '<div class="type-result ' + cls + '">' +
      '<div class="tr-head">' + head + '</div>' +
      '<div class="tr-word">' + U.esc(w.en) + '</div>' +
      '<div class="tr-ru">' + U.esc(w.ru) + '</div>' +
      mine +
      '<div class="flash-ex">' + U.esc(w.ex) + '<span class="flash-ex-ru">' + U.esc(w.exRu) + '</span></div>' +
      '</div>' +
      '<button type="button" class="btn primary big" data-action="mix-next">' +
      (session.idx + 1 >= session.items.length ? 'Результат' : 'Дальше') + '</button></div>';
  }

  function grammarHtml(item) {
    const q = item.item;
    const chosen = session.chosen;
    const feedback = chosen == null ? '' :
      '<div class="quiz-feedback ' + (chosen === q.a ? 'ok' : 'bad') + '" role="status">' +
      '<div class="qf-title">' + (chosen === q.a ? 'Верно!' : 'Правильный ответ: ' + U.esc(q.options[q.a])) + '</div>' +
      '<div class="qf-why">' + U.esc(q.why) + '</div></div>';
    return '<div class="quiz-q">' + U.esc(q.q) + '</div>' +
      '<div class="quiz-options">' +
      q.options.map((opt, i) => {
        let cls = '';
        if (chosen != null) {
          if (i === q.a) cls = ' is-right';
          else if (i === chosen) cls = ' is-wrong';
          else cls = ' is-dim';
        }
        return '<button type="button" class="quiz-opt ' + cls + '" data-mix-opt="' + i + '"' +
          (chosen != null ? ' disabled' : '') + '>' +
          '<span class="opt-letter">' + 'ABCD'[i] + '</span>' + U.esc(opt) + '</button>';
      }).join('') + '</div>' + feedback +
      (chosen != null
        ? '<button type="button" class="btn primary big" data-action="mix-next">' +
          (session.idx + 1 >= session.items.length ? 'Результат' : 'Дальше') + '</button>'
        : '');
  }

  function paint(view) {
    if (!session) return;
    if (session.done) return paintDone(view);

    const item = currentItem();
    const pct = Math.round(session.idx / session.items.length * 100);
    const label = item.kind === 'grammar' ? 'Правило' : item.kind === 'gap' ? 'Пропуск' : 'Слово';

    view.innerHTML =
      '<div class="study">' +
      '<div class="study-top">' +
      '<button type="button" class="ghost-btn" data-action="mix-exit">← Выйти</button>' +
      '<span class="study-progress-text">' + label + ' · ' + (session.idx + 1) + ' / ' + session.items.length + '</span>' +
      '</div>' +
      '<div class="study-bar" aria-hidden="true"><span style="width:' + pct + '%"></span></div>' +
      (item.kind === 'grammar'
        ? grammarHtml(item)
        : (session.verdict ? resultHtml(item) : promptHtml(item))) +
      '</div>';
  }

  function paintDone(view) {
    const total = session.items.length || 1;
    const score = U.pct(session.right, total);
    view.innerHTML =
      '<div class="done">' +
      '<div class="done-ico">' + (score >= 80 ? '🎯' : '💪') + '</div>' +
      '<h1>' + (score >= 80 ? 'Сильный день!' : 'Микс пройден') + '</h1>' +
      '<p class="sub">' + session.items.length + ' ' + U.plural(session.items.length, 'задание', 'задания', 'заданий') + ' вперемешку</p>' +
      '<div class="stat-grid">' +
      '<div class="stat"><div class="stat-val">' + session.right + '<small> / ' + total + '</small></div><div class="stat-label">верно</div></div>' +
      '<div class="stat"><div class="stat-val">' + score + '<small>%</small></div><div class="stat-label">результат</div></div>' +
      '<div class="stat"><div class="stat-val">' + session.byKind.word + '</div><div class="stat-label">слов</div></div>' +
      '<div class="stat"><div class="stat-val">' + session.byKind.gap + '</div><div class="stat-label">пропусков</div></div>' +
      '</div>' +
      '<div class="btn-col">' +
      '<button type="button" class="btn primary big" data-action="mix-again">Ещё микс</button>' +
      '<button type="button" class="btn" data-goto="#/path">К пути</button>' +
      '</div>' +
      '<p class="hint">«Ещё микс» собирает новые задания — слова и правила не повторяются подряд.</p>' +
      '</div>';
  }

  /* ---------- действия ---------- */

  function check() {
    const item = currentItem();
    if (!item || session.verdict || item.kind === 'grammar') return;
    const input = document.querySelector('[data-type-input]');
    const w = currentWord(item);
    const value = input ? input.value : session.typed;
    session.typed = String(value || '').trim();
    session.verdict = C.verdict(value, w.en);
    store.reviewWord(w.en, C.ratingOf[session.verdict] || 'again');
    if (session.verdict !== 'wrong') session.right += 1;
    session.byKind[item.kind] += 1;
    if (session.verdict !== 'wrong' && store.settings().sound) U.speak(w.en);
    paint(document.getElementById('view'));
  }

  function choose(i) {
    const item = currentItem();
    if (!item || item.kind !== 'grammar' || session.chosen != null) return;
    session.chosen = i;
    const ok = i === item.item.a;
    store.answerGrammar(item.topicId, ok);
    if (ok) session.right += 1;
    session.byKind.grammar += 1;
    paint(document.getElementById('view'));
  }

  function next() {
    if (!session) return;
    session.idx += 1;
    session.verdict = null;
    session.chosen = null;
    session.typed = '';
    if (session.idx >= session.items.length) session.done = true;
    paint(document.getElementById('view'));
  }

  function renderMix(view, signal) {
    if (!session) { renderHome(view); return; }
    paint(view);

    view.addEventListener('click', ev => {
      if (!session) return;
      const opt = ev.target.closest('[data-mix-opt]');
      if (opt && !opt.disabled) { choose(Number(opt.getAttribute('data-mix-opt'))); return; }

      const action = ev.target.closest('[data-action]');
      if (!action) return;
      const a = action.getAttribute('data-action');
      if (a === 'mix-check') { check(); return; }
      if (a === 'mix-give-up') {
        const input = document.querySelector('[data-type-input]');
        if (input) input.value = '';
        session.typed = '';
        check();
        return;
      }
      if (a === 'mix-next') { next(); return; }
      if (a === 'mix-again') { session = buildSession(); E.rerender(); return; }
      if (a === 'mix-exit') { session = null; E.navigate('#/path'); }
    }, { signal });

    view.addEventListener('submit', ev => {
      if (!session) return;
      if (ev.target.closest('[data-type-form]')) {
        ev.preventDefault();
        check();
      }
    }, { signal });

    view.addEventListener('input', ev => {
      const input = ev.target.closest('[data-type-input]');
      if (input && session) session.typed = input.value;
    }, { signal });

    document.addEventListener('keydown', ev => {
      if (!session || session.done) return;
      const tag = (ev.target && ev.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (ev.key === 'Enter') {
        const item = currentItem();
        if (!item) return;
        if (item.kind === 'grammar' && session.chosen != null) { ev.preventDefault(); next(); }
        else if (item.kind !== 'grammar' && session.verdict) { ev.preventDefault(); next(); }
      }
      if (/^[1-4]$/.test(ev.key)) {
        const item = currentItem();
        if (item && item.kind === 'grammar' && session.chosen == null) {
          const idx = Number(ev.key) - 1;
          if (idx < item.item.options.length) choose(idx);
        }
      }
    }, { signal });
  }

  views.mix = {
    render(view, signal) {
      if (session) renderMix(view, signal);
      else renderHome(view);
    }
  };
})();

/* «Чтение»: короткие тексты по уровням и вопросы на понимание. */
(function () {
  'use strict';
  const E = (window.E = window.E || {});
  const U = E.util;
  const store = E.store;
  const data = E.data;
  const views = (E.views = E.views || {});

  let quiz = null;

  function texts() { return data.READING || []; }

  function textById(id) {
    return texts().find(t => t.id === id) || null;
  }

  function levelLabel(id) {
    const lv = (data.LEVELS || []).find(l => l.id === id);
    return lv ? lv.label : id;
  }

  function wordsCount(text) {
    return String(text || '').trim().split(/\s+/).filter(Boolean).length;
  }

  /* ---------- список ---------- */

  function renderList(view) {
    quiz = null;
    const all = texts();
    if (!all.length) {
      view.innerHTML = '<div class="empty"><div class="empty-ico">📖</div><h2>Тексты скоро появятся</h2>' +
        '<p>Пока можно учить слова и грамматику.</p>' +
        '<button type="button" class="btn primary" data-goto="#/learn">К словам</button></div>';
      return;
    }

    let done = 0;
    all.forEach(t => {
      const r = store.readingProgress(t.id);
      if (r && r.best >= 60) done += 1;
    });

    const groups = [];
    all.forEach(t => {
      let g = groups.find(x => x.id === t.level);
      if (!g) { g = { id: t.level, items: [] }; groups.push(g); }
      g.items.push(t);
    });

    view.innerHTML =
      '<div class="view-head"><h1>Чтение</h1>' +
      '<p class="sub">Короткие тексты и вопросы: понимаешь ли смысл</p></div>' +
      '<section class="card stat-card"><div class="mini-stats">' +
      '<div><b>' + done + '</b><span>прочитано</span></div>' +
      '<div><b>' + all.length + '</b><span>всего</span></div>' +
      '</div></section>' +
      groups.map(g =>
        '<h2 class="group-title">' + U.esc(levelLabel(g.id)) + '</h2>' +
        '<div class="read-list">' + g.items.map(t => {
          const r = store.readingProgress(t.id);
          const best = r && r.total ? r.best : null;
          return '<button type="button" class="read-row" data-goto="#/reading/' + U.esc(t.id) + '">' +
            '<span class="read-main">' +
            '<span class="read-title">' + U.esc(t.title) + '</span>' +
            '<span class="read-sub">' + wordsCount(t.text) + ' слов · ' + t.questions.length + ' вопроса</span>' +
            '</span>' +
            '<span class="read-right">' +
            (best == null ? '<small class="is-empty">не читал</small>' : '<b>' + best + '%</b>') +
            '</span></button>';
        }).join('') + '</div>'
      ).join('') +
      '<div class="btn-col row-gap">' +
      '<button type="button" class="btn" data-goto="#/writing">Перейти к письму →</button>' +
      '</div>' +
      '<p class="hint">Читай не переводя каждое слово: сначала попробуй понять смысл целиком, потом отвечай.</p>';
  }

  /* ---------- чтение ---------- */

  function buildQuiz(id) {
    const t = textById(id);
    return {
      id: id,
      items: t.questions.map(q => {
        const pairs = q.options.map((opt, i) => ({ opt: opt, ok: i === q.a }));
        const mixed = U.shuffle(pairs);
        return {
          q: q.q,
          why: q.why,
          options: mixed.map(p => p.opt),
          a: mixed.findIndex(p => p.ok)
        };
      }),
      idx: 0,
      right: 0,
      chosen: null,
      done: false
    };
  }

  function paint(view) {
    const t = textById(quiz ? quiz.id : '');
    if (!quiz || !t) { renderList(view); return; }

    if (quiz.done) {
      const score = U.pct(quiz.right, quiz.items.length);
      const r = store.readingProgress(quiz.id);
      view.innerHTML =
        '<div class="done">' +
        '<div class="done-ico">' + (score >= 80 ? '🎯' : '📖') + '</div>' +
        '<h1>' + (score >= 80 ? 'Всё понял!' : 'Хорошее чтение') + '</h1>' +
        '<p class="sub">' + U.esc(t.title) + '</p>' +
        '<div class="stat-grid">' +
        '<div class="stat"><div class="stat-val">' + quiz.right + '<small> / ' + quiz.items.length + '</small></div><div class="stat-label">верно</div></div>' +
        '<div class="stat"><div class="stat-val">' + score + '<small>%</small></div><div class="stat-label">понимание</div></div>' +
        '<div class="stat"><div class="stat-val">' + (r ? r.best : score) + '<small>%</small></div><div class="stat-label">лучший</div></div>' +
        '</div>' +
        '<div class="btn-col">' +
        '<button type="button" class="btn primary big" data-action="retry">Перечитать</button>' +
        '<button type="button" class="btn" data-goto="#/reading">К списку</button>' +
        '<button type="button" class="btn" data-goto="#/writing">К письму</button>' +
        '</div></div>';
      return;
    }

    const item = quiz.items[quiz.idx];
    const pct = Math.round(quiz.idx / quiz.items.length * 100);
    const feedback = quiz.chosen == null ? '' :
      '<div class="quiz-feedback ' + (quiz.chosen === item.a ? 'ok' : 'bad') + '" role="status">' +
      '<div class="qf-title">' + (quiz.chosen === item.a ? 'Верно!' : 'Правильный ответ: ' + U.esc(item.options[item.a])) + '</div>' +
      '<div class="qf-why">' + U.esc(item.why) + '</div></div>';

    view.innerHTML =
      '<div class="study">' +
      '<div class="study-top">' +
      '<button type="button" class="ghost-btn" data-action="back">← К списку</button>' +
      '<span class="study-progress-text">' + U.esc(levelLabel(t.level)) + ' · вопрос ' + (quiz.idx + 1) + ' / ' + quiz.items.length + '</span>' +
      '</div>' +
      '<div class="study-bar" aria-hidden="true"><span style="width:' + pct + '%"></span></div>' +
      '<details class="card read-text-card"' + (quiz.idx === 0 ? ' open' : '') + '>' +
      '<summary>' + U.esc(t.title) + ' · ' + wordsCount(t.text) + ' слов</summary>' +
      '<div class="read-text">' + U.esc(t.text) + '</div>' +
      '</details>' +
      '<div class="quiz-q read-q">' + U.esc(item.q) + '</div>' +
      '<div class="quiz-options">' +
      item.options.map((opt, i) => {
        let cls = '';
        if (quiz.chosen != null) {
          if (i === item.a) cls = ' is-right';
          else if (i === quiz.chosen) cls = ' is-wrong';
          else cls = ' is-dim';
        }
        return '<button type="button" class="quiz-opt ' + cls + '" data-opt="' + i + '"' +
          (quiz.chosen != null ? ' disabled' : '') + '>' +
          '<span class="opt-letter">' + 'ABCD'[i] + '</span>' + U.esc(opt) + '</button>';
      }).join('') + '</div>' +
      feedback +
      '<div class="quiz-next"' + (quiz.chosen == null ? ' hidden' : '') + '>' +
      '<button type="button" class="btn primary big" data-action="next">' +
      (quiz.idx + 1 >= quiz.items.length ? 'Результат' : 'Дальше') + ' →</button></div>' +
      '</div>';
  }

  function choose(i) {
    if (!quiz || quiz.done || quiz.chosen != null) return;
    const item = quiz.items[quiz.idx];
    quiz.chosen = i;
    if (i === item.a) quiz.right += 1;
    paint(document.getElementById('view'));
  }

  function next() {
    if (!quiz || quiz.done || quiz.chosen == null) return;
    quiz.idx += 1;
    quiz.chosen = null;
    if (quiz.idx >= quiz.items.length) {
      quiz.done = true;
      store.finishReading(quiz.id, quiz.right, quiz.items.length);
    }
    paint(document.getElementById('view'));
  }

  function renderRead(view, id, signal) {
    if (!textById(id)) { E.navigate('#/reading'); return; }
    if (!quiz || quiz.id !== id) quiz = buildQuiz(id);
    paint(view);

    view.addEventListener('click', ev => {
      const opt = ev.target.closest('[data-opt]');
      if (opt && !opt.disabled) { choose(Number(opt.getAttribute('data-opt'))); return; }
      const action = ev.target.closest('[data-action]');
      if (!action) return;
      const a = action.getAttribute('data-action');
      if (a === 'next') next();
      else if (a === 'back') { quiz = null; E.navigate('#/reading'); }
      else if (a === 'retry') { quiz = buildQuiz(id); paint(view); }
    }, { signal });

    document.addEventListener('keydown', ev => {
      if (!quiz || quiz.done) return;
      if (ev.key === 'Enter' && quiz.chosen != null) { ev.preventDefault(); next(); return; }
      if (/^[1-4]$/.test(ev.key) && quiz.chosen == null) {
        const idx = Number(ev.key) - 1;
        if (idx < quiz.items[quiz.idx].options.length) choose(idx);
      }
    }, { signal });
  }

  views.reading = {
    render(view, id, signal) {
      if (id) renderRead(view, id, signal);
      else renderList(view);
    }
  };
})();

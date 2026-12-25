/* Экран «Грамматика»: темы и упражнения с объяснениями. */
(function () {
  'use strict';
  const E = (window.E = window.E || {});
  const U = E.util;
  const store = E.store;
  const data = E.data;
  const views = (E.views = E.views || {});

  let quiz = null;

  function topicProgress(id) {
    return store.grammarProgress(id);
  }

  function render(view) {
    const st = store.stats();
    quiz = null;

    // темы по уровням: так 70 тем не сливаются в одну длинную ленту
    const groups = [];
    (data.LEVELS || []).forEach(lv => {
      const items = (lv.topics || []).map(id => data.GRAMMAR_TOPIC[id]).filter(Boolean);
      if (items.length) groups.push({ label: lv.label, items: items });
    });
    const listed = new Set();
    groups.forEach(g => g.items.forEach(t => listed.add(t.id)));
    const rest = data.GRAMMAR.filter(t => !listed.has(t.id));
    if (rest.length) groups.push({ label: 'Ещё темы', items: rest });

    const rowHtml = topic => {
      const g = topicProgress(topic.id);
      const acc = g && g.total ? U.pct(g.right, g.total) : 0;
      return '<button type="button" class="topic-row" data-goto="#/quiz/' + topic.id + '">' +
        '<span class="topic-main">' +
        '<span class="topic-title">' + U.esc(topic.title) + '</span>' +
        '<span class="topic-sub">' + U.esc(topic.sub) + ' · ' + topic.questions.length + ' вопросов</span>' +
        (g && g.total
          ? '<span class="topic-bar"><span style="width:' + acc + '%"></span></span>'
          : '<span class="topic-bar is-empty"></span>') +
        '</span>' +
        '<span class="topic-right">' +
        (g && g.total ? '<b>' + acc + '%</b><small>' + g.right + ' из ' + g.total + '</small>' : '<small class="is-empty">не начато</small>') +
        '</span>' +
        '</button>';
    };

    view.innerHTML =
      '<div class="view-head"><h1>Грамматика</h1>' +
      '<p class="sub">' + data.GRAMMAR.length + ' тем · короткие правила и практика</p></div>' +
      '<section class="card stat-card gram-stat-card">' +
      '<div class="mini-stats">' +
      '<div><b>' + st.grammarAccuracy + '%</b><span>точность</span></div>' +
      '<div><b>' + st.grammarTotal + '</b><span>ответов</span></div>' +
      '<div><b>' + st.topicsStarted + '</b><span>тем начато</span></div>' +
      '<div><b>' + st.topicsTotal + '</b><span>всего тем</span></div>' +
      '</div></section>' +
      groups.map(g =>
        '<h2 class="group-title">' + U.esc(g.label) + '</h2>' +
        '<div class="topic-list">' + g.items.map(rowHtml).join('') + '</div>'
      ).join('') +
      '<p class="hint">Ошибся — ничего страшного: сразу увидишь правило. Можно проходить тему сколько угодно раз, лучший результат сохранится.</p>';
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

  function buildQuiz(id) {
    const topic = data.GRAMMAR_TOPIC[id];
    return {
      id: id,
      items: U.shuffle(topic.questions.map(shuffleOptions)),
      idx: 0,
      right: 0,
      answered: 0,
      chosen: null,
      done: false
    };
  }

  function paintQuiz(view) {
    if (!quiz) return;
    const topic = data.GRAMMAR_TOPIC[quiz.id];

    if (quiz.done) {
      const top = quiz.items.length;
      const score = U.pct(quiz.right, top);
      const g = store.grammarProgress(quiz.id);
      view.innerHTML =
        '<div class="done">' +
        '<div class="done-ico">' + (score >= 80 ? '🎯' : '💪') + '</div>' +
        '<h1>' + (score >= 80 ? 'Отлично!' : 'Хорошая тренировка') + '</h1>' +
        '<p class="sub">' + U.esc(topic.title) + '</p>' +
        '<div class="stat-grid">' +
        '<div class="stat"><div class="stat-val">' + quiz.right + '<small> / ' + top + '</small></div><div class="stat-label">верно</div></div>' +
        '<div class="stat"><div class="stat-val">' + score + '<small>%</small></div><div class="stat-label">результат</div></div>' +
        '<div class="stat"><div class="stat-val">' + (g ? g.best : score) + '<small>%</small></div><div class="stat-label">лучший</div></div>' +
        '</div>' +
        '<div class="btn-col">' +
        '<button type="button" class="btn primary big" data-action="retry">Пройти ещё раз</button>' +
        '<button type="button" class="btn" data-goto="#/grammar">К темам</button>' +
        '<button type="button" class="btn" data-goto="#/learn">К словам</button>' +
        '</div></div>';
      return;
    }

    const item = quiz.items[quiz.idx];
    const pct = Math.round(quiz.idx / quiz.items.length * 100);
    const feedback = quiz.chosen == null ? '' :
      '<div class="quiz-feedback ' + (quiz.chosen === item.a ? 'ok' : 'bad') + '" role="status">' +
      '<div class="qf-title">' + (quiz.chosen === item.a ? 'Верно!' : 'Правильный ответ: ' + U.esc(item.options[item.a])) + '</div>' +
      '<div class="qf-why">' + U.esc(item.why) + '</div>' +
      '</div>';

    view.innerHTML =
      '<div class="study quiz">' +
      '<div class="study-top">' +
      '<button type="button" class="ghost-btn" data-action="back">← К темам</button>' +
      '<span class="study-progress-text">' + U.esc(topic.title) + ' · ' + (quiz.idx + 1) + ' / ' + quiz.items.length + '</span>' +
      '</div>' +
      '<div class="study-bar" aria-hidden="true"><span style="width:' + pct + '%"></span></div>' +
      '<div class="quiz-q">' + U.esc(item.q) + '</div>' +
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
      }).join('') +
      '</div>' +
      feedback +
      '<div class="quiz-next"' + (quiz.chosen == null ? ' hidden' : '') + '>' +
      '<button type="button" class="btn primary big" data-action="next">' +
      (quiz.idx + 1 >= quiz.items.length ? 'Результат' : 'Дальше') + ' →</button>' +
      '</div>' +
      '<p class="hint">Совет: не спеши и вспомни правило. Объяснение появится после ответа.</p>' +
      '</div>';
  }

  function choose(i) {
    if (!quiz || quiz.done || quiz.chosen != null) return;
    const item = quiz.items[quiz.idx];
    quiz.chosen = i;
    quiz.answered += 1;
    const ok = i === item.a;
    if (ok) quiz.right += 1;
    store.answerGrammar(quiz.id, ok);
    paintQuiz(document.getElementById('view'));
  }

  function next() {
    if (!quiz || quiz.done || quiz.chosen == null) return;
    quiz.idx += 1;
    quiz.chosen = null;
    if (quiz.idx >= quiz.items.length) {
      quiz.done = true;
      store.finishGrammar(quiz.id, quiz.right, quiz.items.length);
    }
    paintQuiz(document.getElementById('view'));
  }

  function renderQuiz(view, id, signal) {
    if (!quiz || quiz.id !== id) quiz = buildQuiz(id);
    paintQuiz(view);

    view.addEventListener('click', ev => {
      const opt = ev.target.closest('[data-opt]');
      if (opt && !opt.disabled) {
        choose(Number(opt.getAttribute('data-opt')));
        return;
      }
      const action = ev.target.closest('[data-action]');
      if (!action) return;
      const a = action.getAttribute('data-action');
      if (a === 'next') next();
      else if (a === 'back') { quiz = null; E.navigate('#/grammar'); }
      else if (a === 'retry') { quiz = buildQuiz(id); paintQuiz(view); }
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

  views.grammar = { render, renderQuiz };
})();
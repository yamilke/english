/* Экран «Прогресс»: серия, активность, слова и грамматика. */
(function () {
  'use strict';
  const E = (window.E = window.E || {});
  const U = E.util;
  const store = E.store;
  const data = E.data;
  const views = (E.views = E.views || {});

  function barHtml(day, max) {
    const total = day.cards + day.grammar;
    const h = total ? Math.max(6, Math.round(total / max * 100)) : 0;
    const wd = U.weekdayName(day.date);
    return '<div class="act-col" title="' + U.fmtDate(day.date) + ': слов ' + day.cards + ', грамматики ' + day.grammar + '">' +
      '<div class="act-track"><span class="act-bar' + (total ? '' : ' is-empty') + '" style="height:' + h + '%"></span></div>' +
      '<span class="act-day">' + wd.slice(0, 2) + '</span></div>';
  }

  function render(view) {
    const st = store.stats();
    const activity = store.activity(14);
    const max = Math.max(1, ...activity.map(d => d.cards + d.grammar));
    const totalSeen = st.seen || 0;
    const breakdown = [
      { cls: 'known', n: st.known, label: 'в памяти' },
      { cls: 'learning', n: st.learning, label: 'учу' },
      { cls: 'new', n: st.newCount, label: 'новые' }
    ];
    const sum = Math.max(1, totalSeen + st.newCount);

    view.innerHTML =
      '<div class="view-head"><h1>Прогресс</h1>' +
      '<p class="sub">' + (st.streak ? 'Ты занимаешься ' + st.streak + ' ' + U.plural(st.streak, 'день', 'дня', 'дней') + ' подряд. Так держать!' : 'Первое занятие — самый важный шаг.') + '</p></div>' +

      '<div class="stat-grid">' +
      '<div class="stat"><div class="stat-val">' + st.streak + '</div><div class="stat-label">серия подряд</div></div>' +
      '<div class="stat"><div class="stat-val">' + st.known + '</div><div class="stat-label">слов в памяти</div></div>' +
      '<div class="stat"><div class="stat-val">' + st.wordAccuracy + '<small>%</small></div><div class="stat-label">точность слов</div></div>' +
      '<div class="stat"><div class="stat-val">' + st.due + '</div><div class="stat-label">к повторению</div></div>' +
      '</div>' +

      '<section class="card">' +
      '<div class="card-head"><span class="card-title">Активность</span><span class="card-preview">14 дней</span></div>' +
      '<div class="card-body">' +
      '<div class="act-chart">' + activity.map(d => barHtml(d, max)).join('') + '</div>' +
      '<p class="hint">Высота столбика — сколько слов и вопросов за день. Серия прерывается, если пропустить день.</p>' +
      '</div></section>' +

      '<section class="card">' +
      '<div class="card-head"><span class="card-title">Слова</span><span class="card-preview">' + st.totalWords + ' всего</span></div>' +
      '<div class="card-body">' +
      '<div class="stack-bar" aria-hidden="true">' +
      breakdown.map(b => '<span class="' + b.cls + '" style="width:' + (b.n / sum * 100) + '%"></span>').join('') +
      '</div>' +
      '<div class="legend">' +
      breakdown.map(b => '<span><i class="' + b.cls + '"></i>' + b.label + ' — <b>' + b.n + '</b></span>').join('') +
      '</div>' +
      '<p class="hint">Слово попадает «в память», когда ты уверенно вспоминаешь его несколько раз подряд — тогда повторения становятся реже.</p>' +
      '</div></section>' +

      '<section class="card">' +
      '<div class="card-head"><span class="card-title">Грамматика</span><span class="card-preview">' + st.grammarAccuracy + ' % точность</span></div>' +
      '<div class="card-body">' +
      '<div class="gram-list">' +
      data.GRAMMAR.map(topic => {
        const g = store.grammarProgress(topic.id);
        const acc = g && g.total ? U.pct(g.right, g.total) : 0;
        return '<div class="gram-row">' +
          '<span class="gram-name">' + U.esc(topic.title) + '</span>' +
          '<span class="gram-bar"><span style="width:' + acc + '%"></span></span>' +
          '<span class="gram-val">' + (g && g.total ? acc + '%' : '—') + '</span>' +
          '</div>';
      }).join('') +
      '</div>' +
      '<button type="button" class="btn" data-goto="#/grammar">Перейти к грамматике</button>' +
      '</div></section>' +

      '<details class="card">' +
      '<summary>Как считается прогресс</summary>' +
      '<div class="card-body">' +
      '<p><b>Серия</b> — дни подряд, когда ты сделал хотя бы одно слово или вопрос. Сегодняшний день ещё можно «спасти» до полуночи.</p>' +
      '<p><b>Повторения</b> — слова возвращаются по интервалам: 1 день, 3 дня, неделя, две недели, месяц… Если ответил «Не помню», слово начинается заново.</p>' +
      '<p class="hint">Лучшая серия: ' + st.bestStreak + ' ' + U.plural(st.bestStreak, 'день', 'дня', 'дней') + '. Всего ответов: ' + (st.wordRight + st.wordWrong) + ' по словам и ' + st.grammarTotal + ' по грамматике.</p>' +
      '</div></details>';
  }

  views.progress = { render };
})();
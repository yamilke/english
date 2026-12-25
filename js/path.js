/* Экран «Путь»: карта уровней от 0 до C2.
   Внутри уровня — грамматика, слова и что делать дальше. */
(function () {
  'use strict';
  const E = (window.E = window.E || {});
  const U = E.util;
  const store = E.store;
  const data = E.data;
  const views = (E.views = E.views || {});

  const PASS = (data.TOPIC_PASS || 60);

  function readingCount() { return (data.READING || []).length; }
  function writingCount() { return (data.WRITING || []).length; }

  /** Все слова уровня. */
  function levelWords(lv) {
    return data.levelWords ? data.levelWords(lv.id) : [];
  }

  /** Сколько тем уровня закрыто и сколько слов «в памяти». */
  function levelStats(lv) {
    let done = 0;
    (lv.topics || []).forEach(id => {
      const g = store.grammarProgress(id);
      if (g && g.best >= PASS) done += 1;
    });
    const words = levelWords(lv);
    let known = 0;
    words.forEach(w => {
      if (store.statusOf(w.en) === 'known') known += 1;
    });
    return { done, total: lv.topics.length, words: words.length, known };
  }

  function overall() {
    let done = 0;
    let total = 0;
    data.LEVELS.forEach(lv => {
      if (!lv.topics.length) return;
      total += lv.topics.length;
      lv.topics.forEach(id => {
        const g = store.grammarProgress(id);
        if (g && g.best >= PASS) done += 1;
      });
    });
    return { done, total };
  }

  /** Следующий шаг: первая незакрытая тема первого незакрытого уровня. */
  function nextStep() {
    for (const lv of data.LEVELS) {
      if (!lv.topics.length) continue;
      for (const id of lv.topics) {
        const g = store.grammarProgress(id);
        if (!g || g.best < PASS) {
          const t = data.GRAMMAR_TOPIC[id];
          return t ? { lv, topic: t } : null;
        }
      }
    }
    return null;
  }

  function topicStatus(id) {
    const g = store.grammarProgress(id);
    if (!g || !g.total) return { cls: 'is-new', text: 'не начато' };
    if (g.best >= PASS) return { cls: 'is-done', text: 'пройдено' };
    return { cls: 'is-going', text: (g.best || 0) + '%' };
  }

  function topicRow(id) {
    const t = data.GRAMMAR_TOPIC[id];
    if (!t) return '';
    const st = topicStatus(id);
    return '<button type="button" class="level-topic" data-goto="#/quiz/' + U.esc(id) + '">' +
      '<span class="level-topic-name">' + U.esc(t.title) + '</span>' +
      '<span class="level-topic-state ' + st.cls + '">' + st.text + '</span></button>';
  }

  function readyLevel(lv) {
    const st = levelStats(lv);
    const pct = st.total ? Math.round(st.done / st.total * 100) : 0;
    const left = lv.topics.filter(id => {
      const g = store.grammarProgress(id);
      return !g || g.best < PASS;
    });
    const shown = left.slice(0, 3);
    const restCount = left.length - shown.length;

    return '<section class="card level">' +
      '<div class="level-head">' +
      '<div class="level-title-wrap">' +
      '<span class="level-label">' + U.esc(lv.label) + '</span>' +
      '<h2 class="level-title">' + U.esc(lv.title) + '</h2>' +
      '<p class="level-sub">' + U.esc(lv.sub) + '</p>' +
      '</div>' +
      '<div class="level-count"><b>' + st.done + '</b><span>из ' + st.total + '</span></div>' +
      '</div>' +
      '<div class="level-bar" aria-hidden="true"><span style="width:' + pct + '%"></span></div>' +
      '<div class="level-words">' +
      '<span>Слов в памяти: <b>' + st.known + '</b> из ' + st.words + '</span>' +
      '<span>Темы: <b>' + st.done + '</b> из ' + st.total + '</span>' +
      '</div>' +
      '<div class="level-actions">' +
      '<button type="button" class="btn sm" data-goto="#/learn/' + U.esc(lv.id) + '">Учить слова уровня</button>' +
      '</div>' +
      (shown.length
        ? '<div class="level-topics">' + shown.map(topicRow).join('') + '</div>'
        : '<p class="level-done">Все темы уровня пройдены 🎉</p>') +
      (restCount > 0 ? '<button type="button" class="link-btn" data-goto="#/grammar">Ещё ' + restCount + ' ' + U.plural(restCount, 'тема', 'темы', 'тем') + ' →</button>' : '') +
      '</section>';
  }

  function soonLevel(lv) {
    return '<section class="card level is-soon">' +
      '<div class="level-head">' +
      '<div class="level-title-wrap">' +
      '<span class="level-label">' + U.esc(lv.label) + '</span>' +
      '<h2 class="level-title">' + U.esc(lv.title) + '</h2>' +
      '<p class="level-sub">' + U.esc(lv.sub) + '</p>' +
      '</div>' +
      '<div class="level-count"><span class="soon-badge">скоро</span></div>' +
      '</div>' +
      '<div class="soon-chips">' +
      (lv.planned || []).slice(0, 6).map(n => '<span class="soon-chip">' + U.esc(n) + '</span>').join('') +
      '</div>' +
      '<p class="hint">Темы появятся, когда предыдущий уровень будет пройден.</p>' +
      '</section>';
  }

  function render(view) {
    const all = overall();
    const pct = all.total ? Math.round(all.done / all.total * 100) : 0;
    const next = nextStep();
    const st = store.stats();

    view.innerHTML =
      '<div class="view-head"><h1>Путь</h1>' +
      '<p class="sub">От нуля до C2 — шаг за шагом</p></div>' +

      '<section class="hero path-hero">' +
      '<div class="hero-stats">' +
      '<div class="hero-stat"><div class="hero-num">' + all.done + '<small> / ' + all.total + '</small></div>' +
      '<div class="hero-label">тем пройдено</div></div>' +
      '<div class="hero-stat"><div class="hero-num">' + st.known + '<small> / ' + st.totalWords + '</small></div>' +
      '<div class="hero-label">слов в памяти</div></div>' +
      '</div>' +
      '<div class="goal-bar" aria-hidden="true"><span style="width:' + pct + '%"></span></div>' +
      (next
        ? '<p class="hero-hint">Дальше: <b>' + U.esc(next.topic.title) + '</b> · ' + U.esc(next.lv.label) + '</p>' +
          '<button type="button" class="btn primary big" data-goto="#/quiz/' + U.esc(next.topic.id) + '">Продолжить</button>'
        : '<p class="hero-hint">Все темы пройдены. Теперь — повторять слова и держать серию.</p>' +
          '<button type="button" class="btn primary big" data-goto="#/learn">Учить слова</button>') +
      '</section>' +

      '<section class="card practice-card">' +
      '<div class="practice-head">Практика</div>' +
      '<div class="practice-grid">' +
      '<button type="button" class="practice-tile" data-goto="#/mix">' +
      '<span class="practice-ico">🎲</span><span class="practice-name">Микс дня</span>' +
      '<span class="practice-sub">10 заданий</span></button>' +
      '<button type="button" class="practice-tile" data-goto="#/reading">' +
      '<span class="practice-ico">📖</span><span class="practice-name">Чтение</span>' +
      '<span class="practice-sub">' + readingCount() + ' ' + U.plural(readingCount(), 'текст', 'текста', 'текстов') + '</span></button>' +
      '<button type="button" class="practice-tile" data-goto="#/writing">' +
      '<span class="practice-ico">✍️</span><span class="practice-name">Письмо</span>' +
      '<span class="practice-sub">' + writingCount() + ' ' + U.plural(writingCount(), 'задание', 'задания', 'заданий') + '</span></button>' +
      '</div></section>' +

      data.LEVELS.map(lv => (lv.topics && lv.topics.length ? readyLevel(lv) : soonLevel(lv))).join('') +

      '<p class="hint path-foot">Уровень считается пройденным по темам: тема закрыта, когда лучший результат не ниже ' + PASS + '%. Слова повторяются отдельно — по своим интервалам.</p>';
  }

  views.path = { render };
})();

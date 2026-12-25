/* Экран «Учить»: занятие флеш-карточками с интервальным повторением. */
(function () {
  'use strict';
  const E = (window.E = window.E || {});
  const U = E.util;
  const store = E.store;
  const data = E.data;
  const srs = E.srs;
  const views = (E.views = E.views || {});

  /** Текущее занятие (живёт, пока не выйдешь или не закончишь). */
  let session = null;

  function topicTitle(id) {
    const t = data.TOPICS.find(x => x.id === id);
    return t ? t.title : '';
  }

  function sayButton(en) {
    return '<button type="button" class="say-btn" data-action="say" data-word="' + U.esc(en) +
      '" aria-label="Произнести слово"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">' +
      '<path fill="currentColor" d="M4 9v6h4l5 4V5L8 9H4Zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4Zm-2.5-8.8v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6Z"/></svg></button>';
  }

  function speak(en, quiet) {
    if (!store.settings().sound) return;
    const ok = U.speak(en);
    if (!ok && !quiet) E.toast('Озвучка не поддерживается в этом браузере');
  }

  /* ---------- главный экран ---------- */

  function renderHome(view) {
    const st = store.stats();
    const plan = store.planSession();
    const goal = store.settings().goal;

    const todayPct = U.clamp(Math.round(st.todayCards / goal * 100), 0, 100);
    const hasCards = plan.items.length > 0;

    let corrupt = '';
    if (store.loadCorrupt) {
      corrupt = '<section class="card notice">' +
        '<h2>Не удалось прочитать сохранение</h2>' +
        '<p>Прогресс на этом телефоне не загрузился — возможно, данные повредились. Можно загрузить бэкап в настройках или начать заново.</p>' +
        '<div class="row-actions"><button type="button" class="btn" data-goto="#/settings">Настройки</button>' +
        '<button type="button" class="btn danger" data-clear-broken>Начать заново</button></div></section>';
    }

    view.innerHTML =
      '<div class="view-head"><h1>Привет!</h1>' +
      '<p class="sub">Слова и грамматика — понемногу каждый день</p></div>' +
      corrupt +
      '<section class="hero">' +
      '<div class="hero-stats">' +
      '<div class="hero-stat"><div class="hero-num">' + st.streak + '</div>' +
      '<div class="hero-label">' + U.plural(st.streak, 'день подряд', 'дня подряд', 'дней подряд') + '</div></div>' +
      '<div class="hero-stat"><div class="hero-num">' + st.todayCards + '<small> / ' + goal + '</small></div>' +
      '<div class="hero-label">слов сегодня</div></div>' +
      '</div>' +
      '<div class="goal-bar" aria-hidden="true"><span style="width:' + todayPct + '%"></span></div>' +
      (hasCards
        ? '<p class="hero-hint">Повторить: <b>' + plan.dueCount + '</b> · Новые: <b>' + plan.newCount + '</b></p>' +
          '<button type="button" class="btn primary big" data-action="start">Учить слова</button>'
        : '<p class="hero-hint ok">На сегодня всё повторено! Новые слова закончились — самое время для грамматики.</p>' +
          '<button type="button" class="btn big" data-goto="#/grammar">Перейти к грамматике</button>') +
      '</section>' +

      '<section class="card stat-card">' +
      '<div class="mini-stats">' +
      '<div><b>' + st.known + '</b><span>знаю</span></div>' +
      '<div><b>' + st.learning + '</b><span>учу</span></div>' +
      '<div><b>' + st.newCount + '</b><span>новых</span></div>' +
      '<div><b>' + st.due + '</b><span>к повторению</span></div>' +
      '</div>' +
      '<button type="button" class="link-btn" data-goto="#/progress">Мой прогресс →</button>' +
      '</section>' +

      '<details class="card how-card">' +
      '<summary>Как это работает</summary>' +
      '<div class="card-body">' +
      '<p>Тебе показывают английское слово. Вспомни перевод, открой карточку и честно выбери:</p>' +
      '<ul class="how-list">' +
      '<li><b>Не помню</b> — слово вернётся в этом же занятии.</li>' +
      '<li><b>С трудом</b> — повторим завтра.</li>' +
      '<li><b>Знаю</b> — следующее повторение станет позже: через 3 дня, неделю, месяц.</li>' +
      '</ul>' +
      '<p class="hint">Слова подбираются сами: сначала то, что пора повторить, потом новые. Данные хранятся только на телефоне.</p>' +
      '</div></details>';

    view.querySelector('[data-action="start"]') &&
      view.querySelector('[data-action="start"]').addEventListener('click', startSession);
    view.querySelector('[data-clear-broken]') &&
      view.querySelector('[data-clear-broken]').addEventListener('click', () => {
        if (!confirm('Начать заново? Повреждённое сохранение будет удалено.')) return;
        store.clearBroken();
        E.toast('Начали заново');
        E.rerender();
      });
  }

  function startSession() {
    const plan = store.planSession();
    if (!plan.items.length) {
      E.toast('На сегодня всё повторено');
      return;
    }
    session = {
      queue: plan.items.slice(),
      initial: plan.items.length,
      answered: 0,
      right: 0,
      again: 0,
      tries: {},
      revealed: false,
      done: false
    };
    E.rerender();
  }

  /* ---------- занятие ---------- */

  function currentWord() {
    const en = session.queue[0];
    return data.byWord[en] || null;
  }

  function sessionPct() {
    const total = session.answered + session.queue.length;
    if (!total) return 0;
    return Math.round(session.answered / total * 100);
  }

  function cardHtml(w, revealed) {
    const p = store.wordProgress(w.en);
    const status = store.statusOf(w.en);
    const badge = status === 'new' ? 'новое' : status === 'known' ? 'в памяти' : 'учу';
    return '<div class="flash' + (revealed ? ' is-open' : '') + '" data-action="flip" data-card tabindex="0" role="button" aria-label="Карточка слова. Нажми, чтобы увидеть перевод">' +
      '<div class="flash-top"><span class="flash-pos">' + U.esc(w.pos) + ' · ' + U.esc(topicTitle(w.topic)) + '</span>' +
      '<span class="flash-badge ' + status + '">' + badge + '</span></div>' +
      '<div class="flash-word">' + U.esc(w.en) + '</div>' +
      sayButton(w.en) +
      (revealed
        ? '<div class="flash-divider"></div>' +
          '<div class="flash-tr">' + U.esc(w.ru) + '</div>' +
          '<div class="flash-ex">' + U.esc(w.ex) + '<span class="flash-ex-ru">' + U.esc(w.exRu) + '</span></div>' +
          (p ? '<div class="flash-note">Повторений: ' + p.seen + ' · верно: ' + p.right + ' · ошибок: ' + p.wrong + '</div>' : '')
        : '<div class="flash-hint">Нажми, чтобы увидеть перевод</div>') +
      '</div>';
  }

  function rateHtml(w) {
    const today = U.todayISO();
    const p = store.wordProgress(w.en) || srs.fresh(today);
    const hard = srs.hard(p, today);
    const good = srs.good(p, today);
    const hardLabel = srs.whenLabel(hard, today);
    const goodLabel = srs.whenLabel(good, today);
    return '<div class="rate-row" data-rates>' +
      '<button type="button" class="rate again" data-action="rate" data-rating="again">' +
      '<span>Не помню</span><small>ещё раз сегодня</small></button>' +
      '<button type="button" class="rate hard" data-action="rate" data-rating="hard">' +
      '<span>С трудом</span><small>' + (hardLabel === goodLabel ? 'чаще повторять' : hardLabel) + '</small></button>' +
      '<button type="button" class="rate good" data-action="rate" data-rating="good">' +
      '<span>Знаю</span><small>' + goodLabel + '</small></button>' +
      '</div>';
  }

  function paintCard() {
    const slot = document.querySelector('[data-slot]');
    if (!slot) return;
    const w = currentWord();
    if (!w) return;
    slot.innerHTML = cardHtml(w, session.revealed);
    const rates = document.querySelector('[data-rates]');
    if (rates) {
      rates.outerHTML = rateHtml(w);
      if (!session.revealed) {
        const r = document.querySelector('[data-rates]');
        if (r) r.hidden = true;
      }
    }
    const hint = document.querySelector('[data-hint]');
    if (hint) hint.textContent = session.revealed ? 'Оцени, насколько легко вспомнил' : 'Вспомни перевод и нажми на карточку';
    const fill = document.querySelector('[data-progress-fill]');
    if (fill) fill.style.width = sessionPct() + '%';
    const text = document.querySelector('[data-progress-text]');
    if (text) text.textContent = 'Осталось ' + session.queue.length + ' из ' + (session.answered + session.queue.length);
  }

  function revealCard() {
    if (!session || session.done || session.revealed) return;
    session.revealed = true;
    const w = currentWord();
    if (w && store.settings().autoSpeak) speak(w.en, true);
    paintCard();
  }

  function rate(rating) {
    if (!session || session.done) return;
    if (!session.revealed) { revealCard(); return; }
    const en = session.queue.shift();
    if (!en) return;
    store.reviewWord(en, rating);
    session.answered += 1;
    if (rating === 'again') {
      session.again += 1;
      session.tries[en] = (session.tries[en] || 0) + 1;
      if (session.tries[en] < 3) session.queue.push(en);
    } else {
      session.right += 1;
    }
    session.revealed = false;

    if (!session.queue.length) finishSession();
    else paintCard();
  }

  function finishSession() {
    const st = store.stats();
    session.done = true;
    const answered = Math.max(1, session.answered);
    const accuracy = U.pct(session.right, answered);
    const more = store.planSession();
    const tomorrow = U.addDays(U.todayISO(), 1);
    let dueTomorrow = 0;
    data.WORDS.forEach(w => {
      const p = store.wordProgress(w.en);
      if (p && p.seen && p.due === tomorrow) dueTomorrow += 1;
    });
    const view = document.getElementById('view');
    view.innerHTML =
      '<div class="done">' +
      '<div class="done-ico">🎉</div>' +
      '<h1>Занятие готово!</h1>' +
      '<p class="sub">' + session.initial + ' ' + U.plural(session.initial, 'карточка', 'карточки', 'карточек') + ' за подход</p>' +
      '<div class="stat-grid">' +
      '<div class="stat"><div class="stat-val">' + answered + '</div><div class="stat-label">ответов</div></div>' +
      '<div class="stat"><div class="stat-val">' + accuracy + '<small>%</small></div><div class="stat-label">точность</div></div>' +
      '<div class="stat"><div class="stat-val">' + st.streak + '</div><div class="stat-label">' + U.plural(st.streak, 'день подряд', 'дня подряд', 'дней подряд') + '</div></div>' +
      '<div class="stat"><div class="stat-val">' + dueTomorrow + '</div><div class="stat-label">повторить завтра</div></div>' +
      '</div>' +
      '<div class="btn-col">' +
      (more.items.length
        ? '<button type="button" class="btn primary big" data-action="more">Ещё ' + more.items.length + ' ' + U.plural(more.items.length, 'слово', 'слова', 'слов') + '</button>'
        : '') +
      '<button type="button" class="btn" data-goto="#/grammar">Потренировать грамматику</button>' +
      '<button type="button" class="btn" data-action="exit">На главную</button>' +
      '</div>' +
      '<p class="hint">Следующие повторения подберутся сами — просто заходи завтра.</p>' +
      '</div>';

    view.querySelector('[data-action="more"]') &&
      view.querySelector('[data-action="more"]').addEventListener('click', () => {
        session = null;
        startSession();
      });
    view.querySelector('[data-action="exit"]') &&
      view.querySelector('[data-action="exit"]').addEventListener('click', () => {
        session = null;
        E.navigate('#/learn');
      });
  }

  function renderSession(view, signal) {
    const w = currentWord();
    if (!w) { session = null; renderHome(view); return; }

    view.innerHTML =
      '<div class="study">' +
      '<div class="study-top">' +
      '<button type="button" class="ghost-btn" data-action="exit">← Выйти</button>' +
      '<span class="study-progress-text" data-progress-text></span>' +
      '</div>' +
      '<div class="study-bar" aria-hidden="true"><span data-progress-fill></span></div>' +
      '<div class="study-slot" data-slot></div>' +
      '<div data-rates hidden></div>' +
      '<p class="study-hint" data-hint>Вспомни перевод и нажми на карточку</p>' +
      '</div>';

    paintCard();

    view.addEventListener('click', ev => {
      if (!session || session.done) return;
      const say = ev.target.closest('[data-action="say"]');
      if (say) {
        ev.stopPropagation();
        speak(say.getAttribute('data-word'));
        return;
      }
      const rateBtn = ev.target.closest('[data-action="rate"]');
      if (rateBtn) {
        rate(rateBtn.getAttribute('data-rating'));
        return;
      }
      if (ev.target.closest('[data-action="flip"]')) {
        revealCard();
        return;
      }
      if (ev.target.closest('[data-action="exit"]')) {
        session = null;
        E.navigate('#/learn');
      }
    }, { signal });

    document.addEventListener('keydown', ev => {
      if (!session || session.done) return;
      const tag = (ev.target && ev.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'BUTTON') return;
      if (ev.key === ' ' || ev.key === 'Enter') {
        ev.preventDefault();
        revealCard();
      } else if (session.revealed && (ev.key === '1' || ev.key === '2' || ev.key === '3')) {
        ev.preventDefault();
        rate(ev.key === '1' ? 'again' : ev.key === '2' ? 'hard' : 'good');
      }
    }, { signal });
  }

  /* ---------- точка входа ---------- */

  views.learn = {
    render(view, signal) {
      if (session && !session.done) renderSession(view, signal);
      else renderHome(view);
    }
  };
})();
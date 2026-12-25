/* Маршрутизация, тема, уведомления, запуск. */
(function () {
  'use strict';
  const E = (window.E = window.E || {});
  const U = E.util;

  const view = document.getElementById('view');
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  E.toast = function (text) {
    if (!toastEl) return;
    toastEl.textContent = text;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  };

  E.applyTheme = function () {
    const t = (E.store.settings() && E.store.settings().theme) || 'auto';
    if (t === 'auto') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', t);
  };

  const TITLES = {
    path: 'Путь', learn: 'Учить', words: 'Слова', grammar: 'Грамматика',
    quiz: 'Упражнение', mix: 'Микс дня', reading: 'Чтение', writing: 'Письмо',
    progress: 'Прогресс', settings: 'Настройки'
  };

  // какой вкладке принадлежит экран
  const TAB_OF = {
    path: 'path', learn: 'learn', words: 'words', grammar: 'grammar', quiz: 'grammar',
    mix: 'path', reading: 'path', writing: 'path',
    progress: 'progress'
  };

  function parseRoute() {
    const hash = location.hash.replace(/^#\/?/, '');
    const parts = hash.split('/').filter(Boolean);
    if (!parts.length) return { name: 'path', params: [] };
    return { name: parts[0], params: parts.slice(1) };
  }

  function setActiveTab(name) {
    const tabName = TAB_OF[name] || '';
    document.querySelectorAll('.tab').forEach(tab => {
      const active = tab.getAttribute('data-route') === tabName;
      tab.classList.toggle('is-active', active);
      if (active) tab.setAttribute('aria-current', 'page');
      else tab.removeAttribute('aria-current');
    });
  }

  let renderAC = null;

  function render() {
    if (renderAC) renderAC.abort();
    renderAC = new AbortController();
    const signal = renderAC.signal;

    const r = parseRoute();
    const name = r.name;

    if (name === 'quiz' && !E.data.GRAMMAR_TOPIC[r.params[0] || '']) {
      location.replace('#/grammar');
      return;
    }

    const map = {
      path: () => E.views.path.render(view, signal),
      learn: () => E.views.learn.render(view, r.params[0], signal),
      words: () => E.views.words.render(view, signal),
      grammar: () => E.views.grammar.render(view, signal),
      quiz: () => E.views.grammar.renderQuiz(view, r.params[0], signal),
      mix: () => E.views.mix.render(view, signal),
      reading: () => E.views.reading.render(view, r.params[0], signal),
      writing: () => E.views.writing.render(view, r.params[0], signal),
      progress: () => E.views.progress.render(view, signal),
      settings: () => E.views.settings.render(view, signal)
    };

    if (!map[name]) {
      location.replace('#/path');
      return;
    }

    setActiveTab(name);
    try {
      map[name]();
    } catch (err) {
      console.error('Ошибка экрана «' + name + '»', err);
      view.innerHTML = '<div class="empty"><div class="empty-ico">⚠️</div>' +
        '<h2>Что-то пошло не так</h2>' +
        '<p>Экран не смог открыться. Прогресс на телефоне не потерян — попробуй открыть «Учить» ещё раз.</p>' +
        '<button type="button" class="btn primary" data-goto="#/path">На «Путь»</button> ' +
        '<button type="button" class="btn" data-goto="#/settings">Настройки</button></div>';
    }
    window.scrollTo(0, 0);
    document.title = (TITLES[name] || '') + ' · Английский';
  }

  E.rerender = render;

  E.navigate = function (hash) {
    if (location.hash === hash) render();
    else location.hash = hash;
  };

  /* ---------- глобальные события ---------- */

  document.addEventListener('click', ev => {
    const goto = ev.target.closest('[data-goto]');
    if (goto) {
      const h = goto.getAttribute('data-goto');
      if (h) E.navigate(h);
      return;
    }
    if (ev.target.closest('#btnSettings')) E.navigate('#/settings');
  });

  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const r = tab.getAttribute('data-route');
      E.navigate('#/' + r);
    });
  });

  window.addEventListener('hashchange', render);

  /* ---------- запуск ---------- */

  E.store.load();
  E.applyTheme();

  if (!location.hash) {
    history.replaceState(null, '', '#/path');
  }
  render();

  if (E.store.loadCorrupt) {
    E.toast('Не удалось прочитать сохранение — открой «Учить»');
  }

  // офлайн-режим
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    });
  }
})();
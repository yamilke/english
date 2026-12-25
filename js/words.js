/* Экран «Слова»: весь словарь, поиск, статусы и озвучка. */
(function () {
  'use strict';
  const E = (window.E = window.E || {});
  const U = E.util;
  const store = E.store;
  const data = E.data;
  const views = (E.views = E.views || {});

  let query = '';
  let filter = 'all';
  let levelFilter = '';
  const openSet = {};

  const FILTERS = [
    { id: 'all', label: 'Все' },
    { id: 'new', label: 'Новые' },
    { id: 'learning', label: 'Учу' },
    { id: 'known', label: 'Знаю' }
  ];

  const STATUS_LABEL = { new: 'новое', learning: 'учу', known: 'знаю' };

  /** Слова с учётом выбранного уровня. */
  function pool() {
    if (!levelFilter) return data.WORDS;
    const lv = data.levelById ? data.levelById(levelFilter) : null;
    if (!lv) return data.WORDS;
    const ids = {};
    (lv.words || []).forEach(id => { ids[id] = 1; });
    return data.WORDS.filter(w => ids[w.topic]);
  }

  function matches(w) {
    const status = store.statusOf(w.en);
    if (filter !== 'all' && status !== filter) return false;
    if (!query) return true;
    const q = U.norm(query);
    return U.norm(w.en).includes(q) || U.norm(w.ru).includes(q) || U.norm(w.ex).includes(q);
  }

  function rowHtml(w) {
    const status = store.statusOf(w.en);
    const p = store.wordProgress(w.en);
    const open = !!openSet[w.en];
    return '<div class="wrow ' + (open ? 'is-open' : '') + '" data-en="' + U.esc(w.en) + '">' +
      '<button type="button" class="wrow-main" data-toggle aria-expanded="' + (open ? 'true' : 'false') + '">' +
      '<span class="wrow-en">' + U.esc(w.en) + '</span>' +
      '<span class="wrow-ru">' + U.esc(w.ru) + '</span>' +
      '<span class="wdot ' + status + '" title="' + STATUS_LABEL[status] + '"></span>' +
      '</button>' +
      '<div class="wrow-body"' + (open ? '' : ' hidden') + '>' +
      '<p class="wrow-ex">' + U.esc(w.ex) + '<span>' + U.esc(w.exRu) + '</span></p>' +
      '<div class="wrow-meta">' +
      (p ? 'Повторений: ' + p.seen + ' · верно: ' + p.right + ' · ошибок: ' + p.wrong + ' · ' + (p.box ? 'интервал ' + E.srs.DAYS[p.box] + ' дн.' : 'на сегодня') : 'Ещё не встречалось в занятиях') +
      '</div>' +
      '<div class="wrow-actions">' +
      '<button type="button" class="btn sm" data-say="' + U.esc(w.en) + '">Прослушать</button>' +
      (p ? '<button type="button" class="btn sm danger" data-forget="' + U.esc(w.en) + '">Забыть слово</button>' : '') +
      '</div></div></div>';
  }

  function paintList(view) {
    const list = view.querySelector('[data-list]');
    if (!list) return;
    const words = pool().filter(matches);
    list.innerHTML = words.length
      ? words.map(rowHtml).join('')
      : '<div class="empty small"><div class="empty-ico">🔍</div><p>Ничего не нашлось. Попробуй другое слово.</p></div>';
    const count = view.querySelector('[data-count]');
    if (count) count.textContent = words.length + ' ' + U.plural(words.length, 'слово', 'слова', 'слов');
  }

  function paintFilters(view) {
    const st = store.stats();
    const all = pool();
    const counts = { all: all.length };
    ['new', 'learning', 'known'].forEach(id => {
      counts[id] = all.filter(w => store.statusOf(w.en) === id).length;
    });
    view.querySelectorAll('[data-filter]').forEach(btn => {
      const id = btn.getAttribute('data-filter');
      btn.classList.toggle('is-on', id === filter);
      btn.setAttribute('aria-pressed', id === filter ? 'true' : 'false');
      const n = btn.querySelector('b');
      if (n) n.textContent = counts[id];
    });
    view.querySelectorAll('[data-level]').forEach(btn => {
      const id = btn.getAttribute('data-level');
      btn.classList.toggle('is-on', id === levelFilter);
      btn.setAttribute('aria-pressed', id === levelFilter ? 'true' : 'false');
    });
  }

  function render(view, signal) {
    const st = store.stats();
    view.innerHTML =
      '<div class="view-head"><h1>Слова</h1>' +
      '<p class="sub">' + data.WORDS.length + ' ' + U.plural(data.WORDS.length, 'слово', 'слова', 'слов') + ' от A1 до C2 · знаю ' + st.known + '</p></div>' +
      '<div class="search-wrap"><input type="search" class="inp" data-search placeholder="Найти слово или перевод…" value="' + U.esc(query) + '" autocomplete="off"></div>' +
      '<div class="level-chips" role="group" aria-label="Фильтр по уровню">' +
      '<button type="button" class="level-chip' + (levelFilter ? '' : ' is-on') + '" data-level="" aria-pressed="' + (levelFilter ? 'false' : 'true') + '">Все уровни</button>' +
      (data.LEVELS || []).map(lv =>
        '<button type="button" class="level-chip' + (levelFilter === lv.id ? ' is-on' : '') +
        '" data-level="' + U.esc(lv.id) + '" aria-pressed="' + (levelFilter === lv.id) + '">' + U.esc(lv.label) + '</button>'
      ).join('') +
      '</div>' +
      '<div class="seg" role="group" aria-label="Фильтр слов">' +
      FILTERS.map(f => '<button type="button" class="seg-btn' + (f.id === filter ? ' is-on' : '') + '" data-filter="' + f.id + '" aria-pressed="' + (f.id === filter) + '">' +
        f.label + ' <b></b></button>').join('') +
      '</div>' +
      '<div class="list-head"><span data-count></span><span class="hint-inline">нажми на слово — пример и озвучка</span></div>' +
      '<div class="words-list" data-list></div>' +
      '<p class="hint">Статус: зелёная точка — слово в памяти, жёлтая — ещё учу, серая — новое.</p>';

    paintFilters(view);
    paintList(view);

    view.addEventListener('click', ev => {
      const say = ev.target.closest('[data-say]');
      if (say) {
        if (!store.settings().sound) { E.toast('Озвучка выключена в настройках'); return; }
        if (!U.speak(say.getAttribute('data-say'))) E.toast('Озвучка не поддерживается');
        return;
      }
      const forget = ev.target.closest('[data-forget]');
      if (forget) {
        const en = forget.getAttribute('data-forget');
        if (confirm('Забыть слово «' + en + '»? Прогресс по нему сбросится, и оно снова появится в занятиях.')) {
          store.resetWord(en);
          E.toast('Слово снова в изучении');
          paintFilters(view);
          paintList(view);
        }
        return;
      }
      const toggle = ev.target.closest('[data-toggle]');
      if (toggle) {
        const row = toggle.closest('.wrow');
        const en = row.getAttribute('data-en');
        openSet[en] = !openSet[en];
        row.classList.toggle('is-open', openSet[en]);
        toggle.setAttribute('aria-expanded', openSet[en] ? 'true' : 'false');
        const body = row.querySelector('.wrow-body');
        if (body) body.hidden = !openSet[en];
        return;
      }
      const f = ev.target.closest('[data-filter]');
      if (f) {
        filter = f.getAttribute('data-filter');
        paintFilters(view);
        paintList(view);
        return;
      }
      const lv = ev.target.closest('[data-level]');
      if (lv) {
        levelFilter = lv.getAttribute('data-level') || '';
        paintFilters(view);
        paintList(view);
      }
    }, { signal });

    const input = view.querySelector('[data-search]');
    let timer = null;
    input.addEventListener('input', () => {
      query = input.value;
      clearTimeout(timer);
      timer = setTimeout(() => paintList(view), 120);
    }, { signal });
    signal.addEventListener('abort', () => clearTimeout(timer));
  }

  views.words = { render };
})();
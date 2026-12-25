/* «Письмо»: задания, подсказки, свой текст с автосохранением и образец. */
(function () {
  'use strict';
  const E = (window.E = window.E || {});
  const U = E.util;
  const store = E.store;
  const data = E.data;
  const views = (E.views = E.views || {});

  let saveTimer = null;
  let currentId = null;

  function tasks() { return data.WRITING || []; }

  function taskById(id) {
    return tasks().find(t => t.id === id) || null;
  }

  function levelLabel(id) {
    const lv = (data.LEVELS || []).find(l => l.id === id);
    return lv ? lv.label : id;
  }

  function wordCount(text) {
    return String(text || '').trim().split(/\s+/).filter(Boolean).length;
  }

  function flush(id) {
    if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
    if (!id) return;
    const ta = document.querySelector('[data-writing-input]');
    if (ta) store.saveWriting(id, ta.value);
  }

  /* ---------- список ---------- */

  function renderList(view) {
    currentId = null;
    const all = tasks();
    if (!all.length) {
      view.innerHTML = '<div class="empty"><div class="empty-ico">✍️</div><h2>Задания скоро появятся</h2>' +
        '<p>Пока можно учить слова и грамматику.</p>' +
        '<button type="button" class="btn primary" data-goto="#/learn">К словам</button></div>';
      return;
    }

    let written = 0;
    all.forEach(t => { if (store.writingDraft(t.id).trim()) written += 1; });

    const groups = [];
    all.forEach(t => {
      let g = groups.find(x => x.id === t.level);
      if (!g) { g = { id: t.level, items: [] }; groups.push(g); }
      g.items.push(t);
    });

    view.innerHTML =
      '<div class="view-head"><h1>Письмо</h1>' +
      '<p class="sub">Напиши свой текст — приложение сохранит черновик</p></div>' +
      '<section class="card stat-card"><div class="mini-stats">' +
      '<div><b>' + written + '</b><span>написано</span></div>' +
      '<div><b>' + all.length + '</b><span>всего</span></div>' +
      '</div></section>' +
      groups.map(g =>
        '<h2 class="group-title">' + U.esc(levelLabel(g.id)) + '</h2>' +
        '<div class="read-list">' + g.items.map(t => {
          const draft = store.writingDraft(t.id);
          const n = wordCount(draft);
          return '<button type="button" class="read-row" data-goto="#/writing/' + U.esc(t.id) + '">' +
            '<span class="read-main">' +
            '<span class="read-title">' + U.esc(t.title) + '</span>' +
            '<span class="read-sub">от ' + t.minWords + ' слов' + (n ? ' · ты написал ' + n : '') + '</span>' +
            '</span>' +
            '<span class="read-right">' +
            (n >= t.minWords ? '<b class="is-done-text">готово</b>'
              : n ? '<small>' + n + '</small>' : '<small class="is-empty">пусто</small>') +
            '</span></button>';
        }).join('') + '</div>'
      ).join('') +
      '<div class="btn-col row-gap">' +
      '<button type="button" class="btn" data-goto="#/reading">Перейти к чтению →</button>' +
      '</div>' +
      '<p class="hint">Пиши простыми фразами. Ошибки — это нормально: главное, чтобы тебя поняли.</p>';
  }

  /* ---------- задание ---------- */

  function paintTask(view, t) {
    const draft = store.writingDraft(t.id);
    const n = wordCount(draft);

    view.innerHTML =
      '<div class="write">' +
      '<div class="study-top">' +
      '<button type="button" class="ghost-btn" data-action="back">← К списку</button>' +
      '<span class="study-progress-text">' + U.esc(levelLabel(t.level)) + '</span>' +
      '</div>' +
      '<div class="view-head write-head"><h1>' + U.esc(t.title) + '</h1></div>' +
      '<section class="card write-task">' +
      '<p class="write-prompt">' + U.esc(t.task) + '</p>' +
      '<div class="write-hints">' + t.hints.map(h =>
        '<button type="button" class="write-hint" data-hint="' + U.esc(h) + '">' + U.esc(h) + '</button>'
      ).join('') + '</div>' +
      '<p class="write-hint-note">Нажми на подсказку — она вставится в текст.</p>' +
      '</section>' +
      '<textarea class="inp write-area" data-writing-input spellcheck="false" rows="8" ' +
      'placeholder="Начни писать здесь…" aria-label="Твой текст">' + U.esc(draft) + '</textarea>' +
      '<div class="write-meta">' +
      '<span data-word-count>' + n + ' ' + U.plural(n, 'слово', 'слова', 'слов') + '</span>' +
      '<span class="write-status" data-save-status>' + (draft.trim() ? 'сохранено' : '') + '</span>' +
      '<span>нужно от ' + t.minWords + '</span>' +
      '</div>' +
      '<details class="card write-sample"><summary>Показать образец</summary>' +
      '<div class="sample-text">' + U.esc(t.sample) + '</div>' +
      '<p class="hint">Образец — не единственный правильный ответ. Сравни со своим, но не копируй.</p>' +
      '</details>' +
      '<div class="btn-col">' +
      '<button type="button" class="btn" data-action="clear">Очистить текст</button>' +
      '</div>' +
      '</div>';
  }

  function scheduleSave(id) {
    const status = document.querySelector('[data-save-status]');
    if (status) status.textContent = 'сохранение…';
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      saveTimer = null;
      const ta = document.querySelector('[data-writing-input]');
      if (!ta) return;
      store.saveWriting(id, ta.value);
      const st = document.querySelector('[data-save-status]');
      if (st) st.textContent = ta.value.trim() ? 'сохранено' : '';
    }, 400);
  }

  function insertHint(hint) {
    const ta = document.querySelector('[data-writing-input]');
    if (!ta) return;
    const start = ta.selectionStart == null ? ta.value.length : ta.selectionStart;
    const before = ta.value.slice(0, start);
    const after = ta.value.slice(start);
    const glue = before && !/\s$/.test(before) ? ' ' : '';
    ta.value = before + glue + hint + (after && !/^\s/.test(after) ? ' ' : '') + after;
    const pos = (before + glue + hint).length;
    ta.focus();
    try { ta.setSelectionRange(pos, pos); } catch (e) { /* ignore */ }
    ta.dispatchEvent(new Event('input', { bubbles: true }));
  }

  function renderTask(view, id, signal) {
    const t = taskById(id);
    if (!t) { E.navigate('#/writing'); return; }
    currentId = id;
    paintTask(view, t);

    view.addEventListener('click', ev => {
      const hint = ev.target.closest('[data-hint]');
      if (hint) { insertHint(hint.getAttribute('data-hint')); return; }
      const action = ev.target.closest('[data-action]');
      if (!action) return;
      const a = action.getAttribute('data-action');
      if (a === 'back') { flush(id); E.navigate('#/writing'); }
      else if (a === 'clear') {
        if (!confirm('Очистить текст? Черновик будет удалён.')) return;
        store.saveWriting(id, '');
        paintTask(view, t);
        store.saveWriting(id, '');
      }
    }, { signal });

    view.addEventListener('input', ev => {
      const ta = ev.target.closest('[data-writing-input]');
      if (!ta) return;
      const n = wordCount(ta.value);
      const counter = document.querySelector('[data-word-count]');
      if (counter) counter.textContent = n + ' ' + U.plural(n, 'слово', 'слова', 'слов');
      scheduleSave(id);
    }, { signal });

    view.addEventListener('blur', ev => {
      if (ev.target.closest('[data-writing-input]')) flush(id);
    }, { signal, capture: true });

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') flush(id);
    }, { signal });
    window.addEventListener('pagehide', () => flush(id), { signal });
  }

  views.writing = {
    render(view, id, signal) {
      if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
      if (id) renderTask(view, id, signal);
      else renderList(view);
    }
  };
})();

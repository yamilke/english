/* Экран «Настройки»: цель, озвучка, тема, бэкап и сброс. */
(function () {
  'use strict';
  const E = (window.E = window.E || {});
  const U = E.util;
  const store = E.store;
  const data = E.data;
  const views = (E.views = E.views || {});

  const VERSION = '2.0';

  function goalSeg(current) {
    return [5, 10, 15, 20, 30].map(g =>
      '<button type="button" class="seg-btn' + (g === current ? ' is-on' : '') + '" data-goal="' + g + '" aria-pressed="' + (g === current) + '">' + g + '</button>'
    ).join('');
  }

  function themeSeg(current) {
    return [['auto', 'Как в системе'], ['light', 'Светлая'], ['dark', 'Тёмная']].map(([id, label]) =>
      '<button type="button" class="seg-btn' + (id === current ? ' is-on' : '') + '" data-theme-set="' + id + '" aria-pressed="' + (id === current) + '">' + label + '</button>'
    ).join('');
  }

  function switchRow(id, title, sub, checked) {
    return '<label class="switch-row">' +
      '<span class="switch-text"><span>' + title + '</span><small>' + sub + '</small></span>' +
      '<input type="checkbox" data-setting="' + id + '"' + (checked ? ' checked' : '') + '>' +
      '<i class="switch" aria-hidden="true"></i>' +
      '</label>';
  }

  function render(view, signal) {
    const st = store.settings();
    const stats = store.stats();

    view.innerHTML =
      '<div class="view-head"><h1>Настройки</h1>' +
      '<p class="sub">Всё хранится только на этом телефоне</p></div>' +

      (!store.lastSaveOk()
        ? '<section class="card notice"><h2>Не удалось сохранить</h2><p>Похоже, на телефоне закончилось место для данных сайта. Сделай бэкап и освободи память.</p></section>'
        : '') +

      '<details class="card" open>' +
      '<summary>Занятие</summary>' +
      '<div class="card-body">' +
      '<div class="set-row col"><div class="set-label">Слов в занятии<small>Сколько карточек за подход</small></div>' +
      '<div class="seg seg-compact">' + goalSeg(st.goal) + '</div></div>' +
      switchRow('typing', 'Спрашивать перевод', 'Печатать слово, а не просто узнавать его', st.typing) +
      switchRow('sound', 'Озвучка', 'Кнопка 🔊 на карточках и в словаре', st.sound) +
      switchRow('autoSpeak', 'Проговаривать при открытии', 'Слово звучит, когда переворачиваешь карточку', st.autoSpeak) +
      '<p class="hint">Если слово читается по-русски, добавь английский голос: Настройки iPhone → Универсальный доступ → Речь → Голоса.</p>' +
      '</div></details>' +

      '<details class="card" open>' +
      '<summary>Вид</summary>' +
      '<div class="card-body">' +
      '<div class="set-row col"><div class="set-label">Тема<small>Оформление приложения</small></div>' +
      '<div class="seg seg-compact">' + themeSeg(st.theme) + '</div></div>' +
      '</div></details>' +

      '<details class="card" open>' +
      '<summary>Данные и бэкап</summary>' +
      '<div class="card-body">' +
      '<p class="hint">Прогресс живёт в памяти Safari. Если очистить данные сайтов или сменить телефон, он пропадёт. Бэкап — единственная страховка.</p>' +
      '<div class="btn-col">' +
      '<button type="button" class="btn" data-action="export">Скачать бэкап (.json)</button>' +
      '<button type="button" class="btn" data-action="import">Загрузить бэкап</button>' +
      '<button type="button" class="btn danger" data-action="reset">Сбросить весь прогресс</button>' +
      '</div>' +
      '<input type="file" data-file accept=".json,application/json" hidden>' +
      '</div></details>' +

      '<details class="card">' +
      '<summary>Установка на iPhone</summary>' +
      '<div class="card-body">' +
      '<ol class="steps">' +
      '<li>Открой сайт в <b>Safari</b> (не в Telegram или другом приложении).</li>' +
      '<li>Нажми кнопку «Поделиться» <span class="inline-ico">□↑</span> внизу экрана.</li>' +
      '<li>Выбери «На экран „Домой“» и нажми «Добавить».</li>' +
      '</ol>' +
      '<p class="hint">После этого приложение открывается с иконки, работает без интернета и сохраняет прогресс как обычное приложение.</p>' +
      '</div></details>' +

      '<details class="card">' +
      '<summary>О приложении</summary>' +
      '<div class="card-body">' +
      '<p>«Английский» — тренажёр слов и грамматики от нуля до C2. ' + data.WORDS.length + ' слов с примерами, ' + data.GRAMMAR.length + ' грамматических тем.</p>' +
      '<p class="hint">Работает офлайн, без рекламы, регистрации и отправки данных в сеть. Версия ' + VERSION + '. Занятий по словам: ' + stats.seen + ' из ' + stats.totalWords + ' слов начато.</p>' +
      '</div></details>';

    /* цель */
    view.querySelectorAll('[data-goal]').forEach(btn => {
      btn.addEventListener('click', () => {
        store.updateSettings({ goal: Number(btn.getAttribute('data-goal')) });
        view.querySelectorAll('[data-goal]').forEach(b => {
          const on = b === btn;
          b.classList.toggle('is-on', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        E.toast('В занятии будет ' + store.settings().goal + ' слов');
      }, { signal });
    });

    /* переключатели */
    view.querySelectorAll('[data-setting]').forEach(input => {
      input.addEventListener('change', () => {
        const key = input.getAttribute('data-setting');
        const patch = {};
        patch[key] = input.checked;
        store.updateSettings(patch);
        if (key === 'sound' && input.checked) {
          if (!U.speak('Hello')) E.toast('Озвучка не поддерживается');
        }
      }, { signal });
    });

    /* тема */
    view.querySelectorAll('[data-theme-set]').forEach(btn => {
      btn.addEventListener('click', () => {
        store.updateSettings({ theme: btn.getAttribute('data-theme-set') });
        E.applyTheme();
        view.querySelectorAll('[data-theme-set]').forEach(b => {
          const on = b === btn;
          b.classList.toggle('is-on', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
      }, { signal });
    });

    /* бэкап */
    view.querySelector('[data-action="export"]').addEventListener('click', () => {
      const text = store.backupText();
      const blob = new Blob([text], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'english-progress-' + U.todayISO() + '.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      E.toast('Бэкап скачан');
    }, { signal });

    const file = view.querySelector('[data-file]');
    view.querySelector('[data-action="import"]').addEventListener('click', () => file.click(), { signal });
    file.addEventListener('change', () => {
      const f = file.files && file.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const obj = JSON.parse(String(reader.result));
          if (!confirm('Заменить текущий прогресс данными из бэкапа?')) return;
          store.importJSON(obj);
          E.applyTheme();
          E.toast('Бэкап загружен');
          E.rerender();
        } catch (err) {
          alert('Не удалось загрузить бэкап: ' + (err && err.message ? err.message : 'повреждённый файл'));
        }
      };
      reader.onerror = () => alert('Не удалось прочитать файл');
      reader.readAsText(f);
      file.value = '';
    }, { signal });

    /* сброс */
    view.querySelector('[data-action="reset"]').addEventListener('click', () => {
      if (!confirm('Сбросить весь прогресс по словам и грамматике? Это нельзя отменить.')) return;
      store.reset();
      E.toast('Прогресс сброшен');
      E.rerender();
    }, { signal });
  }

  views.settings = { render };
})();
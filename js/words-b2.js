/* Слова B2: медиа, экология, наука и техника. */
(function () {
  'use strict';
  const E = (window.E = window.E || {});
  const data = (E.data = E.data || {});

  const TOPICS = [
    { id: 'media', title: 'Медиа и новости', words: [
      ['media', 'медиа, СМИ', 'сущ.', 'The media reported the story first.', 'СМИ сообщили об этой истории первыми.'],
      ['bias', 'предвзятость', 'сущ.', 'The article shows a clear bias.', 'В статье видна явная предвзятость.'],
      ['headline', 'заголовок', 'сущ.', 'The headline was very misleading.', 'Заголовок был очень обманчивым.'],
      ['broadcast', 'транслировать', 'глаг.', 'They broadcast the match live.', 'Они транслировали матч в прямом эфире.'],
      ['journalist', 'журналист', 'сущ.', 'The journalist asked difficult questions.', 'Журналист задавал трудные вопросы.'],
      ['source', 'источник', 'сущ.', 'Check the source of this information.', 'Проверь источник этой информации.'],
      ['coverage', 'освещение (в СМИ)', 'сущ.', 'The event got wide coverage.', 'Это событие широко осветили.'],
      ['advertise', 'рекламировать', 'глаг.', 'They advertise online every day.', 'Они рекламируют себя в интернете каждый день.'],
      ['subscribe', 'подписываться', 'глаг.', 'I subscribe to two magazines.', 'Я выписываю два журнала.'],
      ['publish', 'публиковать', 'глаг.', 'They publish a new issue monthly.', 'Они выпускают новый номер каждый месяц.'],
      ['rumour', 'слух', 'сущ.', 'The rumour spread across the internet.', 'Слух разлетелся по интернету.'],
      ['censor', 'цензурировать', 'глаг.', 'Some countries censor the news.', 'Некоторые страны цензурируют новости.'],
      ['scandal', 'скандал', 'сущ.', 'The scandal destroyed his career.', 'Скандал разрушил его карьеру.'],
      ['credible', 'достоверный', 'прил.', 'We need a credible witness.', 'Нам нужен достоверный свидетель.'],
      ['audience', 'аудитория, зрители', 'сущ.', 'The audience loved the show.', 'Зрителям очень понравилось шоу.'],
      ['tabloid', 'бульварная газета', 'сущ.', 'That tabloid loves fake stories.', 'Эта бульварная газета обожает выдуманные истории.']
    ]},
    { id: 'environment', title: 'Экология', words: [
      ['environment', 'окружающая среда', 'сущ.', 'We must protect the environment.', 'Мы должны беречь окружающую среду.'],
      ['sustainable', 'устойчивый, экологичный', 'прил.', 'They want a sustainable food system.', 'Они хотят устойчивую продовольственную систему.'],
      ['pollution', 'загрязнение', 'сущ.', 'Air pollution is a big problem.', 'Загрязнение воздуха — большая проблема.'],
      ['climate', 'климат', 'сущ.', 'The climate is changing fast.', 'Климат быстро меняется.'],
      ['recycle', 'перерабатывать', 'глаг.', 'We recycle glass and paper.', 'Мы перерабатываем стекло и бумагу.'],
      ['waste', 'отходы', 'сущ.', 'The factory produces too much waste.', 'Завод производит слишком много отходов.'],
      ['renewable', 'возобновляемый', 'прил.', 'Solar power is a renewable source.', 'Солнечная энергия — возобновляемый источник.'],
      ['carbon', 'углерод', 'сущ.', 'We need to reduce our carbon output.', 'Нам нужно сократить выбросы углерода.'],
      ['energy', 'энергия', 'сущ.', 'Solar energy is getting cheaper.', 'Солнечная энергия становится дешевле.'],
      ['drought', 'засуха', 'сущ.', 'The drought lasted all summer.', 'Засуха продолжалась всё лето.'],
      ['species', 'биологический вид', 'сущ.', 'Many species are disappearing.', 'Многие виды исчезают.'],
      ['protect', 'защищать', 'глаг.', 'We must protect wild animals.', 'Мы должны защищать диких животных.'],
      ['plastic', 'пластик', 'сущ.', 'Plastic stays in the ocean for years.', 'Пластик остаётся в океане на годы.'],
      ['flood', 'наводнение', 'сущ.', 'The flood destroyed many homes.', 'Наводнение разрушило много домов.'],
      ['deforestation', 'вырубка лесов', 'сущ.', 'Deforestation changes the local weather.', 'Вырубка лесов меняет местный климат.'],
      ['ecosystem', 'экосистема', 'сущ.', 'The whole ecosystem depends on water.', 'Вся экосистема зависит от воды.']
    ]},
    { id: 'science', title: 'Наука и техника', words: [
      ['research', 'исследование', 'сущ.', 'Her research takes three years.', 'Её исследование занимает три года.'],
      ['experiment', 'эксперимент', 'сущ.', 'The experiment failed again.', 'Эксперимент снова не удался.'],
      ['discover', 'открывать, обнаруживать', 'глаг.', 'Scientists discover new stars every year.', 'Учёные каждый год открывают новые звёзды.'],
      ['invent', 'изобретать', 'глаг.', 'He wants to invent a cheap battery.', 'Он хочет изобрести дешёвую батарею.'],
      ['theory', 'теория', 'сущ.', 'This theory explains the data.', 'Эта теория объясняет данные.'],
      ['evidence', 'доказательство', 'сущ.', 'There is no evidence for that.', 'Для этого нет доказательств.'],
      ['laboratory', 'лаборатория', 'сущ.', 'The laboratory is on the third floor.', 'Лаборатория на третьем этаже.'],
      ['data', 'данные', 'сущ.', 'The data look surprisingly clear.', 'Данные выглядят на удивление ясно.'],
      ['digital', 'цифровой', 'прил.', 'We live in a digital age.', 'Мы живём в цифровую эпоху.'],
      ['device', 'устройство', 'сущ.', 'This device measures the temperature.', 'Это устройство измеряет температуру.'],
      ['artificial', 'искусственный', 'прил.', 'Artificial light confuses birds.', 'Искусственный свет путает птиц.'],
      ['engineer', 'инженер', 'сущ.', 'An engineer designed this bridge.', 'Этот мост спроектировал инженер.'],
      ['software', 'программное обеспечение', 'сущ.', 'The software needs an update.', 'Программное обеспечение нужно обновить.'],
      ['innovation', 'инновация', 'сущ.', 'This innovation saves a lot of energy.', 'Эта инновация экономит много энергии.'],
      ['analysis', 'анализ', 'сущ.', 'The analysis took two weeks.', 'Анализ занял две недели.'],
      ['physics', 'физика', 'сущ.', 'Physics was my favourite subject.', 'Физика была моим любимым предметом.']
    ]}
  ];

  data.TOPICS = data.TOPICS.concat(TOPICS);
  TOPICS.forEach(topic => topic.words.forEach(item => {
    const w = { en: item[0], ru: item[1], pos: item[2], topic: topic.id, ex: item[3], exRu: item[4] };
    data.WORDS.push(w);
    data.byWord[w.en.toLowerCase()] = w;
  }));
})();

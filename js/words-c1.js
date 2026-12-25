/* Слова C1: темы, которых не было раньше.
   Формат: [слово, перевод, часть речи, пример, перевод примера].
   Меняешь список — запусти node tests/data-test.mjs. */
(function () {
  'use strict';
  const E = (window.E = window.E || {});
  const data = (E.data = E.data || {});

  const TOPICS = [
    { id: 'academic', title: 'Учёба и наука', words: [
      ['hypothesis', 'гипотеза', 'сущ.', 'Our hypothesis explains why the bees disappear.', 'Наша гипотеза объясняет, почему исчезают пчёлы.'],
      ['method', 'метод', 'сущ.', 'Their method saves the whole team many hours.', 'Их метод экономит всей команде много часов.'],
      ['conclusion', 'вывод', 'сущ.', 'We reached the same conclusion from different facts.', 'Мы пришли к одному выводу из разных фактов.'],
      ['scholar', 'учёный', 'сущ.', 'Every serious scholar knows this old debate.', 'Каждый серьёзный учёный знает этот старый спор.'],
      ['lecture', 'лекция', 'сущ.', 'The lecture was long, but nobody left early.', 'Лекция была длинной, но никто не ушёл раньше.'],
      ['citation', 'ссылка на источник', 'сущ.', 'The paper is strong, but the citation is missing.', 'Работа сильная, но ссылка на источник отсутствует.'],
      ['thesis', 'диссертация', 'сущ.', 'He wrote his thesis in only eight months.', 'Он написал диссертацию всего за восемь месяцев.'],
      ['curriculum', 'учебная программа', 'сущ.', 'The new curriculum gives students more free time.', 'Новая учебная программа даёт студентам больше свободного времени.'],
      ['observe', 'наблюдать', 'глаг.', 'We observe the birds from the same window.', 'Мы наблюдаем за птицами из одного и того же окна.'],
      ['rigorous', 'тщательный', 'прил.', 'Their rigorous review found several small mistakes.', 'Их тщательная проверка нашла несколько мелких ошибок.'],
      ['abstract', 'аннотация', 'сущ.', 'The abstract summarises the whole paper.', 'Аннотация кратко передаёт всю статью.'],
      ['seminar', 'семинар', 'сущ.', 'We discussed the paper at the seminar.', 'Мы обсуждали статью на семинаре.'],
      ['tuition', 'плата за обучение', 'сущ.', 'Tuition fees have risen this year.', 'Плата за обучение выросла в этом году.'],
      ['draft', 'черновик', 'сущ.', 'Write a first draft, then edit it.', 'Напиши первый черновик, потом правь его.'],
      ['feedback', 'обратная связь', 'сущ.', 'The teacher gave me useful feedback.', 'Преподаватель дал мне полезную обратную связь.']
    ]},
    { id: 'business', title: 'Бизнес и деньги', words: [
      ['revenue', 'выручка', 'сущ.', 'Our revenue grew by ten percent last year.', 'Наша выручка выросла на десять процентов в прошлом году.'],
      ['profit', 'прибыль', 'сущ.', 'The shop made a small profit this winter.', 'Магазин получил небольшую прибыль этой зимой.'],
      ['invest', 'вкладывать', 'глаг.', 'They invest half of their income in tools.', 'Они вкладывают половину дохода в инструменты.'],
      ['budget', 'бюджет', 'сущ.', 'Our budget is tight, so we travel by bus.', 'Наш бюджет ограничен, поэтому мы едем на автобусе.'],
      ['negotiate', 'вести переговоры', 'глаг.', 'We negotiate with three suppliers every spring.', 'Каждую весну мы ведём переговоры с тремя поставщиками.'],
      ['shareholder', 'акционер', 'сущ.', 'The main shareholder lives in another country.', 'Основной акционер живёт в другой стране.'],
      ['invoice', 'счёт на оплату', 'сущ.', 'Please send the invoice to my new address.', 'Пожалуйста, отправьте счёт на мой новый адрес.'],
      ['entrepreneur', 'предприниматель', 'сущ.', 'She became an entrepreneur at the age of nineteen.', 'Она стала предпринимательницей в девятнадцать лет.'],
      ['merger', 'слияние компаний', 'сущ.', 'The merger made both companies much stronger.', 'Слияние сделало обе компании значительно сильнее.'],
      ['stakeholder', 'заинтересованная сторона', 'сущ.', 'Every stakeholder received the plan before the meeting.', 'Каждая заинтересованная сторона получила план до встречи.'],
      ['venture', 'рискованное дело', 'сущ.', 'Their new venture starts with a tiny shop.', 'Их новое дело начинается с крошечного магазина.'],
      ['turnover', 'текучесть кадров', 'сущ.', 'High turnover is a sign of deeper trouble.', 'Высокая текучесть кадров — признак более глубоких проблем.'],
      ['profitable', 'прибыльный', 'прил.', 'Small changes made the whole business profitable.', 'Небольшие изменения сделали весь бизнес прибыльным.'],
      ['asset', 'актив, ценность', 'сущ.', 'The old building is their main asset.', 'Старое здание — их главный актив.'],
      ['loan', 'кредит', 'сущ.', 'They took a loan to open the shop.', 'Они взяли кредит, чтобы открыть магазин.']
    ]},
    { id: 'abstract', title: 'Абстрактные понятия', words: [
      ['essence', 'суть', 'сущ.', 'The essence of her idea fits in one line.', 'Суть её идеи укладывается в одну строку.'],
      ['notion', 'представление', 'сущ.', 'That notion sounds romantic but is simply false.', 'Это представление звучит романтично, но просто неверно.'],
      ['concept', 'концепция', 'сущ.', 'The concept is simple, yet people miss it.', 'Концепция проста, но люди её не замечают.'],
      ['perception', 'восприятие', 'сущ.', 'Our perception of time depends on attention.', 'Наше восприятие времени зависит от внимания.'],
      ['awareness', 'осознанность', 'сущ.', 'Quiet walks slowly build awareness of small feelings.', 'Тихие прогулки постепенно развивают осознанность мелких чувств.'],
      ['paradox', 'парадокс', 'сущ.', 'The paradox is that more choice brings less joy.', 'Парадокс в том, что больше выбора приносит меньше радости.'],
      ['insight', 'понимание', 'сущ.', 'One honest talk gave me real insight.', 'Один честный разговор дал мне настоящее понимание.'],
      ['implication', 'следствие', 'сущ.', 'The implication is clear: we must change first.', 'Следствие очевидно: сначала меняться должны мы.'],
      ['assumption', 'предположение', 'сущ.', 'Your whole plan rests on one wrong assumption.', 'Весь твой план держится на одном неверном предположении.'],
      ['framework', 'система, структура', 'сущ.', 'A clear framework helps beginners stay calm.', 'Понятная структура помогает новичкам сохранять спокойствие.'],
      ['dimension', 'измерение, аспект', 'сущ.', 'Money adds a quiet dimension to every decision.', 'Деньги добавляют тихое измерение каждому решению.'],
      ['threshold', 'порог', 'сущ.', 'My threshold for noise is very low today.', 'Мой порог к шуму сегодня очень низкий.'],
      ['tendency', 'склонность', 'сущ.', 'I have a tendency to worry too early.', 'У меня есть склонность волноваться слишком рано.'],
      ['vague', 'расплывчатый', 'прил.', 'His answer was vague and slightly defensive.', 'Его ответ был расплывчатым и слегка защитным.'],
      ['inevitable', 'неизбежный', 'прил.', 'Some tiredness is inevitable after long work.', 'Некоторая усталость неизбежна после долгой работы.']
    ]}
  ];

  data.TOPICS = data.TOPICS.concat(TOPICS);
  TOPICS.forEach(topic => topic.words.forEach(item => {
    const w = { en: item[0], ru: item[1], pos: item[2], topic: topic.id, ex: item[3], exRu: item[4] };
    data.WORDS.push(w);
    data.byWord[w.en.toLowerCase()] = w;
  }));
})();

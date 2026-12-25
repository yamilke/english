/* Слова A2: темы, которых не было в базовом словаре. */
(function () {
  'use strict';
  const E = (window.E = window.E || {});
  const data = (E.data = E.data || {});

  const TOPICS = [
    { id: 'eating-out', title: 'Еда вне дома', words: [
      ['menu', 'меню', 'сущ.', 'Can I see the menu, please?', 'Можно посмотреть меню, пожалуйста?'],
      ['waiter', 'официант', 'сущ.', 'The waiter brought us fresh bread.', 'Официант принёс нам свежий хлеб.'],
      ['tip', 'чаевые', 'сущ.', 'We left a small tip on the table.', 'Мы оставили небольшие чаевые на столе.'],
      ['order', 'заказывать', 'глаг.', 'We would like to order dinner.', 'Мы хотели бы заказать ужин.'],
      ['restaurant', 'ресторан', 'сущ.', 'This restaurant serves very good soup.', 'В этом ресторане очень хороший суп.'],
      ['cafe', 'кафе', 'сущ.', 'We met in a small cafe.', 'Мы встретились в маленьком кафе.'],
      ['cake', 'торт', 'сущ.', 'The chocolate cake was simply perfect.', 'Шоколадный торт был просто идеальным.'],
      ['juice', 'сок', 'сущ.', 'I drink apple juice with lunch.', 'Я пью яблочный сок за обедом.'],
      ['bottle', 'бутылка', 'сущ.', 'Please open a bottle of water.', 'Пожалуйста, открой бутылку воды.'],
      ['dessert', 'десерт', 'сущ.', 'We shared one dessert after dinner.', 'После ужина мы разделили один десерт.'],
      ['sandwich', 'бутерброд', 'сущ.', 'He made a cheese sandwich for me.', 'Он сделал мне бутерброд с сыром.'],
      ['spicy', 'острый', 'прил.', 'This soup is too spicy today.', 'Сегодня этот суп слишком острый.'],
      ['sweet', 'сладкий', 'прил.', 'The tea is too sweet for me.', 'Чай для меня слишком сладкий.'],
      ['snack', 'перекус', 'сущ.', 'I need a small snack before work.', 'Мне нужен небольшой перекус перед работой.'],
      ['dish', 'блюдо', 'сущ.', 'This dish is famous in our town.', 'Это блюдо известно в нашем городе.']
    ]},
    { id: 'hobbies', title: 'Спорт и хобби', words: [
      ['sport', 'спорт', 'сущ.', 'Sport keeps me happy and strong.', 'Спорт делает меня счастливым и сильным.'],
      ['football', 'футбол', 'сущ.', 'We play football after school on Fridays.', 'По пятницам мы играем в футбол после школы.'],
      ['tennis', 'теннис', 'сущ.', 'She plays tennis with her father.', 'Она играет в теннис с отцом.'],
      ['swim', 'плавать', 'глаг.', 'I swim in the lake every morning.', 'Каждое утро я плаваю в озере.'],
      ['team', 'команда', 'сущ.', 'Our team won the last match.', 'Наша команда выиграла последний матч.'],
      ['match', 'матч', 'сущ.', 'The match starts at seven tonight.', 'Матч начинается сегодня в семь.'],
      ['coach', 'тренер', 'сущ.', 'Our coach is strict but fair.', 'Наш тренер строгий, но справедливый.'],
      ['club', 'клуб', 'сущ.', 'Our club meets every Thursday evening.', 'Наш клуб собирается каждый четверг вечером.'],
      ['gym', 'спортзал', 'сущ.', 'I go to the gym twice weekly.', 'Я хожу в спортзал дважды в неделю.'],
      ['chess', 'шахматы', 'сущ.', 'My grandfather taught me chess.', 'Дедушка научил меня шахматам.'],
      ['hobby', 'хобби', 'сущ.', 'Reading is my favourite hobby now.', 'Сейчас чтение — моё любимое хобби.'],
      ['paint', 'рисовать красками', 'глаг.', 'We often paint flowers in the garden.', 'Мы часто рисуем цветы в саду.'],
      ['draw', 'рисовать', 'глаг.', 'I like to draw small animals.', 'Мне нравится рисовать маленьких животных.'],
      ['sing', 'петь', 'глаг.', 'They sing together in the old kitchen.', 'Они вместе поют на старой кухне.'],
      ['dance', 'танцевать', 'глаг.', 'We dance in the kitchen sometimes.', 'Иногда мы танцуем на кухне.'],
      ['guitar', 'гитара', 'сущ.', 'He plays guitar on quiet evenings.', 'Тихими вечерами он играет на гитаре.']
    ]}
  ];

  data.TOPICS = data.TOPICS.concat(TOPICS);
  TOPICS.forEach(topic => topic.words.forEach(item => {
    const w = { en: item[0], ru: item[1], pos: item[2], topic: topic.id, ex: item[3], exRu: item[4] };
    data.WORDS.push(w);
    data.byWord[w.en.toLowerCase()] = w;
  }));
})();

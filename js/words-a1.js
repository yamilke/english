/* Слова A1: темы, которых не было в базовом словаре. */
(function () {
  'use strict';
  const E = (window.E = window.E || {});
  const data = (E.data = E.data || {});

  const TOPICS = [
    { id: 'clothes', title: 'Одежда', words: [
      ['coat', 'пальто', 'сущ.', 'Hang your coat behind the door.', 'Повесь пальто за дверью.'],
      ['hat', 'шляпа', 'сущ.', 'That blue hat suits you well.', 'Эта синяя шляпа тебе идёт.'],
      ['sock', 'носок', 'сущ.', 'One sock is under the bed.', 'Один носок под кроватью.'],
      ['scarf', 'шарф', 'сущ.', 'She knitted a warm scarf herself.', 'Она сама связала тёплый шарф.'],
      ['glove', 'перчатка', 'сущ.', 'I found one glove in the snow.', 'Я нашёл одну перчатку в снегу.'],
      ['jacket', 'куртка', 'сущ.', 'Take your jacket, it is cold.', 'Возьми куртку, холодно.'],
      ['skirt', 'юбка', 'сущ.', 'This long skirt looks very nice.', 'Эта длинная юбка смотрится очень хорошо.'],
      ['jeans', 'джинсы', 'сущ.', 'These old jeans are so comfortable.', 'Эти старые джинсы такие удобные.'],
      ['boot', 'ботинок', 'сущ.', 'My left boot has a hole.', 'У моего левого ботинка дырка.'],
      ['cap', 'кепка', 'сущ.', 'He always wears a red cap.', 'Он всегда носит красную кепку.'],
      ['sweater', 'свитер', 'сущ.', 'Grandma made this sweater for me.', 'Бабушка связала мне этот свитер.'],
      ['pocket', 'карман', 'сущ.', 'My keys are in the pocket.', 'Мои ключи в кармане.'],
      ['button', 'пуговица', 'сущ.', 'One button fell off my shirt.', 'Одна пуговица оторвалась от моей рубашки.'],
      ['tie', 'галстук', 'сущ.', 'He wears a tie to work.', 'Он носит галстук на работу.']
    ]},
    { id: 'weather', title: 'Погода и времена года', words: [
      ['hot', 'жаркий', 'прил.', 'It is too hot to work.', 'Слишком жарко, чтобы работать.'],
      ['cold', 'холодный', 'прил.', 'The water is very cold today.', 'Сегодня вода очень холодная.'],
      ['cloudy', 'облачный', 'прил.', 'The sky is grey and cloudy.', 'Небо серое и облачное.'],
      ['sunny', 'солнечный', 'прил.', 'We had a sunny weekend.', 'У нас были солнечные выходные.'],
      ['rainy', 'дождливый', 'прил.', 'It was a long rainy day.', 'Это был долгий дождливый день.'],
      ['storm', 'буря', 'сущ.', 'A big storm came at night.', 'Ночью пришла сильная буря.'],
      ['fog', 'туман', 'сущ.', 'The fog hides the whole road.', 'Туман скрывает всю дорогу.'],
      ['ice', 'лёд', 'сущ.', 'There is ice on the steps.', 'На ступеньках лёд.'],
      ['frost', 'мороз', 'сущ.', 'Morning frost covered the old car.', 'Утренний мороз покрыл старую машину.'],
      ['spring', 'весна', 'сущ.', 'Spring comes early in this town.', 'В этом городе весна приходит рано.'],
      ['summer', 'лето', 'сущ.', 'Summer is my favourite time of year.', 'Лето — моё любимое время года.'],
      ['autumn', 'осень', 'сущ.', 'The autumn leaves are bright and red.', 'Осенние листья яркие и красные.'],
      ['winter', 'зима', 'сущ.', 'Winter here is long and dark.', 'Зима здесь долгая и тёмная.'],
      ['umbrella', 'зонт', 'сущ.', 'Take an umbrella, it looks rainy.', 'Возьми зонт, похоже, будет дождь.']
    ]}
  ];

  data.TOPICS = data.TOPICS.concat(TOPICS);
  TOPICS.forEach(topic => topic.words.forEach(item => {
    const w = { en: item[0], ru: item[1], pos: item[2], topic: topic.id, ex: item[3], exRu: item[4] };
    data.WORDS.push(w);
    data.byWord[w.en.toLowerCase()] = w;
  }));
})();

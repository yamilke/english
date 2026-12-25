/* Слова B1: темы, которых не было в A1–A2. */
(function () {
  'use strict';
  const E = (window.E = window.E || {});
  const data = (E.data = E.data || {});

  const TOPICS = [
    { id: 'work-life', title: 'Работа и карьера', words: [
      ['career', 'карьера', 'сущ.', 'She built a successful career in law.', 'Она построила успешную карьеру в юриспруденции.'],
      ['employ', 'нанимать, держать на работе', 'глаг.', 'They employ fifty people here.', 'Здесь они держат на работе пятьдесят человек.'],
      ['staff', 'персонал', 'сущ.', 'The staff are very helpful.', 'Персонал очень отзывчивый.'],
      ['promote', 'повышать в должности', 'глаг.', 'I hope they promote me this year.', 'Надеюсь, в этом году меня повысят.'],
      ['apply', 'подавать заявление', 'глаг.', 'I want to apply for this job.', 'Я хочу подать заявление на эту работу.'],
      ['interview', 'собеседование', 'сущ.', 'My job interview is tomorrow.', 'У меня завтра собеседование.'],
      ['skill', 'навык', 'сущ.', 'Communication is an important skill.', 'Общение — важный навык.'],
      ['hire', 'нанимать', 'глаг.', 'We need to hire a new driver.', 'Нам нужно нанять нового водителя.'],
      ['retire', 'выходить на пенсию', 'глаг.', 'My father will retire next year.', 'Мой отец выйдет на пенсию в следующем году.'],
      ['deadline', 'срок сдачи', 'сущ.', 'The deadline is Friday afternoon.', 'Срок сдачи — в пятницу днём.'],
      ['overtime', 'сверхурочные', 'сущ.', 'He works overtime every Friday.', 'Он работает сверхурочно каждую пятницу.'],
      ['contract', 'договор, контракт', 'сущ.', 'I signed a new contract today.', 'Сегодня я подписал новый договор.'],
      ['manager', 'менеджер, руководитель', 'сущ.', 'Our manager is on holiday.', 'Наш руководитель в отпуске.'],
      ['wage', 'заработная плата', 'сущ.', 'The wage is too low for this work.', 'Зарплата слишком низкая для такой работы.'],
      ['shift', 'смена', 'сущ.', 'I work the night shift this week.', 'На этой неделе я работаю в ночную смену.'],
      ['unemployed', 'безработный', 'прил.', 'He has been unemployed for a year.', 'Он безработный уже год.']
    ]},
    { id: 'opinions', title: 'Мнение и дискуссия', words: [
      ['opinion', 'мнение', 'сущ.', 'In my opinion, this is wrong.', 'По моему мнению, это неправильно.'],
      ['agree', 'соглашаться', 'глаг.', 'I agree with you completely.', 'Я полностью с тобой согласен.'],
      ['disagree', 'не соглашаться', 'глаг.', 'I disagree with this plan.', 'Я не согласен с этим планом.'],
      ['argue', 'спорить', 'глаг.', 'They argue about money every day.', 'Они спорят о деньгах каждый день.'],
      ['discuss', 'обсуждать', 'глаг.', "Let's discuss the problem calmly.", 'Давай спокойно обсудим проблему.'],
      ['believe', 'верить, считать', 'глаг.', 'I believe she is right.', 'Я считаю, что она права.'],
      ['doubt', 'сомнение', 'сущ.', 'There is no doubt about it.', 'В этом нет никакого сомнения.'],
      ['reason', 'причина, довод', 'сущ.', 'Give me one good reason.', 'Приведи мне один веский довод.'],
      ['truth', 'правда', 'сущ.', 'Tell me the whole truth.', 'Расскажи мне всю правду.'],
      ['wrong', 'неправильный', 'прил.', 'That answer is completely wrong.', 'Этот ответ совершенно неправильный.'],
      ['fair', 'справедливый', 'прил.', 'That is not a fair decision.', 'Это несправедливое решение.'],
      ['certain', 'уверенный', 'прил.', 'I am certain he will come.', 'Я уверен, что он придёт.'],
      ['perhaps', 'возможно', 'нареч.', 'Perhaps you are right.', 'Возможно, ты прав.'],
      ['actually', 'на самом деле', 'нареч.', "Actually, I don't agree.", 'На самом деле я не согласен.'],
      ['point', 'точка зрения, суть', 'сущ.', 'You have a good point there.', 'Тут ты высказал хорошую мысль.'],
      ['persuade', 'убеждать', 'глаг.', 'She tried to persuade her boss.', 'Она попыталась убедить своего начальника.']
    ]},
    { id: 'society', title: 'Общество и люди', words: [
      ['society', 'общество', 'сущ.', 'Society is changing very quickly.', 'Общество меняется очень быстро.'],
      ['community', 'сообщество', 'сущ.', 'Our community meets every month.', 'Наше сообщество встречается каждый месяц.'],
      ['culture', 'культура', 'сущ.', 'Food is part of every culture.', 'Еда — часть любой культуры.'],
      ['tradition', 'традиция', 'сущ.', 'It is an old family tradition.', 'Это старая семейная традиция.'],
      ['custom', 'обычай', 'сущ.', 'This custom is very old.', 'Этот обычай очень древний.'],
      ['citizen', 'гражданин', 'сущ.', 'Every citizen has the right to vote.', 'Каждый гражданин имеет право голоса.'],
      ['government', 'правительство', 'сущ.', 'The government raised the taxes.', 'Правительство повысило налоги.'],
      ['law', 'закон', 'сущ.', 'The new law starts in May.', 'Новый закон вступает в силу в мае.'],
      ['rule', 'правило', 'сущ.', 'Every game has one simple rule.', 'В каждой игре есть одно простое правило.'],
      ['equal', 'равный', 'прил.', 'All people should be equal.', 'Все люди должны быть равны.'],
      ['respect', 'уважать', 'глаг.', 'We should respect other opinions.', 'Мы должны уважать другие мнения.'],
      ['neighbour', 'сосед', 'сущ.', 'Our neighbour waters our plants.', 'Наш сосед поливает наши растения.'],
      ['charity', 'благотворительность', 'сущ.', 'She works for a local charity.', 'Она работает в местной благотворительной организации.'],
      ['volunteer', 'волонтёр', 'сущ.', 'He is a volunteer at the hospital.', 'Он волонтёр в больнице.'],
      ['poverty', 'бедность', 'сущ.', 'Poverty is a serious problem here.', 'Бедность здесь — серьёзная проблема.'],
      ['generation', 'поколение', 'сущ.', 'My generation thinks differently.', 'Моё поколение думает иначе.']
    ]}
  ];

  data.TOPICS = data.TOPICS.concat(TOPICS);
  TOPICS.forEach(topic => topic.words.forEach(item => {
    const w = { en: item[0], ru: item[1], pos: item[2], topic: topic.id, ex: item[3], exRu: item[4] };
    data.WORDS.push(w);
    data.byWord[w.en.toLowerCase()] = w;
  }));
})();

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
    ]},
    { id: 'travel-trouble', title: 'Дорога и проблемы', words: [
      ['delay', 'задержка', 'сущ.', 'The delay lasted almost three long hours.', 'Задержка длилась почти три долгих часа.'],
      ['cancel', 'отменять', 'глаг.', 'They had to cancel the evening train.', 'Им пришлось отменить вечерний поезд.'],
      ['booking', 'бронь', 'сущ.', 'My hotel booking disappeared from the system.', 'Моя бронь отеля исчезла из системы.'],
      ['repair', 'чинить, ремонтировать', 'глаг.', 'A mechanic will repair the bus tonight.', 'Механик починит автобус сегодня вечером.'],
      ['broken', 'сломанный', 'прил.', 'The broken window let in cold air.', 'Разбитое окно пропускало холодный воздух.'],
      ['damage', 'ущерб, повреждение', 'сущ.', 'The storm caused serious damage to the roof.', 'Шторм нанёс серьёзный ущерб крыше.'],
      ['departure', 'отправление, выезд', 'сущ.', 'Our departure was moved to the next morning.', 'Наш выезд перенесли на следующее утро.'],
      ['traffic', 'дорожное движение', 'сущ.', 'Heavy traffic made us two hours late.', 'Из-за сильного движения мы опоздали на два часа.'],
      ['destination', 'место назначения', 'сущ.', 'Our destination was a small mountain village.', 'Нашим местом назначения была маленькая горная деревня.'],
      ['journey', 'поездка, путь', 'сущ.', 'The journey home took the whole night.', 'Дорога домой заняла всю ночь.'],
      ['crowded', 'переполненный', 'прил.', 'The station was crowded and very noisy.', 'Вокзал был переполнен и очень шумный.'],
      ['complaint', 'жалоба', 'сущ.', 'She wrote a complaint about the cold room.', 'Она написала жалобу на холодную комнату.'],
      ['complain', 'жаловаться', 'глаг.', 'Passengers often complain about the food.', 'Пассажиры часто жалуются на еду.'],
      ['missing', 'пропавший', 'прил.', 'One suitcase is still missing after the flight.', 'Один чемодан до сих пор пропал после полёта.'],
      ['platform', 'платформа, перрон', 'сущ.', 'We waited on platform four for ages.', 'Мы долго ждали на четвёртой платформе.'],
      ['terminal', 'терминал', 'сущ.', 'The terminal was empty at that early hour.', 'Терминал был пуст в этот ранний час.'],
      ['route', 'маршрут', 'сущ.', 'The driver chose a longer but safer route.', 'Водитель выбрал более длинный, но безопасный маршрут.'],
      ['punctual', 'пунктуальный', 'прил.', 'Trains here are rarely punctual in winter.', 'Поезда здесь зимой редко приходят точно по расписанию.']
    ]},
    { id: 'health-habits', title: 'Здоровье и привычки', words: [
      ['diet', 'диета, питание', 'сущ.', 'A simple diet helped him feel better.', 'Простая диета помогла ему почувствовать себя лучше.'],
      ['exercise', 'упражнение', 'сущ.', 'Daily exercise improves your sleep and mood.', 'Ежедневные упражнения улучшают сон и настроение.'],
      ['habit', 'привычка', 'сущ.', 'Reading before bed is a good habit.', 'Чтение перед сном — хорошая привычка.'],
      ['stress', 'стресс', 'сущ.', 'Too much stress hurts the whole body.', 'Слишком сильный стресс вредит всему организму.'],
      ['relax', 'расслабляться', 'глаг.', 'I relax with music after a long day.', 'Я расслабляюсь под музыку после долгого дня.'],
      ['stretch', 'растягиваться', 'глаг.', 'Stretch your legs every hour or so.', 'Разминай ноги примерно каждый час.'],
      ['yoga', 'йога', 'сущ.', 'She does yoga twice a week.', 'Она занимается йогой дважды в неделю.'],
      ['fitness', 'фитнес, форма', 'сущ.', 'My fitness improved after three months.', 'Моя форма улучшилась через три месяца.'],
      ['muscle', 'мышца', 'сущ.', 'Every muscle ached after the first training.', 'После первой тренировки болела каждая мышца.'],
      ['weight', 'вес', 'сущ.', 'He lost weight without any strict rules.', 'Он похудел без всяких строгих правил.'],
      ['breathe', 'дышать', 'глаг.', 'Breathe slowly and count to four.', 'Дыши медленно и считай до четырёх.'],
      ['injury', 'травма', 'сущ.', 'A small injury stopped him for a week.', 'Небольшая травма выбила его из строя на неделю.'],
      ['recover', 'выздоравливать, восстанавливаться', 'глаг.', 'Children recover from colds very quickly.', 'Дети очень быстро выздоравливают после простуды.'],
      ['vitamin', 'витамин', 'сущ.', 'This vitamin helps your body fight infection.', 'Этот витамин помогает организму бороться с инфекцией.'],
      ['nap', 'короткий сон', 'сущ.', 'A short nap gave me fresh energy.', 'Короткий сон дал мне свежие силы.'],
      ['routine', 'режим, распорядок', 'сущ.', 'My morning routine starts with cold water.', 'Мой утренний распорядок начинается с холодной воды.'],
      ['posture', 'осанка', 'сущ.', 'Good posture prevents back pain at work.', 'Хорошая осанка предотвращает боль в спине на работе.'],
      ['balanced', 'сбалансированный', 'прил.', 'She cooks a balanced meal every evening.', 'Она готовит сбалансированный ужин каждый вечер.']
    ]},
    { id: 'home-life', title: 'Дом и быт', words: [
      ['rent', 'арендная плата', 'сущ.', 'The rent rises every second year.', 'Арендная плата растёт каждые два года.'],
      ['landlord', 'арендодатель, домовладелец', 'сущ.', 'Our landlord fixed the door in March.', 'Наш домовладелец починил дверь в марте.'],
      ['tenant', 'жилец, арендатор', 'сущ.', 'The new tenant moved in yesterday morning.', 'Новый жилец въехал вчера утром.'],
      ['lease', 'договор аренды', 'сущ.', 'We signed the lease for two years.', 'Мы подписали договор аренды на два года.'],
      ['furniture', 'мебель', 'сущ.', 'The furniture in the kitchen looks old.', 'Мебель на кухне выглядит старой.'],
      ['curtain', 'штора, занавеска', 'сущ.', 'She washed every curtain in the house.', 'Она постирала все занавески в доме.'],
      ['cupboard', 'шкаф для посуды', 'сущ.', 'Plates are in the top cupboard.', 'Тарелки в верхнем шкафу.'],
      ['drawer', 'выдвижной ящик', 'сущ.', 'Your keys are in the bottom drawer.', 'Твои ключи в нижнем ящике.'],
      ['laundry', 'стирка', 'сущ.', 'I do laundry every Sunday morning.', 'Я занимаюсь стиркой каждое воскресное утро.'],
      ['tidy', 'убирать, приводить в порядок', 'глаг.', 'Please tidy your room before dinner.', 'Пожалуйста, убери свою комнату до ужина.'],
      ['clean', 'чистить, мыть', 'глаг.', 'I clean the windows twice a month.', 'Я мою окна дважды в месяц.'],
      ['plumber', 'сантехник', 'сущ.', 'The plumber arrived an hour late.', 'Сантехник пришёл на час позже.'],
      ['leak', 'протечка', 'сущ.', 'A small leak ruined the kitchen floor.', 'Небольшая протечка испортила кухонный пол.'],
      ['fence', 'забор', 'сущ.', 'Our fence broke during the storm.', 'Наш забор сломался во время бури.'],
      ['garage', 'гараж', 'сущ.', 'The garage is full of old boxes.', 'Гараж забит старыми коробками.'],
      ['rubbish', 'мусор', 'сущ.', 'Take the rubbish out before tonight.', 'Вынеси мусор до вечера.'],
      ['bill', 'счёт к оплате', 'сущ.', 'The electricity bill doubled this winter.', 'Счёт за электричество этой зимой удвоился.'],
      ['attic', 'чердак', 'сущ.', 'Old boxes are stored in the attic.', 'Старые коробки хранятся на чердаке.']
    ]},
    { id: 'character', title: 'Характер и эмоции', words: [
      ['patient', 'терпеливый', 'прил.', 'A good teacher must be very patient.', 'Хороший учитель должен быть очень терпеливым.'],
      ['anxious', 'тревожный, взволнованный', 'прил.', 'She feels anxious before every exam.', 'Она волнуется перед каждым экзаменом.'],
      ['generous', 'щедрый', 'прил.', 'My uncle is generous with his time.', 'Мой дядя щедро делится своим временем.'],
      ['confident', 'уверенный', 'прил.', 'He sounds confident about the final result.', 'Он звучит уверенно насчёт итогового результата.'],
      ['honest', 'честный', 'прил.', 'Try to be honest with yourself.', 'Постарайся быть честным с собой.'],
      ['loyal', 'верный, преданный', 'прил.', 'A loyal friend never leaves you alone.', 'Верный друг никогда не оставит тебя одного.'],
      ['selfish', 'эгоистичный', 'прил.', 'That was a selfish and childish decision.', 'Это было эгоистичное и детское решение.'],
      ['gentle', 'мягкий, нежный', 'прил.', 'His gentle voice calmed the whole room.', 'Его мягкий голос успокоил всю комнату.'],
      ['rude', 'грубый, невежливый', 'прил.', 'The waiter was rude to our guests.', 'Официант был груб с нашими гостями.'],
      ['polite', 'вежливый', 'прил.', 'She is always polite to strangers.', 'Она всегда вежлива с незнакомцами.'],
      ['curious', 'любопытный', 'прил.', 'Curious children ask hundreds of questions.', 'Любопытные дети задают сотни вопросов.'],
      ['sensitive', 'чувствительный', 'прил.', 'He is sensitive to loud sudden noise.', 'Он чувствителен к громкому внезапному шуму.'],
      ['brave', 'смелый', 'прил.', 'She was brave enough to speak first.', 'Она была достаточно смелой, чтобы заговорить первой.'],
      ['compassion', 'сострадание', 'сущ.', 'Her compassion makes people trust her.', 'Её сострадание заставляет людей доверять ей.'],
      ['temper', 'вспыльчивость, нрав', 'сущ.', 'He lost his temper over nothing.', 'Он вспылил из-за ничего.'],
      ['enthusiasm', 'энтузиазм', 'сущ.', 'Their enthusiasm spread through the whole team.', 'Их энтузиазм передался всей команде.'],
      ['admire', 'восхищаться', 'глаг.', 'I admire her patience and kind heart.', 'Я восхищаюсь её терпением и добрым сердцем.'],
      ['trust', 'доверять', 'глаг.', 'I trust my best friend completely.', 'Я полностью доверяю своему лучшему другу.']
    ]}
  ];

  data.TOPICS = data.TOPICS.concat(TOPICS);
  TOPICS.forEach(topic => topic.words.forEach(item => {
    const w = { en: item[0], ru: item[1], pos: item[2], topic: topic.id, ex: item[3], exRu: item[4] };
    data.WORDS.push(w);
    data.byWord[w.en.toLowerCase()] = w;
  }));
})();

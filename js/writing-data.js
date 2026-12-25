/* Задания на письмо: что написать, подсказки и образец.
   Уровни: a1, a2, b1, b2, c1, c2.
   Формат: { id, level, title, task, hints, minWords, sample }. */
(function () {
  'use strict';
  const E = (window.E = window.E || {});
  const data = (E.data = E.data || {});

  data.WRITING = [
    {
      id: 'w-a1-1',
      level: 'a1',
      title: 'О себе',
      task: 'Расскажи о себе: как тебя зовут, где ты живёшь, чем занимаешься и что любишь делать.',
      hints: ['My name is …', 'I am … years old.', 'I live in …', 'I work / study …', 'In my free time I …'],
      minWords: 30,
      sample: 'My name is Max and I am twenty-two years old. I live in a small town near Moscow with my parents and my sister. I study programming at college and I also work in a cafe at weekends. I like music and football.'
    },
    {
      id: 'w-a1-2',
      level: 'a1',
      title: 'Мой день',
      task: 'Опиши свой обычный день: когда встаёшь, что делаешь днём и когда ложишься спать.',
      hints: ['I get up at …', 'I have breakfast …', 'Then I go to …', 'In the evening I …', 'I go to bed at …'],
      minWords: 25,
      sample: 'I get up at seven every morning. I have a shower and eat bread with cheese and drink tea. Then I go to school by bus. Lessons finish at three. After that I do my homework and help my mother. I go to bed at ten.'
    },
    {
      id: 'w-a2-1',
      level: 'a2',
      title: 'Последний отпуск',
      task: 'Напиши о своём последнем отпуске или поездке: куда ты ездил, с кем, что делал и понравилось ли тебе.',
      hints: ['Last summer I went to …', 'We stayed in …', 'The weather was …', 'Every day we …', 'I really liked / did not like …'],
      minWords: 40,
      sample: 'Last August my family and I went to the sea for ten days. We stayed in a small hotel not far from the beach. The weather was hot, so we swam every morning and rested in the afternoon. One evening we took a boat trip and saw dolphins. The food was cheap and very good. I did not want to come home.'
    },
    {
      id: 'w-a2-2',
      level: 'a2',
      title: 'Мой город',
      task: 'Расскажи о городе, где ты живёшь: какой он, что в нём есть интересного и что тебе нравится или не нравится.',
      hints: ['I live in …', 'It is famous for …', 'There are …', 'My favourite place is …', 'The only problem is …'],
      minWords: 40,
      sample: 'I live in Kazan, a big city on the Volga river. It is famous for its old Kremlin and for the mix of cultures you can see in the streets. In summer there are many festivals, and the parks are full of families. I like walking along the embankment in the evening. The only problem is the traffic in the morning.'
    },
    {
      id: 'w-b1-1',
      level: 'b1',
      title: 'Письмо другу о планах',
      task: 'Напиши письмо другу из другой страны. Он приезжает к тебе летом: расскажи о планах на его приезд и спроси о деталях поездки.',
      hints: ['Hi …! Thanks for your message.', 'I am glad you are coming in …', 'On Friday we could …', 'I also want to show you …', 'Let me know what time …'],
      minWords: 60,
      sample: 'Hi Kate! Thanks for your message, I am glad you are coming in July. I have already thought about our plans. On Friday we could go to the lake if the weather is good, and on Saturday my cousin is having a birthday party. You will meet all my friends there. I also want to show you the old part of the town, because I know you love history. Let me know what time your train arrives, and I will meet you at the station. Can\'t wait!'
    },
    {
      id: 'w-b1-2',
      level: 'b1',
      title: 'Мнение о соцсетях',
      task: 'Выскажи своё мнение: делают ли социальные сети людей более одинокими? Приведи два довода и пример из жизни.',
      hints: ['Some people say that …', 'I partly agree / disagree, because …', 'On the one hand, …', 'However, …', 'In my opinion, …'],
      minWords: 60,
      sample: 'Some people say that social networks have made us more lonely, and I partly agree. Of course, they help us to keep in touch with friends who live far away, and they are useful for work and study. However, when I look around on the bus, everyone is looking at a screen instead of talking. We see hundreds of perfect lives every day and start to think that our own life is boring. In my opinion, social media is a good tool but a bad habit. I try to use it for twenty minutes a day, and no more.'
    },
    {
      id: 'w-b2-1',
      level: 'b2',
      title: 'Жалоба в интернет-магазин',
      task: 'Ты получил повреждённый товар, а поддержка не ответила. Напиши официальное письмо-жалобу: опиши проблему, что уже сделал и чего требуешь.',
      hints: ['Dear Sir or Madam,', 'I am writing to complain about …', 'When I opened it, …', 'I contacted your support team twice, but …', 'I would like a replacement or a full refund.'],
      minWords: 80,
      sample: 'Dear Sir or Madam,\nI am writing to complain about an order I received last week (number 4471). I ordered a pair of headphones on 3 May and paid for express delivery, but the parcel arrived eight days later. When I opened it, one of the ear pieces was broken and the box itself was wet.\nI contacted your support team twice, on 12 and 14 May, and both times I was told that someone would call me back. Nobody did. I am disappointed, because I have been your customer for three years and I have always recommended your shop to my friends.\nI would like a replacement or a full refund, and I expect an answer within five working days. If I do not hear from you, I will have to contact the consumer protection service.\nYours faithfully,\nAnna Petrova'
    },
    {
      id: 'w-b2-2',
      level: 'b2',
      title: 'Эссе: учёба онлайн',
      task: 'Напиши эссе «за и против»: нужно ли студентам посещать занятия в аудитории или можно учиться только онлайн. Приведи доводы обеих сторон и своё мнение.',
      hints: ['Nowadays many universities …', 'On the one hand, …', 'On the other hand, …', 'For example, …', 'In my view, …'],
      minWords: 80,
      sample: 'Nowadays many universities offer their courses online, and people often ask whether students really need to sit in a classroom. There are strong arguments on both sides.\nOn the one hand, online learning is flexible and cheap. A student who lives in a small village can attend a lecture in another country without paying for a flat, and recorded lessons can be watched again and again. On the other hand, it is easy to lose motivation when nobody is watching, and discussion with other students, one of the most valuable parts of education, is much harder to organise.\nIn my view, the answer is not "online or offline" but a sensible mixture of both.'
    },
    {
      id: 'w-c1-1',
      level: 'c1',
      title: 'Эссе: машины в центре города',
      task: 'Напиши аргументированное эссе: нужно ли запрещать личные автомобили в центре города. Сформулируй позицию, разбери доводы противников и обоснуй свой вывод.',
      hints: ['Few proposals divide a city more sharply than …', 'Supporters present the change as …', 'Their opponents reply that …', 'In my view, the debate is often conducted in the wrong terms.', 'What looks like a radical idea is usually …'],
      minWords: 100,
      sample: 'Few proposals divide a city more sharply than the idea of removing private cars from its centre. Supporters present the change as a question of public health: cleaner air, fewer accidents and quieter streets. Their opponents reply that such plans punish exactly those who can least adapt, including small shopkeepers who depend on deliveries and people with disabilities for whom a car is not a luxury but a necessity.\nIn my view, the debate is often conducted in the wrong terms. The real question is not whether cars should be allowed, but what a street is for. A street that carries two thousand cars an hour is efficient as a pipe and useless as a place. Once a city decides that its centre should be a place, the practical solutions become surprisingly ordinary: reliable public transport, delivery windows in the early morning, and exemptions for those who genuinely need them. What looks like a radical idea is usually just a decision about priorities.'
    },
    {
      id: 'w-c1-2',
      level: 'c1',
      title: 'Формальное письмо в комитет',
      task: 'Жители улицы просят построить велосипедную дорожку, но проект отложили из-за стоимости. Напиши официальное письмо в городской комитет: обоснуй просьбу и предложи конкретный шаг.',
      hints: ['Dear Members of the Committee,', 'I am writing on behalf of …', 'I understand that …', 'At present …', 'We would be grateful if …'],
      minWords: 100,
      sample: 'Dear Members of the Committee,\nI am writing on behalf of the residents of Green Street to support the proposal for a cycle lane along the river. I understand that the plan has been postponed twice because of the cost, and I would like to explain why we believe it should be reconsidered.\nAt present the road is used by about four hundred cyclists every morning, most of them on their way to work or to school. Because there is no separate lane, they share a narrow road with buses and delivery vans, and last year there were eleven accidents at a single junction. A cycle lane would not only reduce this number but also make the street quieter and more attractive for the shops that line it.\nWe would be grateful if the Committee could consider a pilot project for one summer. We are ready to help with a survey of local residents and to collect signatures of support.\nYours faithfully,\nMikhail Orlov'
    },
    {
      id: 'w-c2-1',
      level: 'c2',
      title: 'Рецензия на книгу',
      task: 'Напиши рецензию на книгу или фильм, которые ты недавно читал или смотрел: о чём они, что в них удачно, что нет и кому их стоит читать или смотреть.',
      hints: ['… arrives with a reputation that few books can survive.', 'The prose is careful, almost cautious, and …', 'And then, quite suddenly, …', 'The ending is deliberately unresolved, and some readers will …', 'This is not a comfortable book, but …'],
      minWords: 120,
      sample: 'Anna\'s third novel, The Quiet Hours, arrives with a reputation that few books can survive, and for its first fifty pages it seems determined to prove the critics right. The prose is careful, almost cautious, and the central character, a translator who has stopped translating, spends a great deal of time looking out of windows.\nAnd then, quite suddenly, the novel begins to move. What appeared to be a portrait of a tired woman becomes an enquiry into the ethics of listening. Anna\'s heroine earns her living by turning other people\'s words into her own language, and the novel asks, with increasing urgency, whether such a thing can ever be done without changing what was said.\nThe ending is deliberately unresolved, and some readers will find it frustrating. I found it honest. This is not a comfortable book, but it is a serious one, and it deserves to be read slowly, in a quiet room, with the telephone switched off.'
    },
    {
      id: 'w-c2-2',
      level: 'c2',
      title: 'Эссе: памятники и память',
      task: 'Напиши эссе с элементами риторики: что делать с памятниками людям, чьи поступки сегодня кажутся неприемлемыми. Сформулируй тезис, разбери крайние позиции и предложи своё решение.',
      hints: ['Every generation inherits a city of statues, and …', 'There are two easy answers, and both are wrong.', 'A monument is not history, it is …', 'What we need is neither worship nor erasure but …', 'Are we ready to be that honest?'],
      minWords: 120,
      sample: 'Every generation inherits a city of statues, and every generation must decide what to do with them. The question sounds academic until you stand in a square and realise that the bronze figure above you was paid for by people who are no longer here to explain themselves.\nThere are two easy answers, and both are wrong. The first says that a monument is history and must therefore be preserved; but a monument is not history, it is an argument made in stone, and arguments can be answered. The second says that anything uncomfortable should be pulled down; yet to remove every trace of a difficult past is not to defeat it but to forget how it happened.\nWhat we need is neither worship nor erasure but explanation. A plaque, a second text, a small museum at the foot of the pedestal: these are modest tools, and they respect the intelligence of the passer-by. Are we ready to be that honest? The statues are waiting for an answer.'
    }
  ];
})();

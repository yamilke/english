/* Грамматика B2: 12 тем по 6 вопросов. */
(function () {
  'use strict';
  const E = (window.E = window.E || {});
  const data = (E.data = E.data || {});

  const B2 = [
    { id: 'present-perfect-continuous', title: 'Present Perfect Continuous', sub: 'длится до сих пор', questions: [
      { q: 'It ___ since morning.', options: ['has rained', 'has been raining', 'rains'], a: 1, why: 'Подчёркиваем длительность до сейчас: it has been raining since morning.' },
      { q: 'How long ___ you been learning English?', options: ['are', 'have', 'do'], a: 1, why: 'Конструкция have been + -ing: how long have you been learning?' },
      { q: 'She ___ all morning and now she is tired.', options: ['cleans', 'has cleaned', 'has been cleaning'], a: 2, why: 'Процесс без перерыва: she has been cleaning all morning.' },
      { q: 'They ___ for the bus for twenty minutes.', options: ['have been waiting', 'wait', 'are waiting'], a: 0, why: 'For twenty minutes и ждут всё ещё: have been waiting.' },
      { q: 'I ___ here since eight o\'clock.', options: ['stand', 'have been standing', 'stood'], a: 1, why: 'Since + момент → have been standing: стою с восьми.' },
      { q: 'He is out of breath because he ___.', options: ['has run', 'has been running', 'runs'], a: 1, why: 'Виден результат только что закончившегося процесса: has been running.' }
    ]},
    { id: 'past-perfect', title: 'Past Perfect', sub: 'раньше другого прошлого', questions: [
      { q: 'When we arrived, the film ___.', options: ['started', 'had started', 'has started'], a: 1, why: 'Фильм начался до нашего прихода: had started.' },
      { q: 'She ___ the report before the meeting began.', options: ['finished', 'has finished', 'had finished'], a: 2, why: 'Действие раньше другого действия в прошлом: had finished.' },
      { q: 'He told me he ___ that film before.', options: ['saw', 'had seen', 'has seen'], a: 1, why: 'В косвенной речи прошлое уходит ещё глубже: had seen.' },
      { q: 'By the time I woke up, everyone ___.', options: ['left', 'has left', 'had left'], a: 2, why: 'By the time + прошлое → had left (уже ушли).' },
      { q: 'I ___ never seen such a big dog before that day.', options: ['had', 'have', 'did'], a: 0, why: 'Before that day — точка в прошлом, значит had never seen.' },
      { q: 'The train ___ when we got to the station.', options: ['had already left', 'already left', 'has already left'], a: 0, why: 'Поезд ушёл раньше нашего прихода: had already left.' }
    ]},
    { id: 'mixed-conditionals', title: 'Смешанные условные', sub: 'прошлое и сейчас вместе', questions: [
      { q: 'If I had studied harder, I ___ a better job now.', options: ['would have', 'had', 'will have'], a: 0, why: 'Условие в прошлом, результат сейчас: would have a better job now.' },
      { q: 'If she weren\'t so shy, she ___ spoken at the meeting yesterday.', options: ['had', 'would have', 'would'], a: 1, why: 'Характер сейчас, результат в прошлом: would have spoken yesterday.' },
      { q: 'If I hadn\'t missed the flight, I ___ in Paris now.', options: ['would have been', 'would be', 'will be'], a: 1, why: 'Прошлое условие, сейчас результат: I would be in Paris now.' },
      { q: 'If he had been more careful, he ___ the vase.', options: ['wouldn\'t break', 'didn\'t break', 'wouldn\'t have broken'], a: 2, why: 'Чистое третье условное: wouldn\'t have broken the vase.' },
      { q: 'If you had told me earlier, I ___ you.', options: ['would help', 'helped', 'would have helped'], a: 2, why: 'Прошлое условие и прошлый результат: would have helped you.' },
      { q: 'If I ___ you, I would have said no.', options: ['was', 'were', 'had been'], a: 1, why: 'Совет о прошлом: if I were you, I would have said no.' }
    ]},
    { id: 'passive-voice', title: 'Пассивный залог', sub: 'действие важнее исполнителя', questions: [
      { q: 'This bridge ___ in 1990.', options: ['built', 'was built', 'is built'], a: 1, why: 'Прошлое + пассив: was built in 1990.' },
      { q: 'The letters ___ every morning.', options: ['are delivered', 'deliver', 'delivering'], a: 0, why: 'Регулярно и пассив: are delivered every morning.' },
      { q: 'English ___ all over the world.', options: ['speaks', 'is spoken', 'is speaking'], a: 1, why: 'Язык не сам говорит: is spoken all over the world.' },
      { q: 'The car ___ at the moment.', options: ['is repairing', 'repairs', 'is being repaired'], a: 2, why: 'Пассив в процессе: is being repaired (её сейчас ремонтируют).' },
      { q: 'The results ___ tomorrow.', options: ['will announce', 'will be announced', 'are announcing'], a: 1, why: 'Будущее + пассив: will be announced tomorrow.' },
      { q: 'The window ___ by the boys.', options: ['was broken', 'broke', 'has broke'], a: 0, why: 'Важно, что окно разбито: was broken by the boys.' }
    ]},
    { id: 'modals-deduction', title: 'Must, might, can\'t: догадка', sub: 'насколько я уверен', questions: [
      { q: 'He has been working all day — he ___ be tired.', options: ['must', 'can\'t', 'might not'], a: 0, why: 'Уверенный вывод: he must be tired («наверняка устал»).' },
      { q: 'She isn\'t answering. She ___ be out — I\'m not sure.', options: ['must', 'can\'t', 'might'], a: 2, why: 'Не уверен — might: she might be out.' },
      { q: 'That ___ be John\'s car — he doesn\'t have one.', options: ['must', 'can\'t', 'might'], a: 1, why: 'Уверен, что невозможно: that can\'t be John\'s car.' },
      { q: 'They ___ have left already; the lights are off.', options: ['must', 'can\'t', 'shouldn\'t'], a: 0, why: 'Догадка о прошлом: they must have left.' },
      { q: 'You ___ have seen him — he was in another city.', options: ['must', 'can\'t', 'might'], a: 1, why: 'Невозможное в прошлом: you can\'t have seen him.' },
      { q: 'It ___ rain later, so take an umbrella.', options: ['must', 'might', 'can\'t'], a: 1, why: 'Возможность в будущем: it might rain later.' }
    ]},
    { id: 'inversion', title: 'Инверсия', sub: 'никогда не видел я…', questions: [
      { q: 'Never ___ I seen such a beautiful place.', options: ['have', 'did', 'was'], a: 0, why: 'После Never — обратный порядок: never have I seen.' },
      { q: 'Rarely ___ such a good film.', options: ['we see', 'do we see', 'we do see'], a: 1, why: 'Rarely + do + подлежащее: rarely do we see such a film.' },
      { q: 'Not only ___ late, but he also forgot the papers.', options: ['he was', 'was he', 'he is'], a: 1, why: 'Not only в начале → инверсия: not only was he late.' },
      { q: 'Hardly ___ started when the phone rang.', options: ['had we', 'we had', 'we have'], a: 0, why: 'Hardly ... when с Past Perfect: hardly had we started.' },
      { q: 'So tired ___ that she fell asleep at once.', options: ['she was', 'was she', 'she is'], a: 1, why: 'So + прилагательное в начале → was she: so tired was she.' },
      { q: 'Little ___ about the plan.', options: ['he knew', 'did he know', 'knew he'], a: 1, why: 'Little в начале → did he know: little did he know.' }
    ]},
    { id: 'causative', title: 'Have / get something done', sub: 'мне делают, а не я', questions: [
      { q: 'I ___ my hair cut yesterday.', options: ['cut', 'had', 'have'], a: 1, why: 'Прошлое и услуга: I had my hair cut (меня подстригли).' },
      { q: 'She is ___ her kitchen painted.', options: ['get', 'got', 'getting'], a: 2, why: 'Процесс сейчас: she is getting her kitchen painted.' },
      { q: 'We need to ___ the car repaired.', options: ['make', 'get', 'do'], a: 1, why: 'Get + объект + третья форма: get the car repaired.' },
      { q: 'He ___ his windows cleaned every month.', options: ['makes', 'does', 'has'], a: 2, why: 'Регулярная услуга: he has his windows cleaned.' },
      { q: 'She got her passport ___ last week.', options: ['renew', 'renewed', 'renewing'], a: 1, why: 'После get something — третья форма: got her passport renewed.' },
      { q: 'How often do you ___ your suit cleaned?', options: ['have', 'make', 'take'], a: 0, why: 'Have something done: do you have your suit cleaned?' }
    ]},
    { id: 'linking-words', title: 'Связки в тексте', sub: 'although, despite, however', questions: [
      { q: '___ the rain, we went for a walk.', options: ['Despite', 'Although', 'However'], a: 0, why: 'Despite + существительное: despite the rain.' },
      { q: 'He was very tired. ___, he finished the work.', options: ['Although', 'However', 'Because'], a: 1, why: 'However — вводное «однако» с запятой.' },
      { q: '___ she was tired, she kept working.', options: ['Despite', 'Although', 'However'], a: 1, why: 'Although + целое предложение: although she was tired.' },
      { q: 'I stayed at home ___ I was feeling ill.', options: ['despite', 'so', 'because'], a: 2, why: 'Причина: because I was feeling ill.' },
      { q: '___ being rich, he is not happy.', options: ['Although', 'Despite', 'However'], a: 1, why: 'Despite + -ing: despite being rich.' },
      { q: 'It was raining; ___, we stayed inside.', options: ['although', 'therefore', 'despite'], a: 1, why: 'Следствие — therefore: поэтому мы остались дома.' }
    ]},
    { id: 'wish-if-only', title: 'Wish и If only', sub: 'жалею, хотел бы', questions: [
      { q: 'I wish I ___ more time.', options: ['have', 'had', 'would have'], a: 1, why: 'Сожаление о настоящем: I wish I had more time.' },
      { q: 'She wishes she ___ so rude yesterday.', options: ['wasn\'t', 'hadn\'t been', 'isn\'t'], a: 1, why: 'Сожаление о прошлом: she wishes she hadn\'t been so rude.' },
      { q: 'If only I ___ the answer!', options: ['know', 'knew', 'have known'], a: 1, why: 'If only + Past Simple о настоящем: if only I knew the answer!' },
      { q: 'I wish it ___ stop raining.', options: ['would', 'will', 'did'], a: 0, why: 'Желание изменения — would: I wish it would stop raining.' },
      { q: 'If only we ___ bought that house.', options: ['have', 'had', 'would'], a: 1, why: 'Сожаление о прошлом: if only we had bought that house.' },
      { q: 'I wish I ___ speak French.', options: ['can', 'could', 'will'], a: 1, why: 'О способности в настоящем: I wish I could speak French.' }
    ]},
    { id: 'relative-defining', title: 'Defining и non-defining', sub: 'запятые решают', questions: [
      { q: 'My brother, ___ lives in Canada, is a doctor.', options: ['that', 'who', 'which'], a: 1, why: 'После запятой that нельзя, о человеке — who: my brother, who lives in Canada.' },
      { q: 'The book ___ you lent me was great.', options: ['that', 'who', 'whose'], a: 0, why: 'Обязательная часть без запятых — that: the book that you lent me.' },
      { q: 'My car, ___ is ten years old, still runs well.', options: ['that', 'which', 'who'], a: 1, why: 'Non-defining о предмете — which, с запятыми.' },
      { q: 'The man ___ car was stolen called the police.', options: ['who', 'which', 'whose'], a: 2, why: 'Принадлежность в defining — whose: the man whose car was stolen.' },
      { q: 'The house ___ we live in is old.', options: ['who', 'whose', 'which'], a: 2, why: 'Дополнение после предлога — which: the house which we live in.' },
      { q: 'This is the reason ___ I called you.', options: ['which', 'why', 'who'], a: 1, why: 'The reason why — «причина, по которой».' }
    ]},
    { id: 'reported-speech-b2', title: 'Косвенная речь: продвинуто', sub: 'сдвиг времён и слов', questions: [
      { q: 'He said, «I will call you tomorrow.» → He said he ___ call me the next day.', options: ['will', 'would', 'should'], a: 1, why: 'Will → would, tomorrow → the next day.' },
      { q: 'She asked, «Where do you work?» → She asked where I ___.', options: ['work', 'worked', 'working'], a: 1, why: 'Вопрос в косвенной речи без do и со сдвигом: where I worked.' },
      { q: 'He said, «I bought this yesterday.» → He said he had bought it ___.', options: ['yesterday', 'the day before', 'tomorrow'], a: 1, why: 'Yesterday → the day before, bought → had bought.' },
      { q: 'She said, «I am tired now.» → She said she was tired ___.', options: ['now', 'then', 'today'], a: 1, why: 'Now в косвенной речи → then.' },
      { q: 'He asked, «Can you help me?» → He asked ___ I could help him.', options: ['if', 'that', 'what'], a: 0, why: 'Да/нет вопрос → if, can → could.' },
      { q: 'She said, «I may be late.» → She said she ___ be late.', options: ['may', 'might', 'must'], a: 1, why: 'May → might при сдвиге времён.' }
    ]},
    { id: 'gerund-infinitive-advanced', title: 'Герундий или инфинитив: сложные случаи', sub: 'stop, remember, be used to', questions: [
      { q: 'I stopped ___ because I was tired.', options: ['to run', 'running', 'run'], a: 1, why: 'Stop + -ing — прекратить действие: I stopped running.' },
      { q: 'We stopped ___ some petrol.', options: ['to buy', 'buying', 'buy'], a: 0, why: 'Stop + to — остановиться, чтобы сделать: stopped to buy petrol.' },
      { q: 'He is used to ___ in a big city.', options: ['live', 'living', 'have lived'], a: 1, why: 'Be used to + -ing — «привык»: is used to living in a big city.' },
      { q: 'I\'m looking forward to ___ you.', options: ['see', 'be seeing', 'seeing'], a: 2, why: 'Look forward to + -ing: looking forward to seeing you.' },
      { q: 'She made me ___ the room.', options: ['clean', 'to clean', 'cleaning'], a: 0, why: 'Make somebody do — без to: she made me clean the room.' },
      { q: 'Remember ___ the door when you leave.', options: ['locking', 'to lock', 'lock'], a: 1, why: 'Remember + to — не забыть сделать: remember to lock the door.' }
    ]}
  ];

  B2.forEach(t => { t.level = 'b2'; data.GRAMMAR.push(t); data.GRAMMAR_TOPIC[t.id] = t; });
})();

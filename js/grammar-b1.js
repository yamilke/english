/* Грамматика B1: 12 тем по 6 вопросов. */
(function () {
  'use strict';
  const E = (window.E = window.E || {});
  const data = (E.data = E.data || {});

  const B1 = [
    { id: 'present-perfect', title: 'Present Perfect', sub: 'если важно сейчас', questions: [
      { q: 'I ___ my keys.', options: ['lose', 'lost', 'have lost'], a: 2, why: 'Результат важен сейчас: someone has lost the keys — I have lost my keys.' },
      { q: 'She ___ her homework already.', options: ['has finished', 'finished', 'have finished'], a: 0, why: 'She → has + третья форма: she has finished (already ставим перед глаголом).' },
      { q: 'They ___ to Italy three times.', options: ['went', 'have been', 'have gone'], a: 1, why: 'Опыт в жизни, без даты: have been to Italy three times («бывали»).' },
      { q: '___ you ever eaten sushi?', options: ['Are', 'Have', 'Did'], a: 1, why: 'С ever нужен Present Perfect: Have you ever eaten sushi?' },
      { q: 'He ___ here since 2019.', options: ['works', 'worked', 'has worked'], a: 2, why: 'Since 2019 и продолжается сейчас: has worked here since 2019.' },
      { q: 'We ___ our dinner yet.', options: ['didn\'t finish', 'don\'t finish', 'haven\'t finished'], a: 2, why: 'Yet требует Present Perfect: we haven\'t finished yet («ещё не закончили»).' }
    ]},
    { id: 'present-perfect-vs-past', title: 'Present Perfect и Past Simple', sub: 'когда и как давно', questions: [
      { q: 'I ___ my keys yesterday.', options: ['have lost', 'lost', 'lose'], a: 1, why: 'Есть точное время yesterday — только Past Simple: I lost my keys yesterday.' },
      { q: 'She ___ in London in 2015.', options: ['has lived', 'lived', 'lives'], a: 1, why: 'Год в прошлом (in 2015) → Past Simple: she lived in London.' },
      { q: 'I ___ this film twice.', options: ['have saw', 'saw', 'have seen'], a: 2, why: 'Опыт без точной даты — Present Perfect: I have seen this film twice.' },
      { q: 'When ___ you buy that car?', options: ['did', 'have', 'are'], a: 0, why: 'Вопрос с When — про прошлое: When did you buy that car?' },
      { q: 'He ___ to school since Monday.', options: ['didn\'t come', 'isn\'t', 'hasn\'t been'], a: 2, why: 'Since Monday и связь с сейчас: he hasn\'t been to school since Monday.' },
      { q: 'We ___ each other for ten years.', options: ['know', 'have known', 'knew'], a: 1, why: 'For ten years и знакомы до сих пор: we have known each other for ten years.' }
    ]},
    { id: 'past-continuous', title: 'Past Continuous', sub: 'процесс в прошлом', questions: [
      { q: 'I ___ TV when you called.', options: ['watched', 'was watching', 'have watched'], a: 1, why: 'Долгий процесс, который прервали: I was watching TV when you called.' },
      { q: 'They ___ football at five o\'clock.', options: ['were playing', 'played', 'play'], a: 0, why: 'They → were + -ing: they were playing football at five.' },
      { q: 'While I ___ dinner, the lights went out.', options: ['cooked', 'have cooked', 'was cooking'], a: 2, why: 'While + длительное действие: while I was cooking dinner.' },
      { q: 'What ___ you doing at eight?', options: ['did', 'were', 'was'], a: 1, why: 'You → were: What were you doing at eight?' },
      { q: 'She ___ when the phone rang.', options: ['slept', 'has slept', 'was sleeping'], a: 2, why: 'Фон в прошлом: she was sleeping when the phone rang.' },
      { q: 'They ___ while we were working.', options: ['talked', 'were talking', 'have talked'], a: 1, why: 'Два одновременных процесса: they were talking while we were working.' }
    ]},
    { id: 'used-to', title: 'Used to: раньше бывало', sub: 'раньше было, теперь нет', questions: [
      { q: 'I ___ play tennis when I was a child.', options: ['use to', 'used to', 'am used to'], a: 1, why: 'Привычка в прошлом: I used to play tennis (с -d в утверждении).' },
      { q: 'She ___ like coffee, but now she does.', options: ['didn\'t use to', 'didn\'t used to', 'doesn\'t use to'], a: 0, why: 'После didn\'t — use to без -d: she didn\'t use to like coffee.' },
      { q: '___ you use to live in Paris?', options: ['Do', 'Did', 'Were'], a: 1, why: 'Вопрос в прошлом: Did you use to live in Paris?' },
      { q: 'There ___ be a shop here.', options: ['is used to', 'use to', 'used to'], a: 2, why: 'Раньше был магазин: there used to be a shop here.' },
      { q: 'I ___ getting up early now.', options: ['used to', 'am used to', 'use to'], a: 1, why: 'Be used to + -ing — «привык»: I am used to getting up early.' },
      { q: 'We ___ smoke, but we stopped.', options: ['use to', 'were used to', 'used to'], a: 2, why: 'Раньше курили: we used to smoke, but we stopped.' }
    ]},
    { id: 'conditionals-1', title: 'First Conditional: если…, то…', sub: 'реальное будущее', questions: [
      { q: 'If it ___ tomorrow, we will stay at home.', options: ['rains', 'will rain', 'rained'], a: 0, why: 'После if — Present Simple: if it rains, we will stay at home.' },
      { q: 'If you ___ hard, you will pass the exam.', options: ['will study', 'study', 'studied'], a: 1, why: 'If + Present Simple, потом will: if you study hard, you will pass.' },
      { q: 'She will call you if she ___ help.', options: ['will need', 'needs', 'needed'], a: 1, why: 'Will только в главной части: she will call if she needs help.' },
      { q: 'I ___ you if I find the book.', options: ['will tell', 'tell', 'told'], a: 0, why: 'Главная часть с will: I will tell you if I find the book.' },
      { q: 'If you don\'t hurry, you ___ the train.', options: ['miss', 'will miss', 'missed'], a: 1, why: 'Результат в будущем: you will miss the train.' },
      { q: 'Unless you ___ now, you will be late.', options: ['will leave', 'left', 'leave'], a: 2, why: 'Unless = if not, после него Present Simple: unless you leave now.' }
    ]},
    { id: 'conditionals-2', title: 'Second Conditional: если бы…', sub: 'нереальное сейчас', questions: [
      { q: 'If I ___ rich, I would travel the world.', options: ['am', 'were', 'will be'], a: 1, why: 'Нереальное настоящее: if I were rich, I would travel.' },
      { q: 'If he ___ more, he would pass.', options: ['studied', 'studies', 'will study'], a: 0, why: 'If + Past Simple, would в главной: if he studied more.' },
      { q: 'What ___ you do if you won the lottery?', options: ['will', 'would', 'do'], a: 1, why: 'Фантазия: What would you do if you won?' },
      { q: 'I would help you if I ___ time.', options: ['have', 'will have', 'had'], a: 2, why: 'Вторая часть тоже в прошлом: if I had time.' },
      { q: 'If she ___ harder, she could get the job.', options: ['tries', 'will try', 'tried'], a: 2, why: 'Could + if + Past Simple: if she tried harder, she could get it.' },
      { q: 'If I were you, I ___ apologize.', options: ['will', 'would', 'am'], a: 1, why: 'Совет: if I were you, I would apologize.' }
    ]},
    { id: 'relative-clauses', title: 'Who, which, that', sub: 'который, кто, чей', questions: [
      { q: 'The man ___ lives next door is a doctor.', options: ['which', 'who', 'whose'], a: 1, why: 'О человеке-подлежащем — who: the man who lives next door.' },
      { q: 'This is the book ___ I told you about.', options: ['who', 'whose', 'which'], a: 2, why: 'О предмете — which (или that): the book which I told you about.' },
      { q: 'I have a friend ___ father is a pilot.', options: ['who', 'which', 'whose'], a: 2, why: 'Принадлежность — whose: a friend whose father is a pilot.' },
      { q: 'The house ___ we bought is very old.', options: ['who', 'that', 'whose'], a: 1, why: 'That подходит для предметов: the house that we bought.' },
      { q: 'Do you know the woman ___ is talking to Tom?', options: ['which', 'whose', 'who'], a: 2, why: 'Человек-подлежащее — who: the woman who is talking.' },
      { q: 'The film ___ we watched was boring.', options: ['who', 'whose', 'that'], a: 2, why: 'О фильме — that (или which): the film that we watched.' }
    ]},
    { id: 'question-tags', title: 'Хвостики вопросов', sub: '…, не так ли?', questions: [
      { q: 'You are tired, ___?', options: ['are you', 'aren\'t you', 'don\'t you'], a: 1, why: 'Утверждение с are → хвост отрицательный: aren\'t you?' },
      { q: 'She doesn\'t like fish, ___?', options: ['does she', 'doesn\'t she', 'is she'], a: 0, why: 'Отрицание → хвост положительный: doesn\'t like → does she?' },
      { q: 'They went home, ___?', options: ['did they', 'do they', 'didn\'t they'], a: 2, why: 'Went — прошлое, хвост с didn\'t: they went home, didn\'t they?' },
      { q: 'He can swim, ___?', options: ['can he', 'doesn\'t he', 'can\'t he'], a: 2, why: 'Модальный can повторяем: he can swim, can\'t he?' },
      { q: 'Let\'s go out, ___?', options: ['shall we', 'will we', 'do we'], a: 0, why: 'После let\'s хвост всегда shall we?' },
      { q: 'You have seen this film, ___?', options: ['have you', 'haven\'t you', 'did you'], a: 1, why: 'Have seen → хвост haven\'t you?' }
    ]},
    { id: 'so-such', title: 'So, such, enough', sub: 'такой, настолько, достаточно', questions: [
      { q: 'The film was ___ boring that I fell asleep.', options: ['so', 'such', 'too'], a: 0, why: 'So + прилагательное: so boring that I fell asleep.' },
      { q: 'It was ___ a good day that we went to the beach.', options: ['so', 'such', 'very'], a: 1, why: 'Such + a + прилагательное + существительное: such a good day.' },
      { q: 'He is ___ tired to work.', options: ['so', 'such', 'too'], a: 2, why: 'Too + прилагательное + to: he is too tired to work.' },
      { q: 'She has ___ many friends that she never feels lonely.', options: ['such', 'so', 'too'], a: 1, why: 'Перед many/much/few/little — so: so many friends.' },
      { q: 'The room isn\'t big ___ for three people.', options: ['enough', 'too', 'so'], a: 0, why: 'Прилагательное + enough: big enough for three people.' },
      { q: 'It was ___ nice weather that we stayed outside.', options: ['so', 'such', 'too'], a: 1, why: 'Such + неисчисляемое: such nice weather (без a).' }
    ]},
    { id: 'reported-speech', title: 'Косвенная речь', sub: 'он сказал, что…', questions: [
      { q: 'He said that he ___ tired.', options: ['is', 'was', 'be'], a: 1, why: 'После said время сдвигается: is → was.' },
      { q: 'She told me she ___ come later.', options: ['will', 'would', 'can'], a: 1, why: 'Will → would: she told me she would come later.' },
      { q: 'He asked me ___ I liked coffee.', options: ['if', 'that', 'what'], a: 0, why: 'Общий вопрос в косвенной речи — if: he asked me if I liked coffee.' },
      { q: 'She asked me where I ___.', options: ['live', 'living', 'lived'], a: 2, why: 'Сдвиг времени: where do you live → where I lived.' },
      { q: 'They said they ___ finished the work.', options: ['have', 'had', 'has'], a: 1, why: 'Present Perfect → Past Perfect: they had finished.' },
      { q: 'He told me ___ wait for him.', options: ['for', 'to', 'that'], a: 1, why: 'Tell somebody to do: he told me to wait for him.' }
    ]},
    { id: 'gerund-infinitive', title: 'Герундий и инфинитив', sub: '-ing или to', questions: [
      { q: 'I enjoy ___ to music.', options: ['listen', 'listening', 'to listen'], a: 1, why: 'Enjoy + -ing: I enjoy listening to music.' },
      { q: 'She wants ___ a doctor.', options: ['be', 'being', 'to be'], a: 2, why: 'Want + to: she wants to be a doctor.' },
      { q: 'We decided ___ home early.', options: ['go', 'to go', 'going'], a: 1, why: 'Decide + to: we decided to go home early.' },
      { q: 'He is good at ___ chess.', options: ['play', 'to play', 'playing'], a: 2, why: 'После предлога — -ing: good at playing chess.' },
      { q: 'They finished ___ the report.', options: ['write', 'to write', 'writing'], a: 2, why: 'Finish + -ing: they finished writing the report.' },
      { q: 'I would like ___ you.', options: ['see', 'seeing', 'to see'], a: 2, why: 'Would like + to: I would like to see you.' }
    ]},
    { id: 'adverbs-degree', title: 'Quite, rather, fairly', sub: 'насколько сильно', questions: [
      { q: 'He is ___ a good teacher.', options: ['quite', 'fairly', 'too'], a: 0, why: 'Quite + a + прилагательное: quite a good teacher.' },
      { q: 'It was ___ a boring film.', options: ['rather', 'fairly', 'so'], a: 0, why: 'Rather a boring film — «довольно скучный», с оттенком неодобрения.' },
      { q: 'The soup is ___ too hot for me.', options: ['fairly', 'rather', 'quite a'], a: 1, why: 'Rather можно ставить перед too: rather too hot; fairly — нельзя.' },
      { q: 'This book is ___ easier than the last one.', options: ['fairly', 'quite', 'rather'], a: 2, why: 'Перед сравнительной степенью — rather: rather easier; quite и fairly — нет.' },
      { q: 'The film was ___ good, but not excellent.', options: ['fairly', 'too', 'such'], a: 0, why: 'Fairly — «довольно, но не очень»: fairly good, but not excellent.' },
      { q: 'There were ___ a lot of people at the party.', options: ['fairly', 'quite', 'too'], a: 1, why: 'Quite a lot of people — «довольно много»; fairly a lot — неверный порядок.' }
    ]}
  ];

  B1.forEach(t => { t.level = 'b1'; data.GRAMMAR.push(t); data.GRAMMAR_TOPIC[t.id] = t; });
})();

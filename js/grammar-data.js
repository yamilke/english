/* Грамматика: темы по уровням, по 6 вопросов с объяснениями.
   Уровни: a1 (0 → A1), a2 (A1 → A2). Дальше — отдельные файлы grammar-b1…c2.
   Формат: { id, level, title, sub, questions: [{ q, options, a, why }] }.
   Вопрос содержит ___, options — три варианта, a — индекс верного, why — объяснение. */
(function () {
  'use strict';
  const E = (window.E = window.E || {});
  const data = (E.data = E.data || {});

  const A1 = [
    { id: 'to-be', title: 'To be: am, is, are', sub: 'я есть, ты есть, он есть', questions: [
      { q: 'I ___ a student.', options: ['am', 'is', 'are'], a: 0, why: 'С I всегда am: I am a student.' },
      { q: 'She ___ my teacher.', options: ['am', 'is', 'are'], a: 1, why: 'He / she / it → is: she is my teacher.' },
      { q: 'They ___ at home now.', options: ['am', 'is', 'are'], a: 2, why: 'We / you / they → are: they are at home.' },
      { q: '___ you tired?', options: ['Am', 'Is', 'Are'], a: 2, why: 'Вопрос: Are you tired? С you — are.' },
      { q: 'He ___ not here.', options: ['is', 'are', 'am'], a: 0, why: 'Отрицание: he is not (isn\'t) here.' },
      { q: 'We ___ from Russia.', options: ['am', 'are', 'is'], a: 1, why: 'We → are: we are from Russia.' }
    ]},
    { id: 'pronouns', title: 'Местоимения', sub: 'I, my, me, your…', questions: [
      { q: 'This is my sister. ___ name is Anna.', options: ['His', 'Her', 'Their'], a: 1, why: 'Sister — она: her name.' },
      { q: 'I have a dog. ___ name is Rex.', options: ["It's", 'Its', 'His'], a: 1, why: 'Its — притяжательное «его/её» для предметов и животных.' },
      { q: 'These are my friends. ___ names are Tom and Bob.', options: ['His', 'Her', 'Their'], a: 2, why: 'Друзья — они: their names.' },
      { q: 'Can you help ___?', options: ['I', 'me', 'my'], a: 1, why: 'После глагола — me (объектное местоимение).' },
      { q: '___ is my brother.', options: ['He', 'Him', 'His'], a: 0, why: 'Подлежащее — he.' },
      { q: 'We like ___ teacher.', options: ['we', 'us', 'our'], a: 2, why: 'Перед существительным — our teacher.' }
    ]},
    { id: 'this-that', title: 'This, that, these, those', sub: 'это, то, эти, те', questions: [
      { q: '___ is my book. (рядом)', options: ['This', 'These', 'Those'], a: 0, why: 'Один предмет рядом — this.' },
      { q: '___ are my friends. (рядом)', options: ['This', 'These', 'Those'], a: 1, why: 'Несколько предметов рядом — these.' },
      { q: '___ is my car. (вон там)', options: ['This', 'That', 'These'], a: 1, why: 'Один предмет далеко — that.' },
      { q: '___ are my shoes. (вон там)', options: ['This', 'These', 'Those'], a: 2, why: 'Несколько предметов далеко — those.' },
      { q: 'What is ___? — It is a pen. (рядом)', options: ['this', 'these', 'those'], a: 0, why: 'Один предмет рядом: What is this?' },
      { q: '___ apples are very sweet. (вон те)', options: ['This', 'That', 'Those'], a: 2, why: 'Apples — множественное число и далеко: those.' }
    ]},
    { id: 'articles', title: 'Артикли', sub: 'a, an или the', questions: [
      { q: 'I need ___ umbrella.', options: ['a', 'an', 'the'], a: 1, why: 'An — перед гласным звуком: an umbrella.' },
      { q: 'She is ___ teacher.', options: ['a', 'an', 'the'], a: 0, why: 'О профессии: she is a teacher.' },
      { q: '___ sun is bright today.', options: ['A', 'An', 'The'], a: 2, why: 'Солнце одно — the sun.' },
      { q: 'I have ___ apple and ___ banana.', options: ['an, a', 'a, an', 'the, the'], a: 0, why: 'an apple (гласный), a banana (согласный).' },
      { q: 'He plays ___ guitar.', options: ['a', 'an', 'the'], a: 2, why: 'С музыкальными инструментами: play the guitar.' },
      { q: 'There is ___ cat on the sofa.', options: ['a', 'an', 'the'], a: 0, why: 'Первое упоминание: a cat.' }
    ]},
    { id: 'there-is', title: 'There is / There are', sub: 'есть, находится', questions: [
      { q: '___ a cat on the sofa.', options: ['There is', 'There are', 'It is'], a: 0, why: 'Один предмет — there is.' },
      { q: '___ two chairs in the room.', options: ['There is', 'There are', 'They are'], a: 1, why: 'Несколько предметов — there are.' },
      { q: '___ any milk in the fridge?', options: ['Is there', 'Are there', 'There is'], a: 0, why: 'Вопрос с неисчисляемым: Is there any milk?' },
      { q: '___ many people in the park.', options: ['There is', 'There are', 'It is'], a: 1, why: 'Many people — множественное число: there are.' },
      { q: '___ a problem with my phone.', options: ['There is', 'There are', 'There have'], a: 0, why: 'A problem — один предмет: there is.' },
      { q: 'How many rooms ___ in your flat?', options: ['is there', 'are there', 'there are'], a: 1, why: 'Вопрос с many: How many rooms are there?' }
    ]},
    { id: 'plurals', title: 'Множественное число', sub: 'один — много', questions: [
      { q: 'One child, two ___.', options: ['childs', 'children', 'childes'], a: 1, why: 'Child → children (исключение).' },
      { q: 'One woman, three ___.', options: ['womans', 'women', 'womens'], a: 1, why: 'Woman → women (исключение).' },
      { q: 'One box, two ___.', options: ['boxs', 'boxes', 'box'], a: 1, why: 'После -x добавляем -es: boxes.' },
      { q: 'One city, two ___.', options: ['citys', 'cities', 'cityes'], a: 1, why: 'Согласная + y → -ies: cities.' },
      { q: 'One foot, two ___.', options: ['foots', 'feet', 'feets'], a: 1, why: 'Foot → feet (исключение).' },
      { q: 'One book, two ___.', options: ['book', 'books', 'bookes'], a: 1, why: 'Обычное слово: book → books.' }
    ]},
    { id: 'present-simple', title: 'Present Simple', sub: 'что происходит обычно', questions: [
      { q: 'She ___ to work by bus every day.', options: ['go', 'goes', 'going'], a: 1, why: 'He / she / it → глагол с -s: she goes.' },
      { q: 'They ___ coffee in the morning.', options: ['drink', 'drinks', 'drinking'], a: 0, why: 'С they / we / I глагол без -s: they drink.' },
      { q: '___ you like fish?', options: ['Do', 'Does', 'Are'], a: 0, why: 'Вопрос с you / we / they начинается с Do.' },
      { q: "He ___ like tea.", options: ["don't", "doesn't", "isn't"], a: 1, why: 'Отрицание с he / she / it: doesn\'t + глагол.' },
      { q: 'My sister ___ TV every evening.', options: ['watch', 'watches', 'watching'], a: 1, why: 'My sister = she → watches (окончание -es после ch).' },
      { q: 'We ___ to the park on Sundays.', options: ['go', 'goes', 'going'], a: 0, why: 'С we глагол без окончания: we go.' }
    ]},
    { id: 'have-got', title: 'Have got: у меня есть', sub: 'есть, имею', questions: [
      { q: 'I ___ a big family.', options: ['have got', 'has got', 'am got'], a: 0, why: 'I / you / we / they → have got.' },
      { q: 'She ___ a new phone.', options: ['have got', 'has got', 'is got'], a: 1, why: 'He / she / it → has got.' },
      { q: '___ you got a pen?', options: ['Have', 'Has', 'Are'], a: 0, why: 'Вопрос с you: Have you got…?' },
      { q: "He ___ got any brothers.", options: ["haven't", "hasn't", "isn't"], a: 1, why: 'С he отрицание hasn\'t got.' },
      { q: 'We ___ got a cat and a dog.', options: ['has', 'have', 'are'], a: 1, why: 'We → have got.' },
      { q: '___ she got a car?', options: ['Has', 'Have', 'Is'], a: 0, why: 'Вопрос с she: Has she got…?' }
    ]},
    { id: 'can', title: 'Can: умею и можно', sub: 'can, can\'t, can you…', questions: [
      { q: 'I ___ swim very well.', options: ['can', 'can to', 'cans'], a: 0, why: 'После can — глагол без to: can swim.' },
      { q: 'She ___ play the piano.', options: ['cans', 'can', 'can to'], a: 1, why: 'Can не меняется по лицам: she can play.' },
      { q: '___ you help me, please?', options: ['Can', 'Do', 'Are'], a: 0, why: 'Просьба: Can you help me?' },
      { q: 'He ___ drive a car. (не умеет)', options: ["don't can", "can't", 'not can'], a: 1, why: 'Отрицание — can\'t (cannot).' },
      { q: 'You ___ take my pen. (можно)', options: ['can to', 'can', 'are can'], a: 1, why: 'Разрешение: you can take.' },
      { q: '___ she speak English?', options: ['Can', 'Does', 'Is'], a: 0, why: 'Вопрос об умении: Can she speak English?' }
    ]},
    { id: 'prepositions', title: 'Предлоги', sub: 'in, on, at', questions: [
      { q: "I get up ___ seven o'clock.", options: ['in', 'on', 'at'], a: 2, why: 'At — с точным временем: at seven.' },
      { q: 'We meet ___ Monday.', options: ['in', 'on', 'at'], a: 1, why: 'On — с днями недели: on Monday.' },
      { q: 'My birthday is ___ May.', options: ['in', 'on', 'at'], a: 0, why: 'In — с месяцами: in May.' },
      { q: 'The book is ___ the table.', options: ['in', 'on', 'at'], a: 1, why: 'На поверхности — on the table.' },
      { q: 'She lives ___ London.', options: ['in', 'on', 'at'], a: 0, why: 'В городе — in London.' },
      { q: 'See you ___ the evening.', options: ['in', 'on', 'at'], a: 0, why: 'In the morning / in the evening.' }
    ]},
    { id: 'questions', title: 'Вопросы', sub: 'what, where, when, who…', questions: [
      { q: '___ is your name?', options: ['What', 'Who', 'Where'], a: 0, why: 'What is your name? — «Как тебя зовут?»' },
      { q: '___ do you live?', options: ['Where', 'What', 'When'], a: 0, why: 'Where — где.' },
      { q: '___ old are you?', options: ['How', 'What', 'Who'], a: 0, why: 'How old are you? — «Сколько тебе лет?»' },
      { q: '___ is that man?', options: ['Who', 'Where', 'When'], a: 0, why: 'Who — кто.' },
      { q: '___ do you get up?', options: ['When', 'What', 'Who'], a: 0, why: 'When — когда.' },
      { q: '___ are you sad?', options: ['Why', 'Who', 'Where'], a: 0, why: 'Why — почему.' }
    ]}
  ];

  const A2 = [
    { id: 'present-continuous', title: 'Present Continuous', sub: 'что происходит прямо сейчас', questions: [
      { q: 'I ___ reading a book now.', options: ['am', 'is', 'are'], a: 0, why: 'I → am + глагол с -ing.' },
      { q: 'She ___ cooking dinner.', options: ['am', 'is', 'are'], a: 1, why: 'She → is + cooking.' },
      { q: 'They ___ playing football.', options: ['am', 'is', 'are'], a: 2, why: 'They → are + playing.' },
      { q: 'Look! It ___ raining.', options: ['is', 'are', 'be'], a: 0, why: 'It → is. «Look!» — сигнал, что действие идёт сейчас.' },
      { q: 'What ___ you doing?', options: ['are', 'is', 'do'], a: 0, why: 'Вопрос: what are you doing?' },
      { q: 'He is ___ a shower.', options: ['take', 'takes', 'taking'], a: 2, why: 'После is нужна форма -ing: is taking.' }
    ]},
    { id: 'past-simple', title: 'Past Simple', sub: 'что было в прошлом', questions: [
      { q: 'I ___ to the cinema yesterday.', options: ['go', 'went', 'going'], a: 1, why: 'Past Simple от go — went.' },
      { q: 'She ___ a new dress last week.', options: ['buy', 'bought', 'buys'], a: 1, why: 'Past Simple от buy — bought.' },
      { q: 'They ___ at home last night.', options: ['was', 'were', 'are'], a: 1, why: 'They → were.' },
      { q: '___ you see him yesterday?', options: ['Do', 'Did', 'Does'], a: 1, why: 'Вопрос о прошлом: Did you see…?' },
      { q: "We ___ watch TV last night.", options: ["don't", "didn't", "doesn't"], a: 1, why: 'Отрицание в прошлом: didn\'t + глагол.' },
      { q: 'He ___ breakfast at eight.', options: ['eat', 'ate', 'eaten'], a: 1, why: 'Past Simple от eat — ate.' }
    ]},
    { id: 'future', title: 'Будущее время', sub: 'will и going to', questions: [
      { q: 'I ___ help you tomorrow.', options: ['will', 'am', 'was'], a: 0, why: 'Решение или обещание: will help.' },
      { q: 'Look at the clouds! It ___ rain.', options: ['is going to', 'will', 'was'], a: 0, why: 'Предсказание по признакам: is going to rain.' },
      { q: 'She ___ visit her grandmother next week.', options: ['will', 'was', 'did'], a: 0, why: 'Будущее: will visit.' },
      { q: 'We are ___ to travel in summer.', options: ['go', 'going', 'went'], a: 1, why: 'Конструкция: be going to + глагол.' },
      { q: '___ you come to my party?', options: ['Will', 'Do', 'Did'], a: 0, why: 'Вопрос о будущем: Will you come…?' },
      { q: 'They ___ buy a new car next year.', options: ['will', 'was', 'are'], a: 0, why: 'Next year — будущее: will buy.' }
    ]},
    { id: 'quantifiers', title: 'Some, any, much, many', sub: 'сколько и какие', questions: [
      { q: 'I have ___ apples.', options: ['some', 'any', 'a'], a: 0, why: 'Some — в утвердительных предложениях.' },
      { q: 'Do you have ___ milk?', options: ['some', 'any', 'a'], a: 1, why: 'Any — в вопросах и отрицаниях.' },
      { q: 'How ___ money do you need?', options: ['many', 'much', 'a'], a: 1, why: 'Money не считается — how much.' },
      { q: 'How ___ books are on the table?', options: ['many', 'much', 'some'], a: 0, why: 'Books считаются — how many.' },
      { q: "There isn't ___ bread.", options: ['some', 'any', 'many'], a: 1, why: 'Отрицание: not any bread.' },
      { q: 'There ___ some water in the glass.', options: ['is', 'are', 'have'], a: 0, why: 'Water — неисчисляемое: there is.' }
    ]},
    { id: 'countable', title: 'Исчисляемые и неисчисляемые', sub: 'можно посчитать или нет', questions: [
      { q: 'I need some ___.', options: ['water', 'apple', 'egg'], a: 0, why: 'Water не считается: some water.' },
      { q: 'There are three ___ on the table.', options: ['apples', 'milk', 'bread'], a: 0, why: 'Apples считаются, поэтому их может быть три.' },
      { q: 'How ___ bread do we have?', options: ['much', 'many', 'few'], a: 0, why: 'Bread не считается — how much.' },
      { q: 'How ___ eggs are there?', options: ['much', 'many', 'a lot'], a: 1, why: 'Eggs считаются — how many.' },
      { q: 'Can I have ___ information, please?', options: ['some', 'a', 'many'], a: 0, why: 'Information не считается и не имеет артикля a.' },
      { q: 'She bought two ___ of milk.', options: ['bottles', 'bottle', 'a bottle'], a: 0, why: 'Неисчисляемое считают через ёмкость: two bottles of milk.' }
    ]},
    { id: 'comparisons', title: 'Сравнения', sub: 'больше, лучше, самый', questions: [
      { q: 'This book is ___ than that one.', options: ['interesting', 'more interesting', 'most interesting'], a: 1, why: 'Длинное прилагательное: more interesting than.' },
      { q: 'My car is ___ than yours.', options: ['fast', 'faster', 'fastest'], a: 1, why: 'Короткое прилагательное: fast → faster than.' },
      { q: 'She is the ___ student in the class.', options: ['good', 'better', 'best'], a: 2, why: 'Превосходная степень: the best.' },
      { q: 'Today is ___ than yesterday.', options: ['cold', 'colder', 'coldest'], a: 1, why: 'Сравнение: colder than.' },
      { q: 'This is the ___ film I have seen.', options: ['bad', 'worse', 'worst'], a: 2, why: 'Bad → worse → the worst.' },
      { q: 'My bag is ___ than yours.', options: ['heavy', 'heavier', 'heaviest'], a: 1, why: 'Тяжёлый: heavy → heavier (y → i).' }
    ]},
    { id: 'modals', title: 'Should, must, have to', sub: 'совет, правило, обязанность', questions: [
      { q: 'You look tired. You ___ go to bed.', options: ['should', 'must', 'have to'], a: 0, why: 'Совет — should.' },
      { q: 'I ___ wear a uniform at work. It is the rule.', options: ['should', 'have to', 'can'], a: 1, why: 'Правило, обязанность — have to.' },
      { q: 'You ___ smoke here. It is forbidden.', options: ['must not', 'must', 'should'], a: 0, why: 'Строгий запрет — must not (mustn\'t).' },
      { q: 'She ___ study harder. (совет)', options: ['must', 'should', 'has to'], a: 1, why: 'Совет: she should study.' },
      { q: 'He ___ get up early — his train is at six.', options: ['has to', 'should', 'can'], a: 0, why: 'He → has to (не have to).' },
      { q: 'You ___ drink water when it is hot. (совет)', options: ['must', 'should', 'have to'], a: 1, why: 'Мягкий совет — should.' }
    ]},
    { id: 'too-enough', title: 'Too и enough', sub: 'слишком и достаточно', questions: [
      { q: 'This coffee is ___ hot.', options: ['too', 'enough', 'very much'], a: 0, why: 'Too — «слишком»: too hot.' },
      { q: 'He is not old ___ to drive.', options: ['too', 'enough', 'much'], a: 1, why: 'Enough стоит после прилагательного: old enough.' },
      { q: 'The bag is ___ heavy for me.', options: ['too', 'enough', 'so'], a: 0, why: 'Too heavy — слишком тяжёлый.' },
      { q: 'We have ___ time to finish.', options: ['too', 'enough', 'many'], a: 1, why: 'Enough time — достаточно времени.' },
      { q: 'It is ___ cold to walk.', options: ['too', 'enough', 'a lot'], a: 0, why: 'Too cold to walk — слишком холодно, чтобы идти.' },
      { q: 'She speaks ___ fast for me.', options: ['too', 'enough', 'very'], a: 0, why: 'Too fast — слишком быстро.' }
    ]},
    { id: 'conjunctions', title: 'Союзы: and, but, because, so', sub: 'и, но, потому что, поэтому', questions: [
      { q: 'I like tea ___ my brother likes coffee.', options: ['and', 'but', 'because'], a: 1, why: 'Противопоставление — but.' },
      { q: 'I stayed home ___ I was ill.', options: ['and', 'but', 'because'], a: 2, why: 'Причина — because.' },
      { q: 'She is tired ___ happy.', options: ['and', 'but', 'because'], a: 0, why: 'Соединение — and.' },
      { q: 'He did not come ___ he had no time.', options: ['because', 'but', 'and'], a: 0, why: 'Причина: he did not come because…' },
      { q: 'It was late, ___ we went home.', options: ['so', 'but', 'because'], a: 0, why: 'Следствие — so («поэтому»).' },
      { q: 'I wanted to buy it, ___ it was too expensive.', options: ['and', 'but', 'so'], a: 1, why: 'Противопоставление — but.' }
    ]},
    { id: 'how-often', title: 'How often и частота', sub: 'как часто', questions: [
      { q: '___ do you go to the gym?', options: ['How often', 'How much', 'How long'], a: 0, why: 'How often — как часто.' },
      { q: 'I ___ drink coffee in the evening.', options: ['never', 'always', 'often'], a: 0, why: 'Never — никогда.' },
      { q: 'She ___ gets up at six.', options: ['never', 'usually', 'sometimes'], a: 1, why: 'Usually — обычно.' },
      { q: 'We go to the cinema ___ a month.', options: ['once', 'one', 'first'], a: 0, why: 'Once a month — раз в месяц.' },
      { q: 'He is ___ late for work.', options: ['always', 'never', 'rarely'], a: 0, why: 'Always — всегда.' },
      { q: '___ do you see your parents? — Every week.', options: ['How often', 'How many', 'How far'], a: 0, why: 'Ответ «каждую неделю» отвечает на how often.' }
    ]},
    { id: 'would-like', title: 'Would like to / want to', sub: 'хочу и хотел бы', questions: [
      { q: 'I ___ a cup of tea, please.', options: ['would like', 'want', 'like'], a: 0, why: 'Вежливая просьба — would like (I\'d like).' },
      { q: 'She ___ to go home.', options: ['want', 'wants', 'wanting'], a: 1, why: 'She → wants (окончание -s).' },
      { q: 'We ___ to visit London next year.', options: ['like', 'would like', 'wanting'], a: 1, why: 'Would like to + глагол.' },
      { q: '___ you like some coffee?', options: ['Would', 'Do', 'Are'], a: 0, why: 'Предложение: Would you like some coffee?' },
      { q: 'I ___ to learn English.', options: ['want', 'would', 'wants'], a: 0, why: 'I want to learn — «я хочу учиться».' },
      { q: 'He ___ like to see the menu.', options: ['wants', 'would', 'want'], a: 1, why: 'He would like (He\'d like) — вежливо.' }
    ]}
  ];

  data.GRAMMAR = [];
  A1.forEach(t => { t.level = 'a1'; data.GRAMMAR.push(t); });
  A2.forEach(t => { t.level = 'a2'; data.GRAMMAR.push(t); });

  data.GRAMMAR_TOPIC = {};
  data.GRAMMAR.forEach(t => { data.GRAMMAR_TOPIC[t.id] = t; });
})();

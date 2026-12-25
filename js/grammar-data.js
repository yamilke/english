/* Грамматика A1–A2: 11 тем по 6 вопросов с объяснениями.
   Формат: { q: вопрос, options: [...], a: индекс верного, why: объяснение }. */
(function () {
  'use strict';
  const E = (window.E = window.E || {});
  const data = (E.data = E.data || {});

  data.GRAMMAR = [
    { id: 'present-simple', title: 'Present Simple', sub: 'что происходит обычно', questions: [
      { q: 'She ___ to work by bus every day.', options: ['go', 'goes', 'going'], a: 1, why: 'He / she / it → глагол с -s: she goes.' },
      { q: 'They ___ coffee in the morning.', options: ['drink', 'drinks', 'drinking'], a: 0, why: 'С they / we / I глагол без -s: they drink.' },
      { q: '___ you like fish?', options: ['Do', 'Does', 'Are'], a: 0, why: 'Вопрос с you / we / they начинается с Do.' },
      { q: "He ___ like tea.", options: ["don't", "doesn't", "isn't"], a: 1, why: 'Отрицание с he / she / it: doesn\'t + глагол.' },
      { q: 'My sister ___ TV every evening.', options: ['watch', 'watches', 'watching'], a: 1, why: 'My sister = she → watches (окончание -es после ch).' },
      { q: 'We ___ to the park on Sundays.', options: ['go', 'goes', 'going'], a: 0, why: 'С we глагол без окончания: we go.' }
    ]},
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
    { id: 'articles', title: 'Артикли', sub: 'a, an или the', questions: [
      { q: 'I need ___ umbrella.', options: ['a', 'an', 'the'], a: 1, why: 'An — перед гласным звуком: an umbrella.' },
      { q: 'She is ___ teacher.', options: ['a', 'an', 'the'], a: 0, why: 'О профессии: she is a teacher.' },
      { q: '___ sun is bright today.', options: ['A', 'An', 'The'], a: 2, why: 'Солнце одно — the sun.' },
      { q: 'I have ___ apple and ___ banana.', options: ['an, a', 'a, an', 'the, the'], a: 0, why: 'an apple (гласный), a banana (согласный).' },
      { q: 'He plays ___ guitar.', options: ['a', 'an', 'the'], a: 2, why: 'С музыкальными инструментами: play the guitar.' },
      { q: 'There is ___ cat on the sofa.', options: ['a', 'an', 'the'], a: 0, why: 'Первое упоминание: a cat.' }
    ]},
    { id: 'plurals', title: 'Множественное число', sub: 'один — много', questions: [
      { q: 'One child, two ___.', options: ['childs', 'children', 'childes'], a: 1, why: 'Child → children (исключение).' },
      { q: 'One woman, three ___.', options: ['womans', 'women', 'womens'], a: 1, why: 'Woman → women (исключение).' },
      { q: 'One box, two ___.', options: ['boxs', 'boxes', 'box'], a: 1, why: 'После -x добавляем -es: boxes.' },
      { q: 'One city, two ___.', options: ['citys', 'cities', 'cityes'], a: 1, why: 'Согласная + y → -ies: cities.' },
      { q: 'One foot, two ___.', options: ['foots', 'feet', 'feets'], a: 1, why: 'Foot → feet (исключение).' },
      { q: 'One book, two ___.', options: ['book', 'books', 'bookes'], a: 1, why: 'Обычное слово: book → books.' }
    ]},
    { id: 'comparisons', title: 'Сравнения', sub: 'больше, лучше, самый', questions: [
      { q: 'This book is ___ than that one.', options: ['interesting', 'more interesting', 'most interesting'], a: 1, why: 'Длинное прилагательное: more interesting than.' },
      { q: 'My car is ___ than yours.', options: ['fast', 'faster', 'fastest'], a: 1, why: 'Короткое прилагательное: fast → faster than.' },
      { q: 'She is the ___ student in the class.', options: ['good', 'better', 'best'], a: 2, why: 'Превосходная степень: the best.' },
      { q: 'Today is ___ than yesterday.', options: ['cold', 'colder', 'coldest'], a: 1, why: 'Сравнение: colder than.' },
      { q: 'This is the ___ film I have seen.', options: ['bad', 'worse', 'worst'], a: 2, why: 'Bad → worse → the worst.' },
      { q: 'My bag is ___ than yours.', options: ['heavy', 'heavier', 'heaviest'], a: 1, why: 'Тяжёлый: heavy → heavier (y → i).' }
    ]},
    { id: 'prepositions', title: 'Предлоги', sub: 'in, on, at', questions: [
      { q: "I get up ___ seven o'clock.", options: ['in', 'on', 'at'], a: 2, why: 'At — с точным временем: at seven.' },
      { q: 'We meet ___ Monday.', options: ['in', 'on', 'at'], a: 1, why: 'On — с днями недели: on Monday.' },
      { q: 'My birthday is ___ May.', options: ['in', 'on', 'at'], a: 0, why: 'In — с месяцами: in May.' },
      { q: 'The book is ___ the table.', options: ['in', 'on', 'at'], a: 1, why: 'На поверхности — on the table.' },
      { q: 'She lives ___ London.', options: ['in', 'on', 'at'], a: 0, why: 'В городе — in London.' },
      { q: 'See you ___ the evening.', options: ['in', 'on', 'at'], a: 0, why: 'In the morning / in the evening.' }
    ]},
    { id: 'pronouns', title: 'Местоимения', sub: 'my, your, his, her…', questions: [
      { q: 'This is my sister. ___ name is Anna.', options: ['His', 'Her', 'Their'], a: 1, why: 'Sister — она: her name.' },
      { q: 'I have a dog. ___ name is Rex.', options: ["It's", 'Its', 'His'], a: 1, why: 'Its — притяжательное «его/её» для предметов и животных.' },
      { q: 'These are my friends. ___ names are Tom and Bob.', options: ['His', 'Her', 'Their'], a: 2, why: 'Друзья — они: their names.' },
      { q: 'Can you help ___?', options: ['I', 'me', 'my'], a: 1, why: 'После глагола — me.' },
      { q: '___ is my brother.', options: ['He', 'Him', 'His'], a: 0, why: 'Подлежащее — he.' },
      { q: 'We like ___ teacher.', options: ['we', 'us', 'our'], a: 2, why: 'Перед существительным — our teacher.' }
    ]},
    { id: 'quantifiers', title: 'Some, any, much, many', sub: 'сколько и какие', questions: [
      { q: 'I have ___ apples.', options: ['some', 'any', 'a'], a: 0, why: 'Some — в утвердительных предложениях.' },
      { q: 'Do you have ___ milk?', options: ['some', 'any', 'a'], a: 1, why: 'Any — в вопросах и отрицаниях.' },
      { q: 'How ___ money do you need?', options: ['many', 'much', 'a'], a: 1, why: 'Money не считается — how much.' },
      { q: 'How ___ books are on the table?', options: ['many', 'much', 'some'], a: 0, why: 'Books считаются — how many.' },
      { q: "There isn't ___ bread.", options: ['some', 'any', 'many'], a: 1, why: 'Отрицание: not any bread.' },
      { q: 'There ___ some water in the glass.', options: ['is', 'are', 'have'], a: 0, why: 'Water — неисчисляемое: there is.' }
    ]},
    { id: 'future', title: 'Будущее время', sub: 'will и going to', questions: [
      { q: 'I ___ help you tomorrow.', options: ['will', 'am', 'was'], a: 0, why: 'Решение или обещание: will help.' },
      { q: 'Look at the clouds! It ___ rain.', options: ['is going to', 'will', 'was'], a: 0, why: 'Предсказание по признакам: is going to rain.' },
      { q: 'She ___ visit her grandmother next week.', options: ['will', 'was', 'did'], a: 0, why: 'Будущее: will visit.' },
      { q: 'We are ___ to travel in summer.', options: ['go', 'going', 'went'], a: 1, why: 'Конструкция: be going to + глагол.' },
      { q: '___ you come to my party?', options: ['Will', 'Do', 'Did'], a: 0, why: 'Вопрос о будущем: Will you come…?' },
      { q: 'They ___ buy a new car next year.', options: ['will', 'was', 'are'], a: 0, why: 'Next year — будущее: will buy.' }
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

  data.GRAMMAR_TOPIC = {};
  data.GRAMMAR.forEach(t => { data.GRAMMAR_TOPIC[t.id] = t; });
})();
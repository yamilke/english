/* Грамматика C2: 12 тем по 6 вопросов с объяснениями.
   Формат: { id, level, title, sub, questions: [{ q, options, a, why }] }. */
(function () {
  'use strict';
  const E = (window.E = window.E || {});
  const data = (E.data = E.data || {});

  const C2 = [
    { id: 'precision-modality', title: 'Точность модальности', sub: 'нюансы must, may, could', questions: [
      { q: 'The results ___ , arguably, be attributed to chance.', options: ['must', 'could', 'need'], a: 1, why: 'Could — осторожная возможность, самый мягкий вариант.' },
      { q: 'You ___ have mentioned it sooner — we would have acted differently.', options: ['must', 'shall', 'might'], a: 2, why: 'Might have mentioned — упрёк о неиспользованной возможности.' },
      { q: 'The findings ___ be replicated before any conclusion is drawn.', options: ['must', 'might', 'could'], a: 0, why: 'Must — обязательное требование, а не догадка.' },
      { q: 'He ___ well have known the answer all along.', options: ['may', 'must', 'can'], a: 0, why: 'May well have known — «вполне мог знать».' },
      { q: 'Such an outcome ___ hardly have been foreseen at the outset.', options: ['should', 'would', 'could'], a: 2, why: 'Could hardly have been foreseen — едва ли можно было предвидеть.' },
      { q: 'The witness ___ only have seen the car from a distance.', options: ['can', 'must', 'may'], a: 0, why: 'Can only have seen — единственное логичное объяснение.' }
    ]},
    { id: 'subtle-tense-shifts', title: 'Тонкие сдвиги времён', sub: 'perfect и continuous', questions: [
      { q: 'The orchestra ___ for two hours when the lights failed.', options: ['had been playing', 'played', 'has been playing'], a: 0, why: 'Длительность до события в прошлом — past perfect continuous.' },
      { q: 'The results ___ as we speak.', options: ['have been collated', 'are being collated', 'will be collated'], a: 1, why: 'As we speak — процесс сейчас: are being collated.' },
      { q: 'By the time the book appears, she ___ on it for six years.', options: ['will work', 'will have been working', 'works'], a: 1, why: 'Длительность к будущему моменту — will have been working.' },
      { q: 'I ___ that the matter had been settled, but apparently not.', options: ['had assumed', 'assumed', 'have assumed'], a: 0, why: 'Предпрошедшее допущение, отменённое настоящим, — had assumed.' },
      { q: 'He ___ over the figures when the alarm went off.', options: ['pored', 'was poring', 'has pored'], a: 1, why: 'Фоновый процесс — was poring.' },
      { q: 'It was the first time that she ___ genuinely frightened.', options: ['felt', 'had felt', 'has felt'], a: 1, why: 'После it was the first time — past perfect.' }
    ]},
    { id: 'complex-noun-phrases', title: 'Сложные именные группы', sub: 'определения и порядок', questions: [
      { q: 'She is a woman ___ .', options: ['with remarkable intelligent', 'of remarkable intelligence', 'of remarkably intelligent'], a: 1, why: 'Of + существительное: of remarkable intelligence.' },
      { q: 'The number of people ___ the survey is significant.', options: ['taken part in', 'taking part in', 'takes part in'], a: 1, why: 'Активное причастие: people taking part in the survey.' },
      { q: 'He has an ___ sense of humour.', options: ['admirable developed', 'admiring developed', 'admirably developed'], a: 2, why: 'Наречие + причастие: admirably developed sense of humour.' },
      { q: 'The report offers a ___ analysis of the market.', options: ['somewhat dated', 'somewhat dating', 'somewhat dates'], a: 0, why: 'Somewhat + прилагательное/причастие: somewhat dated.' },
      { q: 'The ___ around the issue remains unresolved.', options: ['controversy surrounded', 'controversy surrounding', 'controversial surrounding'], a: 1, why: 'The controversy surrounding the issue — причастие после существительного.' },
      { q: 'They offered us a ___ price.', options: ['surprised attractive', 'surprise attracting', 'surprisingly attractive'], a: 2, why: 'Наречие перед прилагательным: surprisingly attractive price.' }
    ]},
    { id: 'pseudo-cleft', title: 'Псевдо-cleft', sub: 'what … is, the thing that', questions: [
      { q: 'What he wanted ___ to be left alone.', options: ['were', 'was', 'is being'], a: 1, why: 'Псевдо-cleft в прошлом: What he wanted was …' },
      { q: 'What surprised me most ___ her calm response.', options: ['were', 'was', 'had'], a: 1, why: 'What-оборот считается как it — was.' },
      { q: 'What the company needs ___ a clearer strategy.', options: ['is', 'are', 'be'], a: 0, why: 'В настоящем — What the company needs is …' },
      { q: 'The thing ___ bothers me is the lack of transparency.', options: ['that', 'what', 'which it'], a: 0, why: 'После the thing — that (what здесь невозможно).' },
      { q: 'What ___ happened remains a mystery.', options: ['actual', 'actuality', 'actually'], a: 2, why: 'Нужно наречие: what actually happened.' },
      { q: 'What struck me was ___ little they cared.', options: ['what', 'how', 'that'], a: 1, why: 'How + прилагательное/наречие в восклицательном значении.' }
    ]},
    { id: 'ellipsis-formal', title: 'Эллипсис в формальном стиле', sub: 'and the board will', questions: [
      { q: 'The committee has decided, and the board ___ .', options: ['will', 'will do', 'will be'], a: 0, why: 'Повторяется только вспомогательный: and the board will.' },
      { q: 'Some members approved; others ___ .', options: ['did not', 'did not approve it', 'not'], a: 0, why: 'Краткое отрицание: others did not.' },
      { q: 'The first proposal was rejected, as ___ the second.', options: ['were', 'was', 'did'], a: 1, why: 'As was the second — эллипсис с was.' },
      { q: 'He refused to comment, and so ___ his lawyer.', options: ['refused', 'did', 'was'], a: 1, why: 'So did his lawyer — замена через did.' },
      { q: 'If necessary, additional funds ___ be allocated.', options: ['can', 'can be', 'are can'], a: 1, why: 'После модального нужен be: can be allocated.' },
      { q: 'The minister spoke briefly, ___ the opposition at length.', options: ['so was', 'as did', 'as was did'], a: 1, why: 'As did the opposition — эллипсис с did.' }
    ]},
    { id: 'inversion-style', title: 'Инверсия как стиль', sub: 'such was, not since', questions: [
      { q: '___ never before been such a gathering of talent.', options: ['There had', 'There has', 'Had there'], a: 0, why: 'There had never before been … — конструкция с there.' },
      { q: 'Not since the war ___ such hardship.', options: ['the country has faced', 'has the country faced', 'did the country face'], a: 1, why: 'Not since … требует инверсии: has the country faced.' },
      { q: 'At no time ___ the rules been broken.', options: ['has', 'had had', 'have'], a: 2, why: 'Правила — множественное число: have the rules been broken.' },
      { q: 'Such ___ the impact of the speech that the hall fell silent.', options: ['were', 'was', 'had'], a: 1, why: 'Such was the impact — инверсия с was.' },
      { q: 'Only when the audience had left ___ the mistake.', options: ['we noticed', 'did we notice', 'we did notice'], a: 1, why: 'Only when … — инверсия в главной части: did we notice.' },
      { q: 'Down ___ the rain.', options: ['did come', 'came', 'coming'], a: 1, why: 'Стилистическая инверсия с обстоятельством места: Down came the rain.' }
    ]},
    { id: 'register-shifts', title: 'Смена регистра', sub: 'формально и разговорно', questions: [
      { q: 'The results ___ that the hypothesis is correct.', options: ['show up', 'demonstrate', 'prove out'], a: 1, why: 'В академическом тексте — demonstrate.' },
      { q: 'This tool ___ pretty handy.', options: ['constitutes', 'pertains to', 'comes in'], a: 2, why: 'Разговорно: it comes in handy.' },
      { q: 'Academic writing prefers ___ .', options: ['loads of people', 'a large number of participants', 'a bunch of folks'], a: 1, why: 'Нейтрально-формально: a large number of participants.' },
      { q: 'Should you require assistance, please ___ the administrator.', options: ['give a shout to', 'ping', 'notify'], a: 2, why: 'Формальный глагол — notify.' },
      { q: 'I am ___ the meeting — I have other plans.', options: ['abstaining from attending', 'forgoing participation in', 'skipping'], a: 2, why: 'Разговорная речь: I am skipping the meeting.' },
      { q: 'The proposal was ___ by the board.', options: ['turned down flat', 'shot down', 'rejected'], a: 2, why: 'Нейтрально-формальный эквивалент — rejected.' }
    ]},
    { id: 'syntactic-flexibility', title: 'Гибкость синтаксиса', sub: 'вставки и перестановки', questions: [
      { q: '___ , the proposal was accepted without much debate.', options: ['Surprising enough', 'Surprisingly enough', 'Surprise enough'], a: 1, why: 'Устойчивый вводный оборот: Surprisingly enough.' },
      { q: 'The more you practise, ___ .', options: ['the better do you become', 'the better you become', 'you become the better'], a: 1, why: 'The more …, the better … — без инверсии во второй части.' },
      { q: 'Difficult ___ it may be, the task is not impossible.', options: ['although', 'as', 'despite'], a: 1, why: 'Прилагательное + as + подлежащее + may: Difficult as it may be.' },
      { q: 'He is, ___ , the most experienced member of the team.', options: ['arguing', 'arguably', 'argument'], a: 1, why: 'Вводное arguably — «пожалуй, возможно».' },
      { q: 'It ___ that the delays were unavoidable.', options: ['appear', 'appears', 'appearing'], a: 1, why: 'It appears that — согласование с it.' },
      { q: '___ to the press, the minister denied the rumour.', options: ['Spoken', 'Speaking', 'Speak'], a: 1, why: 'Речевой оборот: Speaking to the press, …' }
    ]},
    { id: 'nominalisation-academic', title: 'Номинализация в академическом стиле', sub: 'analysis, retention', questions: [
      { q: 'The ___ of the data was completed last week.', options: ['analyse', 'analysis', 'analysing'], a: 1, why: 'Analysis — существительное от analyse.' },
      { q: 'A careful ___ of the sources is essential.', options: ['examine', 'examination', 'examined'], a: 1, why: 'Examination — существительное от examine.' },
      { q: 'The team\'s ___ to the deadline was noted by the client.', options: ['adherent', 'adherence', 'adhering'], a: 1, why: 'Adherence to — существительное «соблюдение».' },
      { q: 'The ___ of participants was lower than anticipated.', options: ['retain', 'retention', 'retained'], a: 1, why: 'Retention — существительное от retain.' },
      { q: 'There has been a marked ___ in average temperature.', options: ['increase', 'increasing', 'increased'], a: 0, why: 'A marked increase — существительное после прилагательного.' },
      { q: 'Her ___ of the theory was widely criticised.', options: ['interpret', 'interpreted', 'interpretation'], a: 2, why: 'Interpretation — существительное от interpret.' }
    ]},
    { id: 'layered-conditionals', title: 'Многослойные условия', sub: 'had it not been, provided', questions: [
      { q: 'Had it not been for her support, I ___ where I am today.', options: ['would not be', 'would not have been', 'will not be'], a: 0, why: 'Причина в прошлом, результат сейчас — would not be.' },
      { q: 'If you ___ me yesterday, I would know what to do now.', options: ['told', 'had told', 'would tell'], a: 1, why: 'Прошлое условие, настоящее следствие — had told.' },
      { q: 'Provided that the funding ___ , the project will proceed.', options: ['will come through', 'comes through', 'came through'], a: 1, why: 'После provided that — настоящее время, без will.' },
      { q: 'Unless the terms ___ , we shall withdraw from the talks.', options: ['will be revised', 'are revised', 'revise'], a: 1, why: 'После unless — present simple в пассиве: are revised.' },
      { q: 'Were the deal to collapse, thousands ___ their jobs.', options: ['will lose', 'would lose', 'had lost'], a: 1, why: 'Were … to — сослагательное: would lose.' },
      { q: 'Even if he ___ harder, he could not have changed the outcome.', options: ['tried', 'would try', 'had tried'], a: 2, why: 'Результат в прошлом — had tried.' }
    ]},
    { id: 'ambiguity-disambiguation', title: 'Двусмысленность и уточнение', sub: 'как убрать двойной смысл', questions: [
      { q: '"Visiting relatives can be boring" is ambiguous because ___.', options: ['visiting can be a gerund or a participle', 'relatives is a plural noun', 'boring is an adjective'], a: 0, why: 'Visiting — герундий (навещать) или причастие (приезжающие).' },
      { q: 'In "the old men and women" the adjective may apply to both nouns. To remove the ambiguity, write ___.', options: ['the old men and the old women', 'the men and old women', 'the old men and women'], a: 0, why: 'Повтор прилагательного снимает двойное прочтение.' },
      { q: '"I did not buy it because it was cheap." A pause before "because" signals the meaning ___.', options: ['я купил, но не из-за дешевизны', 'я не купил, потому что было дёшево', 'оно было дёшево, поэтому я не купил'], a: 0, why: 'Пауза отделяет причину покупки: отрицание относится к because-части.' },
      { q: '"___ she told Tom" means that nobody except her told Tom.', options: ['Only', 'Just', 'Even'], a: 0, why: 'Only перед подлежащим ограничивает подлежащее: only she.' },
      { q: 'The sentence "I saw her duck" is ambiguous because ___.', options: ['duck can be a noun or a verb', 'saw has two past forms', 'her can be possessive'], a: 0, why: 'Duck — «утка» (существительное) или «пригнуться» (глагол).' },
      { q: '"More experienced staff are needed" can mean more staff or higher experience. Adding ___ fixes the second meaning.', options: ['highly: highly experienced staff are needed', 'are: more experienced staff is needed', 'needed: staff are more needed'], a: 0, why: 'Highly experienced убирает прочтение «больше сотрудников».' }
    ]},
    { id: 'rhetoric-grammar', title: 'Грамматика в риторике', sub: 'вопросы и повторы', questions: [
      { q: '___ we not all entitled to a second chance?', options: ['Do', 'Are', 'Have'], a: 1, why: 'Be entitled to — с be: Are we not all entitled…?' },
      { q: 'Never ___ such a thing been witnessed.', options: ['have', 'has', 'had had'], a: 1, why: 'Such a thing — единственное число: has been witnessed.' },
      { q: 'It is not merely the cost ___ the principle that matters.', options: ['and', 'but', 'or'], a: 1, why: 'Not merely … but … — парная конструкция.' },
      { q: 'The more we learn, the ___ we realise how little we know.', options: ['most', 'more', 'much'], a: 1, why: 'Сравнительная конструкция the more … the more …' },
      { q: '___ , after all, could have predicted such an outcome?', options: ['Whom', 'Who', 'Whose'], a: 1, why: 'Подлежащее вопроса — who.' },
      { q: 'Ask not what your country can do for you — ask ___ you can do for your country.', options: ['that', 'what', 'which'], a: 1, why: 'Параллелизм: ask what you can do…' }
    ]}
  ];

  C2.forEach(t => { t.level = 'c2'; data.GRAMMAR.push(t); data.GRAMMAR_TOPIC[t.id] = t; });
})();

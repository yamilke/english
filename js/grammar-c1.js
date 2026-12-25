/* Грамматика C1: 12 тем по 6 вопросов с объяснениями.
   Формат: { id, level, title, sub, questions: [{ q, options, a, why }] }. */
(function () {
  'use strict';
  const E = (window.E = window.E || {});
  const data = (E.data = E.data || {});

  const C1 = [
    { id: 'advanced-conditionals', title: 'Условные: продвинуто', sub: 'смешанные и инверсия', questions: [
      { q: 'If I ___ harder at school, I would be a doctor now.', options: ['studied', 'had studied', 'would study'], a: 1, why: 'Причина в прошлом, результат сейчас — had studied (mixed conditional).' },
      { q: '___ I known about the delay, I would have taken a later train.', options: ['If', 'Had', 'Have'], a: 1, why: 'Инверсия вместо if: Had I known = If I had known.' },
      { q: 'We will go ahead with the plan ___ the weather improves.', options: ['unless', 'provided that', 'in case'], a: 1, why: 'Provided that — «при условии, что». Unless дало бы обратный смысл.' },
      { q: 'But for your help, I ___ the report on time.', options: ['would not finish', 'would not have finished', 'will not finish'], a: 1, why: 'But for = «если бы не»; речь о прошлом — would not have finished.' },
      { q: '___ you need anything, please call me.', options: ['Should', 'Would', 'Were'], a: 0, why: 'Should you need = If you should need — формальное условие с инверсией.' },
      { q: '___ it not been for the storm, the flight would have left on time.', options: ['Were', 'Had', 'Have'], a: 1, why: 'Had it not been for = If it had not been for.' }
    ]},
    { id: 'future-perfect-continuous', title: 'Future Perfect и Continuous', sub: 'к будущему сроку и в процессе', questions: [
      { q: 'By next June, she ___ in this company for ten years.', options: ['will work', 'will be working', 'will have been working'], a: 2, why: 'Длительность к моменту в будущем — will have been working.' },
      { q: 'The builders ___ the bridge by the end of the year.', options: ['will complete', 'will have completed', 'will be completing'], a: 1, why: 'Результат к сроку в будущем — will have completed.' },
      { q: 'This time tomorrow we ___ over the Atlantic.', options: ['will fly', 'will be flying', 'will have flown'], a: 1, why: 'Процесс в конкретный момент будущего — will be flying.' },
      { q: 'Do not call at eight — I ___ dinner with my parents.', options: ['will have', 'will be having', 'will have had'], a: 1, why: 'Действие будет идти в тот момент — will be having.' },
      { q: 'By the time you get here, I ___ the whole house.', options: ['will clean', 'will be cleaning', 'will have cleaned'], a: 2, why: 'К моменту «by the time» действие завершится — will have cleaned.' },
      { q: 'When he retires, he ___ for forty years.', options: ['will teach', 'will have been teaching', 'will be teaching'], a: 1, why: 'Сорок лет к моменту выхода на пенсию — will have been teaching.' }
    ]},
    { id: 'ellipsis-substitution', title: 'Эллипсис и замена', sub: 'не повторять лишнее', questions: [
      { q: 'I asked him to help, but he refused ___.', options: ['to', 'to do', 'doing'], a: 0, why: 'После refuse to второе to может стоять одно: refused to.' },
      { q: '"She is leaving tomorrow." "I do not think ___."', options: ['it', 'so', 'that'], a: 1, why: 'Замена целого предложения — I do not think so.' },
      { q: 'He can speak French, and ___ can his sister.', options: ['so', 'too', 'also'], a: 0, why: 'So + вспомогательный глагол + подлежащее: so can his sister.' },
      { q: 'Some of the students passed, but the ___ failed.', options: ['other', 'another', 'others'], a: 2, why: 'The others = the other students, без повторения существительного.' },
      { q: '"Are you coming to the meeting?" "I hope ___."', options: ['that', 'so', 'yes'], a: 1, why: 'Короткий ответ с заменой — I hope so.' },
      { q: '"Do you think she will pass?" "I am afraid ___."', options: ['no', 'not', 'so not'], a: 1, why: 'Отрицательная замена — I am afraid not.' }
    ]},
    { id: 'advanced-passive', title: 'Пассив: сложные формы', sub: 'being, said to, perfect', questions: [
      { q: 'The new policy ___ by the board at the moment.', options: ['is discussing', 'is being discussed', 'has been discussing'], a: 1, why: 'Процесс сейчас в пассиве — is being discussed.' },
      { q: 'The manuscript ___ to have been written in the twelfth century.', options: ['believes', 'is believed', 'believing'], a: 1, why: 'Конструкция с репортивным глаголом: is believed to have been written.' },
      { q: 'She ___ to be the best candidate for the post.', options: ['is saying', 'is said', 'says'], a: 1, why: 'Is said to be — «говорят, что она…».' },
      { q: 'The results ___ by the end of the week.', options: ['will announce', 'will be announced', 'will have announced'], a: 1, why: 'Будущее в пассиве — will be announced.' },
      { q: 'I dislike ___ around like a child.', options: ['being ordered', 'ordering', 'to order'], a: 0, why: 'Пассивный герундий после dislike — being ordered.' },
      { q: 'It was the first time the prize ___ to a woman.', options: ['had been awarded', 'had awarded', 'was awarding'], a: 0, why: 'Пассив в past perfect — had been awarded.' }
    ]},
    { id: 'nominalisation', title: 'Номинализация', sub: 'глагол → существительное', questions: [
      { q: 'The ___ of the project took longer than expected.', options: ['complete', 'completion', 'completing'], a: 1, why: 'После the … of нужно существительное: completion.' },
      { q: 'Her ___ to accept criticism annoyed her colleagues.', options: ['refuse', 'refusal', 'refusing'], a: 1, why: 'Refusal — существительное от refuse.' },
      { q: 'The company\'s ___ to expand abroad proved costly.', options: ['decide', 'decision', 'decided'], a: 1, why: 'Decision — существительное от decide.' },
      { q: 'The ___ of these measures depends on public support.', options: ['succeed', 'success', 'succeeding'], a: 1, why: 'Success — существительное от succeed.' },
      { q: 'His ___ from the race shocked everyone.', options: ['withdraw', 'withdrawal', 'withdrawing'], a: 1, why: 'Withdrawal — существительное от withdraw.' },
      { q: 'The ___ of the two systems revealed major differences.', options: ['compare', 'comparing', 'comparison'], a: 2, why: 'Comparison — существительное от compare.' }
    ]},
    { id: 'participle-clauses', title: 'Причастные обороты', sub: 'having done, -ing, -ed', questions: [
      { q: '___ the letter, she put it in an envelope.', options: ['Writing', 'Written', 'Having written'], a: 2, why: 'Сначала написала, потом положила — Having written.' },
      { q: '___ in a hurry, he forgot his keys.', options: ['Being', 'Been', 'Having'], a: 0, why: 'Причина в настоящем причастии — Being in a hurry.' },
      { q: 'The documents ___ on the desk belong to the manager.', options: ['lying', 'lain', 'lie'], a: 0, why: 'Активный оборот: documents lying on the desk.' },
      { q: '___ by the results, the team celebrated all night.', options: ['Delighting', 'Delighted', 'Having delighted'], a: 1, why: 'Страдательный смысл — Delighted by the results.' },
      { q: 'The man ___ at the door is my uncle.', options: ['stood', 'standing', 'stands'], a: 1, why: 'The man standing — причастие вместо relative clause.' },
      { q: '___ the exam, students are allowed to leave.', options: ['Completing', 'Having completed', 'Completed'], a: 1, why: 'Действие завершено раньше — Having completed the exam.' }
    ]},
    { id: 'complex-inversion', title: 'Инверсия: продвинуто', sub: 'never, hardly, not only', questions: [
      { q: 'Never ___ such a beautiful sunset.', options: ['I have seen', 'have I seen', 'I had seen'], a: 1, why: 'После never в начале — обратный порядок: have I seen.' },
      { q: 'Hardly ___ the door when the phone rang.', options: ['had I opened', 'I had opened', 'did I open'], a: 0, why: 'Hardly … when требует past perfect с инверсией.' },
      { q: 'Not only ___ late, but he also forgot the documents.', options: ['he was', 'was he', 'he had been'], a: 1, why: 'Not only в начале — инверсия: was he late.' },
      { q: 'On no account ___ the password with anyone.', options: ['you should share', 'should you share', 'you must share'], a: 1, why: 'Отрицательный оборот в начале — should you share.' },
      { q: 'So quickly ___ that nobody could follow him.', options: ['he spoke', 'did he speak', 'spoke he'], a: 1, why: 'So + наречие в начале — инверсия с did: did he speak.' },
      { q: 'Rarely ___ such a convincing argument.', options: ['anyone has made', 'did anyone made', 'has anyone made'], a: 2, why: 'Rarely требует инверсии и present perfect: has anyone made.' }
    ]},
    { id: 'cleft-sentences', title: 'Cleft-конструкции', sub: 'it was … that, what … is', questions: [
      { q: 'What I need ___ a long holiday.', options: ['is', 'are', 'be'], a: 0, why: 'Псевдо-cleft: What I need is … — согласование с is.' },
      { q: 'It was my mother ___ taught me to read.', options: ['which', 'who', 'whom'], a: 1, why: 'О человеке в cleft-конструкции — who.' },
      { q: 'It was not until midnight ___ the guests left.', options: ['when', 'that', 'which'], a: 1, why: 'It was not until … that — обязательная конструкция.' },
      { q: 'All I want ___ a quiet evening at home.', options: ['are', 'is', 'was'], a: 1, why: 'All I want is — стандартное согласование с is.' },
      { q: '___ was her dedication that impressed the committee.', options: ['It', 'There', 'That'], a: 0, why: 'Cleft с It was … that: It was her dedication that…' },
      { q: 'What happened ___ that the whole system crashed.', options: ['was', 'were', 'is'], a: 0, why: 'What happened was that … — псевдо-cleft в прошлом.' }
    ]},
    { id: 'modals-past', title: 'Модальные в прошлом', sub: 'must/should/could have', questions: [
      { q: 'She ___ have told him the truth — now everyone knows.', options: ['should', 'must', 'can'], a: 0, why: 'Should have told — следовало сказать, но не сказала.' },
      { q: 'He looks exhausted. He ___ have worked all night.', options: ['must', 'should', 'would'], a: 0, why: 'Уверенная догадка о прошлом — must have worked.' },
      { q: 'You ___ have seen her in London — she was in Spain all week.', options: ['mustn\'t', 'shouldn\'t', 'couldn\'t'], a: 2, why: 'Логическая невозможность — couldn\'t have seen.' },
      { q: 'I ___ have helped you, but nobody asked me.', options: ['must', 'could', 'should'], a: 1, why: 'Could have helped — мог, но не сделал.' },
      { q: 'She ___ have forgotten about the meeting — she never turned up.', options: ['might', 'should', 'wouldn\'t'], a: 0, why: 'Возможность в прошлом — might have forgotten.' },
      { q: 'You ___ have bothered — everything had already been prepared.', options: ['mustn\'t', 'needn\'t', 'couldn\'t'], a: 1, why: 'Needn\'t have bothered — зря старался.' }
    ]},
    { id: 'phrasal-verbs', title: 'Фразовые глаголы', sub: 'call off, put up with', questions: [
      { q: 'The meeting was ___ off because of the strike.', options: ['called', 'put', 'taken'], a: 0, why: 'Call off — отменить.' },
      { q: 'I can no longer ___ up with the noise.', options: ['put', 'take', 'make'], a: 0, why: 'Put up with — мириться с чем-то.' },
      { q: 'You will have to ___ up for the loss.', options: ['take', 'make', 'do'], a: 1, why: 'Make up for — компенсировать.' },
      { q: 'The plan fell ___ because of a lack of money.', options: ['through', 'off', 'out'], a: 0, why: 'Fall through — провалиться, не состояться.' },
      { q: 'He turned ___ the offer politely.', options: ['up', 'in', 'down'], a: 2, why: 'Turn down — отказаться, отклонить.' },
      { q: 'It took me a while to ___ out what she meant.', options: ['make', 'put', 'work'], a: 2, why: 'Work out — понять, разобраться.' }
    ]},
    { id: 'mixed-tenses-narrative', title: 'Времена в рассказе', sub: 'past simple и perfect', questions: [
      { q: 'When we arrived, the film ___ ten minutes earlier.', options: ['started', 'had started', 'was starting'], a: 1, why: 'Фильм начался до нашего прихода — past perfect.' },
      { q: 'She ___ through the letter when she noticed her name.', options: ['was looking', 'looked', 'has looked'], a: 0, why: 'Длительный фон, прерванный событием — past continuous.' },
      { q: 'By the time the police came, the thieves ___ away.', options: ['ran', 'had run', 'were running'], a: 1, why: 'К моменту в прошлом действие завершено — had run.' },
      { q: 'While I ___ dinner, the lights went out.', options: ['cooked', 'was cooking', 'had cooked'], a: 1, why: 'Процесс в прошлом — was cooking.' },
      { q: 'He told me he ___ the film twice before.', options: ['saw', 'had seen', 'was seeing'], a: 1, why: 'Предпрошедшее в косвенной речи — had seen.' },
      { q: 'Nobody knew what ___ next.', options: ['will happen', 'would happen', 'has happened'], a: 1, why: 'Будущее в прошлом — would happen.' }
    ]},
    { id: 'discourse-markers', title: 'Маркеры речи', sub: 'all in all, moreover', questions: [
      { q: '___ , the plan worked better than we expected.', options: ['All in all', 'In turn', 'On the contrary'], a: 0, why: 'All in all — «в целом, в итоге».' },
      { q: 'The service was slow; ___ , the food was excellent.', options: ['therefore', 'nevertheless', 'otherwise'], a: 1, why: 'Nevertheless — «тем не менее», противопоставление.' },
      { q: 'He did not study at all; ___ , he failed the exam.', options: ['in contrast', 'even though', 'as a result'], a: 2, why: 'As a result — «в результате», следствие.' },
      { q: 'The weather was awful. ___ , we decided to stay in.', options: ['Similarly', 'Consequently', 'Above all'], a: 1, why: 'Consequently — «следовательно, поэтому».' },
      { q: '___ , I would like to thank my parents for their support.', options: ['To begin with', 'In other words', 'Last but not least'], a: 2, why: 'Last but not least — «и последнее, но не менее важное».' },
      { q: 'She speaks three languages. ___ , she is learning a fourth.', options: ['Otherwise', 'Moreover', 'Rather'], a: 1, why: 'Moreover — «более того», добавление.' }
    ]}
  ];

  C1.forEach(t => { t.level = 'c1'; data.GRAMMAR.push(t); data.GRAMMAR_TOPIC[t.id] = t; });
})();

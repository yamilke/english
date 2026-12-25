/* Слова C2: оттенки смысла, идиомы и публичная речь.
   Формат: [слово, перевод, часть речи, пример, перевод примера].
   Меняешь список — запусти node tests/data-test.mjs. */
(function () {
  'use strict';
  const E = (window.E = window.E || {});
  const data = (E.data = E.data || {});

  const TOPICS = [
    { id: 'nuance', title: 'Тонкие оттенки', words: [
      ['ambiguity', 'двусмысленность', 'сущ.', 'The ambiguity of his letter confused everyone.', 'Двусмысленность его письма смутила всех.'],
      ['nuance', 'нюанс', 'сущ.', 'She heard a strange nuance in his voice.', 'Она уловила странный нюанс в его голосе.'],
      ['subtle', 'едва заметный', 'прил.', 'The change was subtle but very important.', 'Изменение было едва заметным, но очень важным.'],
      ['convey', 'передавать', 'глаг.', 'Good words convey far more than long speeches.', 'Хорошие слова передают куда больше, чем длинные речи.'],
      ['connotation', 'оттенок значения', 'сущ.', 'That word has a sad connotation for me.', 'У этого слова для меня печальный оттенок.'],
      ['implicit', 'неявный', 'прил.', 'Her trust was implicit, never spoken aloud.', 'Её доверие было неявным, никогда не высказанным вслух.'],
      ['explicit', 'явный', 'прил.', 'The rules are explicit and easy to follow.', 'Правила явные и легко соблюдаются.'],
      ['coherent', 'связный', 'прил.', 'His story became coherent only at the end.', 'Его история стала связной только в конце.'],
      ['articulate', 'ясно формулировать', 'глаг.', 'He can articulate difficult feelings without any training.', 'Он умеет ясно формулировать трудные чувства без подготовки.'],
      ['infer', 'делать вывод', 'глаг.', 'We can infer a lot from small details.', 'Из мелких деталей можно сделать много выводов.'],
      ['elusive', 'ускользающий', 'прил.', 'Real calm stays elusive during these hurried weeks.', 'Настоящее спокойствие остаётся ускользающим в эти суетные недели.'],
      ['irony', 'ирония', 'сущ.', 'There is a quiet irony in his success.', 'В его успехе есть тихая ирония.'],
      ['scrutiny', 'пристальное внимание', 'сущ.', 'Her figures survived a week of public scrutiny.', 'Её цифры выдержали неделю публичного внимания.'],
      ['resilient', 'жизнестойкий', 'прил.', 'Children are more resilient than adults usually think.', 'Дети более жизнестойки, чем обычно думают взрослые.'],
      ['undermine', 'подрывать', 'глаг.', 'Constant worry can undermine even good habits.', 'Постоянная тревога может подорвать даже хорошие привычки.']
    ]},
    { id: 'idioms', title: 'Идиомы и выражения', words: [
      ['candid', 'откровенный', 'прил.', 'She gave me a candid answer without blame.', 'Она дала мне откровенный ответ без упрёков.'],
      ['blunt', 'прямолинейный', 'прил.', 'His blunt comment hurt more than he knew.', 'Его прямолинейное замечание задело сильнее, чем он думал.'],
      ['cautious', 'осторожный', 'прил.', 'Be cautious with promises you cannot keep.', 'Будь осторожен с обещаниями, которые не сдержишь.'],
      ['stubborn', 'упрямый', 'прил.', 'He is stubborn, but he always finishes what he starts.', 'Он упрям, но всегда доводит начатое до конца.'],
      ['awkward', 'неловкий', 'прил.', 'The silence after the joke felt painfully awkward.', 'Молчание после шутки было ужасно неловким.'],
      ['reckless', 'безрассудный', 'прил.', 'His reckless spending ruined their quiet little plan.', 'Его безрассудные траты разрушили их тихий маленький план.'],
      ['daunting', 'отпугивающе сложный', 'прил.', 'The first page looked daunting, so I waited.', 'Первая страница выглядела пугающе сложной, и я подождал.'],
      ['tedious', 'утомительный', 'прил.', 'The work is tedious but it pays well.', 'Работа утомительная, но платят хорошо.'],
      ['thrilled', 'в восторге', 'прил.', 'I was thrilled to hear your news.', 'Я был в восторге, услышав твою новость.'],
      ['reluctant', 'неохотный', 'прил.', 'She was reluctant to ask for help.', 'Она неохотно просила о помощи.'],
      ['effortless', 'без усилий', 'прил.', 'Her writing looks effortless, though it is not.', 'Её письмо кажется лёгким, хотя это не так.'],
      ['stuck', 'в тупике', 'прил.', 'I felt stuck and stopped trying for weeks.', 'Я чувствовал себя в тупике и несколько недель не пытался.'],
      ['upside', 'положительная сторона', 'сущ.', 'The upside of waiting is more time to think.', 'Плюс ожидания — больше времени на размышления.'],
      ['drawback', 'недостаток', 'сущ.', 'The only drawback is the long morning drive.', 'Единственный недостаток — долгая утренняя дорога.'],
      ['backlash', 'волна критики', 'сущ.', 'The honest article caused a loud public backlash.', 'Честная статья вызвала громкую волну критики.']
    ]},
    { id: 'rhetoric', title: 'Публичная речь', words: [
      ['delivery', 'подача, манера говорить', 'сущ.', 'Her delivery was calm and clear.', 'Её подача была спокойной и ясной.'],
      ['rhetoric', 'риторика', 'сущ.', 'Behind the fine rhetoric I heard real fear.', 'За красивой риторикой я слышал настоящий страх.'],
      ['argument', 'довод', 'сущ.', 'Your best argument is the early morning data.', 'Твой лучший довод — утренние данные.'],
      ['claim', 'утверждать', 'глаг.', 'Some people claim that feelings never change.', 'Некоторые люди утверждают, что чувства никогда не меняются.'],
      ['rebuttal', 'опровержение', 'сущ.', 'His rebuttal was short and quietly devastating.', 'Его опровержение было коротким и тихо уничтожающим.'],
      ['compelling', 'убедительный', 'прил.', 'She made a compelling case for simple rules.', 'Она привела убедительные доводы в пользу простых правил.'],
      ['emphasis', 'акцент', 'сущ.', 'He put huge emphasis on the final word.', 'Он сделал огромный акцент на последнем слове.'],
      ['eloquent', 'красноречивый', 'прил.', 'Her short speech was eloquent and honest.', 'Её короткая речь была красноречивой и честной.'],
      ['narrative', 'повествование', 'сущ.', 'A simple narrative holds attention far better.', 'Простое повествование удерживает внимание гораздо лучше.'],
      ['assertion', 'утверждение', 'сущ.', 'That assertion needs proof, not another metaphor.', 'Это утверждение требует доказательств, а не ещё одной метафоры.'],
      ['fallacy', 'ложный довод', 'сущ.', 'The fallacy hides inside a very friendly sentence.', 'Ложный довод прячется внутри очень дружелюбного предложения.'],
      ['advocate', 'отстаивать', 'глаг.', 'I advocate small steps instead of sudden changes.', 'Я отстаиваю маленькие шаги вместо резких перемен.'],
      ['concise', 'краткий', 'прил.', 'Keep the report concise and quietly direct.', 'Держи отчёт кратким и спокойно прямым.'],
      ['engage', 'вовлекать', 'глаг.', 'Stories engage people more than numbers do.', 'Истории вовлекают людей больше, чем цифры.'],
      ['stance', 'позиция', 'сущ.', 'The paper takes a gentle stance on both sides.', 'Статья занимает мягкую позицию по обеим сторонам.']
    ]}
  ];

  data.TOPICS = data.TOPICS.concat(TOPICS);
  TOPICS.forEach(topic => topic.words.forEach(item => {
    const w = { en: item[0], ru: item[1], pos: item[2], topic: topic.id, ex: item[3], exRu: item[4] };
    data.WORDS.push(w);
    data.byWord[w.en.toLowerCase()] = w;
  }));
})();

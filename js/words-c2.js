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
    ]},
    { id: 'literature', title: 'Литература и искусство', words: [
      ['metaphor', 'метафора', 'сущ.', 'That metaphor carries the whole poem very quietly.', 'Эта метафора очень тихо держит всё стихотворение.'],
      ['allegory', 'аллегория', 'сущ.', 'The novel reads as a gentle allegory of grief.', 'Роман читается как мягкая аллегория горя.'],
      ['prose', 'проза', 'сущ.', 'Her prose moves slowly and never wastes a word.', 'Её проза движется медленно и не тратит слов зря.'],
      ['verse', 'стих, строфа', 'сущ.', 'He wrote the whole verse on a paper napkin.', 'Он написал весь стих на бумажной салфетке.'],
      ['aesthetic', 'эстетический', 'прил.', 'Their aesthetic taste is spare, warm and old.', 'Их эстетический вкус строг, тёпл и старомоден.'],
      ['grotesque', 'гротескный', 'прил.', 'The mask was grotesque, yet strangely beautiful.', 'Маска была гротескной, но странно красивой.'],
      ['imagery', 'образность', 'сущ.', 'Winter imagery fills every page of that book.', 'Зимняя образность заполняет каждую страницу той книги.'],
      ['symbolism', 'символизм', 'сущ.', 'The symbolism of the closed gate stays unclear.', 'Символизм закрытых ворот остаётся неясным.'],
      ['alliteration', 'аллитерация', 'сущ.', 'Careful alliteration makes the slogan easy to remember.', 'Аккуратная аллитерация делает лозунг легко запоминающимся.'],
      ['stanza', 'строфа', 'сущ.', 'The last stanza repeats the very first line.', 'Последняя строфа повторяет самую первую строку.'],
      ['sonnet', 'сонет', 'сущ.', 'She read one sonnet and closed the book.', 'Она прочитала один сонет и закрыла книгу.'],
      ['motif', 'мотив, повторяющийся образ', 'сущ.', 'A broken clock returns as a quiet motif.', 'Сломанные часы возвращаются тихим мотивом.'],
      ['protagonist', 'главный герой', 'сущ.', 'The protagonist never explains why she left.', 'Главная героиня так и не объясняет, почему ушла.'],
      ['epilogue', 'эпилог', 'сущ.', 'The epilogue answers questions the story avoided.', 'Эпилог отвечает на вопросы, которых история избегала.'],
      ['pathos', 'пафос, трогательность', 'сущ.', 'The final scene finds pathos without any shouting.', 'Финальная сцена находит трогательность без всяких криков.']
    ]},
    { id: 'philosophy', title: 'Наука и философия', words: [
      ['ontology', 'онтология', 'сущ.', 'His ontology begins with relations, not with things.', 'Его онтология начинается со связей, а не с вещей.'],
      ['epistemology', 'эпистемология', 'сущ.', 'Her epistemology treats doubt as a useful tool.', 'Её эпистемология считает сомнение полезным инструментом.'],
      ['empirical', 'эмпирический', 'прил.', 'We need empirical support, not another elegant story.', 'Нам нужна эмпирическая опора, а не ещё одна изящная история.'],
      ['axiom', 'аксиома', 'сущ.', 'The whole proof rests on one simple axiom.', 'Всё доказательство держится на одной простой аксиоме.'],
      ['paradigm', 'парадигма', 'сущ.', 'A new paradigm slowly replaced the old model.', 'Новая парадигма постепенно заменила старую модель.'],
      ['inference', 'вывод, умозаключение', 'сущ.', 'Your inference is clever but still unproven.', 'Твой вывод остроумен, но всё ещё не доказан.'],
      ['determinism', 'детерминизм', 'сущ.', 'Hard determinism leaves little room for real regret.', 'Жёсткий детерминизм оставляет мало места настоящему сожалению.'],
      ['dialectic', 'диалектика', 'сущ.', 'Their dialectic moves from conflict to a working compromise.', 'Их диалектика ведёт от конфликта к рабочему компромиссу.'],
      ['dogma', 'догма', 'сущ.', 'Blind dogma closes doors that questions could open.', 'Слепая догма закрывает двери, которые могли бы открыть вопросы.'],
      ['scepticism', 'скептицизм', 'сущ.', 'Healthy scepticism protects us from confident nonsense.', 'Здоровый скептицизм защищает нас от уверенной чепухи.'],
      ['relativism', 'релятивизм', 'сущ.', 'Simple relativism cannot explain why some claims fail.', 'Простой релятивизм не объясняет, почему некоторые утверждения рушатся.'],
      ['causality', 'причинность', 'сущ.', 'Causality is harder to prove than any correlation.', 'Причинность доказать труднее, чем любую корреляцию.'],
      ['morality', 'нравственность', 'сущ.', 'Morality begins where easy answers stop working.', 'Нравственность начинается там, где простые ответы перестают работать.'],
      ['virtue', 'добродетель', 'сущ.', 'Patience is a virtue nobody praises enough.', 'Терпение — добродетель, которую мало кто хвалит.'],
      ['premise', 'посылка, предпосылка', 'сущ.', 'The argument fails because the first premise is false.', 'Довод рушится, потому что первая посылка ложна.']
    ]},
    { id: 'formal-style', title: 'Формальный стиль', words: [
      ['hereby', 'настоящим', 'нареч.', 'The parties hereby agree to all terms above.', 'Стороны настоящим соглашаются со всеми условиями выше.'],
      ['thereof', 'от этого, из него', 'нареч.', 'The buyer accepted all goods and every risk thereof.', 'Покупатель принял все товары и все связанные с ними риски.'],
      ['pursuant', 'согласно (чему-либо)', 'прил.', 'Pursuant to clause five, the deadline moves forward.', 'Согласно пятому пункту срок переносится.'],
      ['aforementioned', 'вышеупомянутый', 'прил.', 'The aforementioned papers were sent to the court.', 'Вышеупомянутые документы были отправлены в суд.'],
      ['notwithstanding', 'несмотря на', 'предл.', 'Notwithstanding the delay, the contract stays valid.', 'Несмотря на задержку, договор остаётся действительным.'],
      ['herein', 'в этом документе', 'нареч.', 'The duties described herein apply to every member.', 'Обязанности, описанные здесь, касаются каждого участника.'],
      ['whereby', 'посредством которого', 'нареч.', 'They signed a deal whereby costs are shared equally.', 'Они подписали сделку, по которой расходы делятся поровну.'],
      ['henceforth', 'впредь', 'нареч.', 'Henceforth all invoices go through the main office.', 'Впредь все счета проходят через главный офис.'],
      ['thereby', 'тем самым', 'нареч.', 'She signed the form, thereby accepting every listed condition.', 'Она подписала бланк, тем самым приняв все перечисленные условия.'],
      ['thereafter', 'после этого', 'нареч.', 'The notice takes effect shortly thereafter in writing.', 'Уведомление вступает в силу вскоре после этого в письменной форме.'],
      ['therein', 'в нём, в этом', 'нареч.', 'The report lists the figures and comments therein.', 'В отчёте перечислены цифры и комментарии к ним.'],
      ['forthwith', 'незамедлительно', 'нареч.', 'The tenant must vacate the flat forthwith.', 'Арендатор должен незамедлительно освободить квартиру.'],
      ['heretofore', 'до сих пор, ранее', 'нареч.', 'All rules heretofore adopted still apply today.', 'Все ранее принятые правила действуют и сегодня.'],
      ['hereunder', 'по настоящему документу', 'нареч.', 'Any claim hereunder must be filed within thirty days.', 'Любая претензия по этому документу подаётся в течение тридцати дней.'],
      ['wherein', 'в котором', 'нареч.', 'This is the clause wherein our duties appear.', 'Это тот пункт, в котором изложены наши обязанности.']
    ]},
    { id: 'idioms-2', title: 'Идиомы и выражения II', words: [
      ['aloof', 'отстранённый, холодный', 'прил.', 'She stayed aloof from the noisy office gossip.', 'Она держалась в стороне от шумных офисных сплетен.'],
      ['jaded', 'пресыщенный, уставший', 'прил.', 'Years of touring left the singer jaded and quiet.', 'Годы гастролей оставили певицу пресыщенной и тихой.'],
      ['cynical', 'циничный', 'прил.', 'I am cynical about promises made after midnight.', 'Я циничен насчёт обещаний, данных после полуночи.'],
      ['smug', 'самодовольный', 'прил.', 'His smug smile faded when the figures arrived.', 'Его самодовольная улыбка угасла, когда пришли цифры.'],
      ['wary', 'насторожённый', 'прил.', 'Be wary of advice that costs nothing.', 'Будь насторожен с советами, которые ничего не стоят.'],
      ['cheeky', 'дерзкий, нахальный', 'прил.', 'A cheeky reply saved the awkward conversation.', 'Дерзкий ответ спас неловкий разговор.'],
      ['gritty', 'жёсткий, бескомпромиссный', 'прил.', 'The film shows a gritty, honest side of work.', 'Фильм показывает жёсткую и честную сторону работы.'],
      ['quirky', 'с причудами, необычный', 'прил.', 'Her quirky notes make the report easy to read.', 'Её необычные заметки делают отчёт удобным для чтения.'],
      ['clumsy', 'неуклюжий', 'прил.', 'His clumsy apology somehow made everyone laugh.', 'Его неуклюжие извинения почему-то всех рассмешили.'],
      ['nosy', 'любопытный, лезущий не в своё дело', 'прил.', 'A nosy neighbour asked about the new car.', 'Любопытный сосед расспрашивал про новую машину.'],
      ['witty', 'остроумный', 'прил.', 'She writes witty lines without trying too hard.', 'Она пишет остроумные строки без лишних усилий.'],
      ['grumpy', 'ворчливый, брюзгливый', 'прил.', 'He gets grumpy before his first cup of tea.', 'Он становится ворчливым до первой чашки чая.'],
      ['gloat', 'злорадствовать', 'глаг.', 'Try not to gloat when your rival fails.', 'Постарайся не злорадствовать, когда соперник терпит неудачу.'],
      ['scoff', 'насмехаться, фыркать', 'глаг.', 'Older engineers scoff at every new fashion.', 'Старшие инженеры насмехаются над каждой новой модой.'],
      ['yearn', 'тосковать, страстно желать', 'глаг.', 'Some evenings I yearn for a silent house.', 'Некоторыми вечерами я тоскую по тихому дому.']
    ]}
  ];

  data.TOPICS = data.TOPICS.concat(TOPICS);
  TOPICS.forEach(topic => topic.words.forEach(item => {
    const w = { en: item[0], ru: item[1], pos: item[2], topic: topic.id, ex: item[3], exRu: item[4] };
    data.WORDS.push(w);
    data.byWord[w.en.toLowerCase()] = w;
  }));
})();

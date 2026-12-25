/* Слова C1: темы, которых не было раньше.
   Формат: [слово, перевод, часть речи, пример, перевод примера].
   Меняешь список — запусти node tests/data-test.mjs. */
(function () {
  'use strict';
  const E = (window.E = window.E || {});
  const data = (E.data = E.data || {});

  const TOPICS = [
    { id: 'academic', title: 'Учёба и наука', words: [
      ['hypothesis', 'гипотеза', 'сущ.', 'Our hypothesis explains why the bees disappear.', 'Наша гипотеза объясняет, почему исчезают пчёлы.'],
      ['method', 'метод', 'сущ.', 'Their method saves the whole team many hours.', 'Их метод экономит всей команде много часов.'],
      ['conclusion', 'вывод', 'сущ.', 'We reached the same conclusion from different facts.', 'Мы пришли к одному выводу из разных фактов.'],
      ['scholar', 'учёный', 'сущ.', 'Every serious scholar knows this old debate.', 'Каждый серьёзный учёный знает этот старый спор.'],
      ['lecture', 'лекция', 'сущ.', 'The lecture was long, but nobody left early.', 'Лекция была длинной, но никто не ушёл раньше.'],
      ['citation', 'ссылка на источник', 'сущ.', 'The paper is strong, but the citation is missing.', 'Работа сильная, но ссылка на источник отсутствует.'],
      ['thesis', 'диссертация', 'сущ.', 'He wrote his thesis in only eight months.', 'Он написал диссертацию всего за восемь месяцев.'],
      ['curriculum', 'учебная программа', 'сущ.', 'The new curriculum gives students more free time.', 'Новая учебная программа даёт студентам больше свободного времени.'],
      ['observe', 'наблюдать', 'глаг.', 'We observe the birds from the same window.', 'Мы наблюдаем за птицами из одного и того же окна.'],
      ['rigorous', 'тщательный', 'прил.', 'Their rigorous review found several small mistakes.', 'Их тщательная проверка нашла несколько мелких ошибок.'],
      ['abstract', 'аннотация', 'сущ.', 'The abstract summarises the whole paper.', 'Аннотация кратко передаёт всю статью.'],
      ['seminar', 'семинар', 'сущ.', 'We discussed the paper at the seminar.', 'Мы обсуждали статью на семинаре.'],
      ['tuition', 'плата за обучение', 'сущ.', 'Tuition fees have risen this year.', 'Плата за обучение выросла в этом году.'],
      ['draft', 'черновик', 'сущ.', 'Write a first draft, then edit it.', 'Напиши первый черновик, потом правь его.'],
      ['feedback', 'обратная связь', 'сущ.', 'The teacher gave me useful feedback.', 'Преподаватель дал мне полезную обратную связь.']
    ]},
    { id: 'business', title: 'Бизнес и деньги', words: [
      ['revenue', 'выручка', 'сущ.', 'Our revenue grew by ten percent last year.', 'Наша выручка выросла на десять процентов в прошлом году.'],
      ['profit', 'прибыль', 'сущ.', 'The shop made a small profit this winter.', 'Магазин получил небольшую прибыль этой зимой.'],
      ['invest', 'вкладывать', 'глаг.', 'They invest half of their income in tools.', 'Они вкладывают половину дохода в инструменты.'],
      ['budget', 'бюджет', 'сущ.', 'Our budget is tight, so we travel by bus.', 'Наш бюджет ограничен, поэтому мы едем на автобусе.'],
      ['negotiate', 'вести переговоры', 'глаг.', 'We negotiate with three suppliers every spring.', 'Каждую весну мы ведём переговоры с тремя поставщиками.'],
      ['shareholder', 'акционер', 'сущ.', 'The main shareholder lives in another country.', 'Основной акционер живёт в другой стране.'],
      ['invoice', 'счёт на оплату', 'сущ.', 'Please send the invoice to my new address.', 'Пожалуйста, отправьте счёт на мой новый адрес.'],
      ['entrepreneur', 'предприниматель', 'сущ.', 'She became an entrepreneur at the age of nineteen.', 'Она стала предпринимательницей в девятнадцать лет.'],
      ['merger', 'слияние компаний', 'сущ.', 'The merger made both companies much stronger.', 'Слияние сделало обе компании значительно сильнее.'],
      ['stakeholder', 'заинтересованная сторона', 'сущ.', 'Every stakeholder received the plan before the meeting.', 'Каждая заинтересованная сторона получила план до встречи.'],
      ['venture', 'рискованное дело', 'сущ.', 'Their new venture starts with a tiny shop.', 'Их новое дело начинается с крошечного магазина.'],
      ['turnover', 'текучесть кадров', 'сущ.', 'High turnover is a sign of deeper trouble.', 'Высокая текучесть кадров — признак более глубоких проблем.'],
      ['profitable', 'прибыльный', 'прил.', 'Small changes made the whole business profitable.', 'Небольшие изменения сделали весь бизнес прибыльным.'],
      ['asset', 'актив, ценность', 'сущ.', 'The old building is their main asset.', 'Старое здание — их главный актив.'],
      ['loan', 'кредит', 'сущ.', 'They took a loan to open the shop.', 'Они взяли кредит, чтобы открыть магазин.']
    ]},
    { id: 'abstract', title: 'Абстрактные понятия', words: [
      ['essence', 'суть', 'сущ.', 'The essence of her idea fits in one line.', 'Суть её идеи укладывается в одну строку.'],
      ['notion', 'представление', 'сущ.', 'That notion sounds romantic but is simply false.', 'Это представление звучит романтично, но просто неверно.'],
      ['concept', 'концепция', 'сущ.', 'The concept is simple, yet people miss it.', 'Концепция проста, но люди её не замечают.'],
      ['perception', 'восприятие', 'сущ.', 'Our perception of time depends on attention.', 'Наше восприятие времени зависит от внимания.'],
      ['awareness', 'осознанность', 'сущ.', 'Quiet walks slowly build awareness of small feelings.', 'Тихие прогулки постепенно развивают осознанность мелких чувств.'],
      ['paradox', 'парадокс', 'сущ.', 'The paradox is that more choice brings less joy.', 'Парадокс в том, что больше выбора приносит меньше радости.'],
      ['insight', 'понимание', 'сущ.', 'One honest talk gave me real insight.', 'Один честный разговор дал мне настоящее понимание.'],
      ['implication', 'следствие', 'сущ.', 'The implication is clear: we must change first.', 'Следствие очевидно: сначала меняться должны мы.'],
      ['assumption', 'предположение', 'сущ.', 'Your whole plan rests on one wrong assumption.', 'Весь твой план держится на одном неверном предположении.'],
      ['framework', 'система, структура', 'сущ.', 'A clear framework helps beginners stay calm.', 'Понятная структура помогает новичкам сохранять спокойствие.'],
      ['dimension', 'измерение, аспект', 'сущ.', 'Money adds a quiet dimension to every decision.', 'Деньги добавляют тихое измерение каждому решению.'],
      ['threshold', 'порог', 'сущ.', 'My threshold for noise is very low today.', 'Мой порог к шуму сегодня очень низкий.'],
      ['tendency', 'склонность', 'сущ.', 'I have a tendency to worry too early.', 'У меня есть склонность волноваться слишком рано.'],
      ['vague', 'расплывчатый', 'прил.', 'His answer was vague and slightly defensive.', 'Его ответ был расплывчатым и слегка защитным.'],
      ['inevitable', 'неизбежный', 'прил.', 'Some tiredness is inevitable after long work.', 'Некоторая усталость неизбежна после долгой работы.']
    ]},
    { id: 'psychology', title: 'Психология', words: [
      ['cognition', 'познание, мышление', 'сущ.', 'Sleep clearly improves cognition and steady mood.', 'Сон явно улучшает мышление и ровное настроение.'],
      ['empathy', 'сопереживание', 'сущ.', 'Real empathy costs nothing and changes whole conversations.', 'Настоящее сопереживание ничего не стоит и меняет весь разговор.'],
      ['trauma', 'травма, потрясение', 'сущ.', 'She spoke about her trauma without any self-pity.', 'Она говорила о своей травме без жалости к себе.'],
      ['motivation', 'мотивация', 'сущ.', 'My motivation drops sharply after two sleepless nights.', 'Моя мотивация резко падает после двух бессонных ночей.'],
      ['resilience', 'устойчивость, стойкость', 'сущ.', 'Her resilience impressed everyone during that difficult year.', 'Её стойкость впечатлила всех в тот трудный год.'],
      ['compulsion', 'навязчивое влечение', 'сущ.', 'He felt a strange compulsion to check the door.', 'Он чувствовал странное навязчивое желание проверить дверь.'],
      ['attachment', 'привязанность', 'сущ.', 'Early attachment shapes how children meet new people.', 'Ранняя привязанность определяет, как дети встречают новых людей.'],
      ['temperament', 'темперамент', 'сущ.', 'His calm temperament helps during long, noisy meetings.', 'Его спокойный темперамент помогает на долгих шумных встречах.'],
      ['phobia', 'фобия', 'сущ.', 'A small phobia can grow into daily avoidance.', 'Небольшая фобия может вырасти в ежедневное избегание.'],
      ['burnout', 'выгорание', 'сущ.', 'Quiet burnout crept in after months of overtime.', 'Тихое выгорание подкралось после месяцев переработок.'],
      ['catharsis', 'катарсис, очищение', 'сущ.', 'Writing the letter gave me a quiet catharsis.', 'Написание письма дало мне тихое облегчение.'],
      ['aversion', 'отвращение, неприязнь', 'сущ.', 'I felt sudden aversion to that sweet smell.', 'Я почувствовал внезапное отвращение к тому сладкому запаху.'],
      ['introspection', 'самонаблюдение', 'сущ.', 'Honest introspection often starts with one simple question.', 'Честное самонаблюдение часто начинается с одного простого вопроса.'],
      ['suppress', 'подавлять', 'глаг.', 'We suppress feelings until they return much louder.', 'Мы подавляем чувства, пока они не возвращаются гораздо громче.'],
      ['cope', 'справляться', 'глаг.', 'Short walks help me cope with heavy weeks.', 'Короткие прогулки помогают мне справляться с тяжёлыми неделями.']
    ]},
    { id: 'education', title: 'Образование', words: [
      ['literacy', 'грамотность', 'сущ.', 'Adult literacy classes fill up very quickly here.', 'Занятия по грамотности для взрослых здесь заполняются очень быстро.'],
      ['numeracy', 'счётная грамотность', 'сущ.', 'Basic numeracy matters more than people usually admit.', 'Базовая счётная грамотность важнее, чем обычно признают.'],
      ['syllabus', 'учебный план курса', 'сущ.', 'The syllabus lists every reading for the term.', 'Учебный план курса перечисляет всё чтение на семестр.'],
      ['enrolment', 'зачисление, запись', 'сущ.', 'Enrolment for the evening course closes next Friday.', 'Запись на вечерний курс закрывается в следующую пятницу.'],
      ['pedagogy', 'педагогика', 'сущ.', 'Her pedagogy mixes quiet reading with loud debates.', 'Её педагогика смешивает тихое чтение с громкими спорами.'],
      ['mentor', 'наставник', 'сущ.', 'A patient mentor saved me months of guessing.', 'Терпеливый наставник сберёг мне месяцы догадок.'],
      ['tutor', 'репетитор', 'сущ.', 'My tutor explains grammar without any rush.', 'Мой репетитор объясняет грамматику без всякой спешки.'],
      ['aptitude', 'способность, склонность', 'сущ.', 'He showed real aptitude for difficult languages.', 'Он показал настоящую способность к трудным языкам.'],
      ['dissertation', 'дипломная работа', 'сущ.', 'Her dissertation explores how children learn metaphors.', 'Её работа исследует, как дети усваивают метафоры.'],
      ['scholarship', 'стипендия', 'сущ.', 'The scholarship covers tuition and a small room.', 'Стипендия покрывает плату за обучение и маленькую комнату.'],
      ['vocational', 'профессиональный', 'прил.', 'Vocational courses teach skills you use daily.', 'Профессиональные курсы дают навыки, которые нужны каждый день.'],
      ['truancy', 'прогулы', 'сущ.', 'Truancy rose after the bus route was cut.', 'Прогулы выросли после отмены автобусного маршрута.'],
      ['dropout', 'отсев', 'сущ.', 'The dropout rate fell after teachers started calling families.', 'Доля отсева упала после того, как учителя начали звонить семьям.'],
      ['qualification', 'квалификация', 'сущ.', 'A teaching qualification opens several quiet doors.', 'Педагогическая квалификация открывает несколько тихих дверей.'],
      ['cohort', 'поток учащихся', 'сущ.', 'This cohort finishes the course in two years.', 'Этот поток заканчивает курс через два года.']
    ]},
    { id: 'economics', title: 'Экономика', words: [
      ['inflation', 'инфляция', 'сущ.', 'Inflation quietly ate half of our small savings.', 'Инфляция тихо съела половину наших небольших сбережений.'],
      ['recession', 'спад, рецессия', 'сущ.', 'The recession closed three shops on our street.', 'Спад закрыл три магазина на нашей улице.'],
      ['subsidy', 'субсидия', 'сущ.', 'A small subsidy keeps the village bus running.', 'Небольшая субсидия держит деревенский автобус на ходу.'],
      ['tariff', 'пошлина', 'сущ.', 'The new tariff raised prices on imported steel.', 'Новая пошлина подняла цены на ввозимую сталь.'],
      ['monopoly', 'монополия', 'сущ.', 'One firm holds a near monopoly on local water.', 'Одна фирма держит почти монополию на местную воду.'],
      ['deficit', 'дефицит', 'сущ.', 'The budget deficit grew again this spring.', 'Дефицит бюджета снова вырос этой весной.'],
      ['surplus', 'излишек, профицит', 'сущ.', 'They sold the surplus grain at the autumn market.', 'Они продали излишек зерна на осеннем рынке.'],
      ['austerity', 'жёсткая экономия', 'сущ.', 'Years of austerity left the library short of staff.', 'Годы жёсткой экономии оставили библиотеку без работников.'],
      ['stimulus', 'стимулирующая мера', 'сущ.', 'The stimulus helped small shops survive the winter.', 'Стимулирующие меры помогли маленьким магазинам пережить зиму.'],
      ['liquidity', 'ликвидность', 'сущ.', 'Banks worried about liquidity during that short panic.', 'Банки беспокоились о ликвидности в ту короткую панику.'],
      ['dividend', 'дивиденд', 'сущ.', 'The company paid a modest dividend this year.', 'Компания выплатила скромный дивиденд в этом году.'],
      ['commodity', 'сырьевой товар', 'сущ.', 'Coffee is a commodity traded across many borders.', 'Кофе — сырьевой товар, которым торгуют через много границ.'],
      ['speculation', 'спекуляция, домыслы', 'сущ.', 'Wild speculation pushed the price up for weeks.', 'Бурные спекуляции неделями подталкивали цену вверх.'],
      ['stagnation', 'застой', 'сущ.', 'Long stagnation made young workers move abroad.', 'Долгий застой заставил молодых работников уехать за границу.'],
      ['volatility', 'нестабильность, волатильность', 'сущ.', 'Currency volatility makes long contracts hard to plan.', 'Колебания валюты мешают планировать долгие контракты.']
    ]},
    { id: 'media-discourse', title: 'Медиа и риторика', words: [
      ['propaganda', 'пропаганда', 'сущ.', 'Wartime propaganda used simple pictures and loud slogans.', 'Военная пропаганда использовала простые картинки и громкие лозунги.'],
      ['framing', 'подача, рамка', 'сущ.', 'Careful framing turns the same fact into different stories.', 'Аккуратная подача превращает один факт в разные истории.'],
      ['spin', 'выгодная подача', 'сущ.', 'The minister put a clever spin on bad news.', 'Министр придал плохим новостям ловкую выгодную подачу.'],
      ['discourse', 'дискурс, обсуждение', 'сущ.', 'Public discourse became louder and much less patient.', 'Публичный дискурс стал громче и куда менее терпеливым.'],
      ['disinformation', 'дезинформация', 'сущ.', 'Disinformation spreads faster than any careful correction.', 'Дезинформация распространяется быстрее любого аккуратного опровержения.'],
      ['polarisation', 'поляризация', 'сущ.', 'Growing polarisation makes quiet compromise almost impossible.', 'Растущая поляризация делает тихий компромисс почти невозможным.'],
      ['pundit', 'обозреватель', 'сущ.', 'One famous pundit predicted the opposite again.', 'Один известный обозреватель снова предсказал обратное.'],
      ['editorial', 'передовица', 'сущ.', 'The editorial called for calm and honest numbers.', 'Передовица призывала к спокойствию и честным цифрам.'],
      ['satire', 'сатира', 'сущ.', 'Good satire exposes fear without naming any enemy.', 'Хорошая сатира вскрывает страх, не называя врага.'],
      ['slander', 'клевета (устная)', 'сущ.', 'He sued the paper for slander last spring.', 'Прошлой весной он подал в суд на газету за клевету.'],
      ['libel', 'клевета в печати', 'сущ.', 'The magazine settled the libel case quietly.', 'Журнал тихо урегулировал дело о клевете.'],
      ['euphemism', 'эвфемизм', 'сущ.', 'That phrase is a polite euphemism for sacking people.', 'Эта фраза — вежливый эвфемизм для увольнения людей.'],
      ['clickbait', 'кликбейт', 'сущ.', 'Headlines full of clickbait slowly destroy reader trust.', 'Заголовки, полные кликбейта, постепенно разрушают доверие читателей.'],
      ['jargon', 'профессиональный жаргон', 'сущ.', 'Technical jargon hides simple ideas from ordinary readers.', 'Технический жаргон прячет простые идеи от обычных читателей.'],
      ['hype', 'ажиотаж, шумиха', 'сущ.', 'The launch hype faded within two short weeks.', 'Ажиотаж вокруг запуска угас за две короткие недели.']
    ]}
  ];

  data.TOPICS = data.TOPICS.concat(TOPICS);
  TOPICS.forEach(topic => topic.words.forEach(item => {
    const w = { en: item[0], ru: item[1], pos: item[2], topic: topic.id, ex: item[3], exRu: item[4] };
    data.WORDS.push(w);
    data.byWord[w.en.toLowerCase()] = w;
  }));
})();

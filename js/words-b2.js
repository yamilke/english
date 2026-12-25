/* Слова B2: медиа, экология, наука и техника. */
(function () {
  'use strict';
  const E = (window.E = window.E || {});
  const data = (E.data = E.data || {});

  const TOPICS = [
    { id: 'media', title: 'Медиа и новости', words: [
      ['media', 'медиа, СМИ', 'сущ.', 'The media reported the story first.', 'СМИ сообщили об этой истории первыми.'],
      ['bias', 'предвзятость', 'сущ.', 'The article shows a clear bias.', 'В статье видна явная предвзятость.'],
      ['headline', 'заголовок', 'сущ.', 'The headline was very misleading.', 'Заголовок был очень обманчивым.'],
      ['broadcast', 'транслировать', 'глаг.', 'They broadcast the match live.', 'Они транслировали матч в прямом эфире.'],
      ['journalist', 'журналист', 'сущ.', 'The journalist asked difficult questions.', 'Журналист задавал трудные вопросы.'],
      ['source', 'источник', 'сущ.', 'Check the source of this information.', 'Проверь источник этой информации.'],
      ['coverage', 'освещение (в СМИ)', 'сущ.', 'The event got wide coverage.', 'Это событие широко осветили.'],
      ['advertise', 'рекламировать', 'глаг.', 'They advertise online every day.', 'Они рекламируют себя в интернете каждый день.'],
      ['subscribe', 'подписываться', 'глаг.', 'I subscribe to two magazines.', 'Я выписываю два журнала.'],
      ['publish', 'публиковать', 'глаг.', 'They publish a new issue monthly.', 'Они выпускают новый номер каждый месяц.'],
      ['rumour', 'слух', 'сущ.', 'The rumour spread across the internet.', 'Слух разлетелся по интернету.'],
      ['censor', 'цензурировать', 'глаг.', 'Some countries censor the news.', 'Некоторые страны цензурируют новости.'],
      ['scandal', 'скандал', 'сущ.', 'The scandal destroyed his career.', 'Скандал разрушил его карьеру.'],
      ['credible', 'достоверный', 'прил.', 'We need a credible witness.', 'Нам нужен достоверный свидетель.'],
      ['audience', 'аудитория, зрители', 'сущ.', 'The audience loved the show.', 'Зрителям очень понравилось шоу.'],
      ['tabloid', 'бульварная газета', 'сущ.', 'That tabloid loves fake stories.', 'Эта бульварная газета обожает выдуманные истории.']
    ]},
    { id: 'environment', title: 'Экология', words: [
      ['environment', 'окружающая среда', 'сущ.', 'We must protect the environment.', 'Мы должны беречь окружающую среду.'],
      ['sustainable', 'устойчивый, экологичный', 'прил.', 'They want a sustainable food system.', 'Они хотят устойчивую продовольственную систему.'],
      ['pollution', 'загрязнение', 'сущ.', 'Air pollution is a big problem.', 'Загрязнение воздуха — большая проблема.'],
      ['climate', 'климат', 'сущ.', 'The climate is changing fast.', 'Климат быстро меняется.'],
      ['recycle', 'перерабатывать', 'глаг.', 'We recycle glass and paper.', 'Мы перерабатываем стекло и бумагу.'],
      ['waste', 'отходы', 'сущ.', 'The factory produces too much waste.', 'Завод производит слишком много отходов.'],
      ['renewable', 'возобновляемый', 'прил.', 'Solar power is a renewable source.', 'Солнечная энергия — возобновляемый источник.'],
      ['carbon', 'углерод', 'сущ.', 'We need to reduce our carbon output.', 'Нам нужно сократить выбросы углерода.'],
      ['energy', 'энергия', 'сущ.', 'Solar energy is getting cheaper.', 'Солнечная энергия становится дешевле.'],
      ['drought', 'засуха', 'сущ.', 'The drought lasted all summer.', 'Засуха продолжалась всё лето.'],
      ['species', 'биологический вид', 'сущ.', 'Many species are disappearing.', 'Многие виды исчезают.'],
      ['protect', 'защищать', 'глаг.', 'We must protect wild animals.', 'Мы должны защищать диких животных.'],
      ['plastic', 'пластик', 'сущ.', 'Plastic stays in the ocean for years.', 'Пластик остаётся в океане на годы.'],
      ['flood', 'наводнение', 'сущ.', 'The flood destroyed many homes.', 'Наводнение разрушило много домов.'],
      ['deforestation', 'вырубка лесов', 'сущ.', 'Deforestation changes the local weather.', 'Вырубка лесов меняет местный климат.'],
      ['ecosystem', 'экосистема', 'сущ.', 'The whole ecosystem depends on water.', 'Вся экосистема зависит от воды.']
    ]},
    { id: 'science', title: 'Наука и техника', words: [
      ['research', 'исследование', 'сущ.', 'Her research takes three years.', 'Её исследование занимает три года.'],
      ['experiment', 'эксперимент', 'сущ.', 'The experiment failed again.', 'Эксперимент снова не удался.'],
      ['discover', 'открывать, обнаруживать', 'глаг.', 'Scientists discover new stars every year.', 'Учёные каждый год открывают новые звёзды.'],
      ['invent', 'изобретать', 'глаг.', 'He wants to invent a cheap battery.', 'Он хочет изобрести дешёвую батарею.'],
      ['theory', 'теория', 'сущ.', 'This theory explains the data.', 'Эта теория объясняет данные.'],
      ['evidence', 'доказательство', 'сущ.', 'There is no evidence for that.', 'Для этого нет доказательств.'],
      ['laboratory', 'лаборатория', 'сущ.', 'The laboratory is on the third floor.', 'Лаборатория на третьем этаже.'],
      ['data', 'данные', 'сущ.', 'The data look surprisingly clear.', 'Данные выглядят на удивление ясно.'],
      ['digital', 'цифровой', 'прил.', 'We live in a digital age.', 'Мы живём в цифровую эпоху.'],
      ['device', 'устройство', 'сущ.', 'This device measures the temperature.', 'Это устройство измеряет температуру.'],
      ['artificial', 'искусственный', 'прил.', 'Artificial light confuses birds.', 'Искусственный свет путает птиц.'],
      ['engineer', 'инженер', 'сущ.', 'An engineer designed this bridge.', 'Этот мост спроектировал инженер.'],
      ['software', 'программное обеспечение', 'сущ.', 'The software needs an update.', 'Программное обеспечение нужно обновить.'],
      ['innovation', 'инновация', 'сущ.', 'This innovation saves a lot of energy.', 'Эта инновация экономит много энергии.'],
      ['analysis', 'анализ', 'сущ.', 'The analysis took two weeks.', 'Анализ занял две недели.'],
      ['physics', 'физика', 'сущ.', 'Physics was my favourite subject.', 'Физика была моим любимым предметом.']
    ]},
    { id: 'money-banking', title: 'Деньги и банки', words: [
      ['credit', 'кредит, рассрочка', 'сущ.', 'She bought the car on credit.', 'Она купила машину в кредит.'],
      ['savings', 'сбережения', 'сущ.', 'Her savings slowly grew over three quiet years.', 'Её сбережения медленно росли три спокойных года.'],
      ['debt', 'долг', 'сущ.', 'He paid the last debt in June.', 'Он закрыл последний долг в июне.'],
      ['tax', 'налог', 'сущ.', 'The new tax starts next April.', 'Новый налог вводится в апреле.'],
      ['premium', 'страховой взнос', 'сущ.', 'The monthly premium went up again.', 'Ежемесячный взнос снова вырос.'],
      ['account', 'счёт в банке', 'сущ.', 'I opened a new account at that bank.', 'Я открыл новый счёт в том банке.'],
      ['withdraw', 'снимать со счёта', 'глаг.', 'I withdraw cash only once a week.', 'Я снимаю наличные только раз в неделю.'],
      ['deposit', 'класть на счёт', 'глаг.', 'Please deposit the money before Friday noon.', 'Пожалуйста, положите деньги на счёт до полудня пятницы.'],
      ['currency', 'валюта', 'сущ.', 'The local currency changed its name last year.', 'Местная валюта сменила название в прошлом году.'],
      ['exchange', 'обменивать', 'глаг.', 'We exchange money at the airport desk.', 'Мы обмениваем деньги у стойки в аэропорту.'],
      ['fee', 'комиссия, плата', 'сущ.', 'The bank charges a small monthly fee.', 'Банк берёт небольшую ежемесячную комиссию.'],
      ['discount', 'скидка', 'сущ.', 'They offered a small discount for students.', 'Студентам предложили небольшую скидку.'],
      ['afford', 'позволить себе', 'глаг.', 'We cannot afford a bigger flat now.', 'Сейчас мы не можем позволить себе квартиру больше.'],
      ['borrow', 'брать в долг', 'глаг.', 'May I borrow a little money today?', 'Можно я сегодня займу немного денег?'],
      ['owe', 'быть должным', 'глаг.', 'I still owe him twenty pounds.', 'Я всё ещё должен ему двадцать фунтов.'],
      ['wealth', 'богатство', 'сущ.', 'His wealth grew quietly over the years.', 'Его богатство тихо росло год за годом.'],
      ['pension', 'пенсия', 'сущ.', 'Her pension covers the rent and food.', 'Её пенсии хватает на аренду и еду.'],
      ['interest', 'процент по вкладу', 'сущ.', 'The interest on that loan is high.', 'Процент по тому кредиту высокий.']
    ]},
    { id: 'law-rules', title: 'Право и правила', words: [
      ['court', 'суд', 'сущ.', 'The case goes to court next Monday.', 'Дело идёт в суд в следующий понедельник.'],
      ['lawyer', 'юрист, адвокат', 'сущ.', 'Her lawyer asked for more time.', 'Её адвокат попросил больше времени.'],
      ['legal', 'законный', 'прил.', 'Is this old contract still legal?', 'Этот старый договор всё ещё законен?'],
      ['offence', 'правонарушение', 'сущ.', 'Driving without lights is a serious offence.', 'Езда без огней — серьёзное правонарушение.'],
      ['fine', 'штраф', 'сущ.', 'He had to pay a heavy fine.', 'Ему пришлось заплатить крупный штраф.'],
      ['witness', 'свидетель', 'сущ.', 'One witness described the whole scene clearly.', 'Один свидетель ясно описал всю картину.'],
      ['guilty', 'виновный', 'прил.', 'The jury found him guilty at last.', 'В конце концов присяжные признали его виновным.'],
      ['innocent', 'невиновный', 'прил.', 'She insisted she was completely innocent.', 'Она настаивала, что полностью невиновна.'],
      ['trial', 'судебный процесс', 'сущ.', 'The trial lasted almost three long weeks.', 'Процесс длился почти три долгие недели.'],
      ['jury', 'присяжные', 'сущ.', 'The jury reached a quick decision.', 'Присяжные быстро приняли решение.'],
      ['arrest', 'задерживать', 'глаг.', 'They arrest people for small things here.', 'Здесь людей задерживают за мелкие проступки.'],
      ['charge', 'обвинение', 'сущ.', 'He faces a serious charge this week.', 'На этой неделе ему предъявляют серьёзное обвинение.'],
      ['sentence', 'приговор', 'сущ.', 'The judge gave a short sentence.', 'Судья вынес короткий приговор.'],
      ['judge', 'судья', 'сущ.', 'The judge listened quietly to both sides.', 'Судья спокойно выслушал обе стороны.'],
      ['prohibit', 'запрещать', 'глаг.', 'The rules prohibit smoking inside the building.', 'Правила запрещают курить внутри здания.'],
      ['forbid', 'запрещать, не разрешать', 'глаг.', 'The school rules forbid mobile phones.', 'Школьные правила не разрешают мобильные телефоны.'],
      ['permit', 'разрешать', 'глаг.', 'They permit visitors only on Sunday mornings.', 'Посетителей пускают только по воскресеньям утром.'],
      ['obey', 'подчиняться, соблюдать', 'глаг.', 'We must obey the local traffic rules.', 'Мы должны соблюдать местные правила движения.']
    ]},
    { id: 'politics', title: 'Политика и общество', words: [
      ['election', 'выборы', 'сущ.', 'The election takes place in early spring.', 'Выборы проходят ранней весной.'],
      ['vote', 'голосовать', 'глаг.', 'Millions of people vote in November.', 'Миллионы людей голосуют в ноябре.'],
      ['policy', 'политика, курс', 'сущ.', 'The new policy helps small local farmers.', 'Новая политика помогает мелким местным фермерам.'],
      ['protest', 'протест', 'сущ.', 'The protest stayed peaceful all afternoon.', 'Протест оставался мирным весь день.'],
      ['reform', 'реформа', 'сущ.', 'The reform changed how schools are funded.', 'Реформа изменила финансирование школ.'],
      ['minister', 'министр', 'сущ.', 'The minister promised more money for hospitals.', 'Министр обещал больше денег больницам.'],
      ['parliament', 'парламент', 'сущ.', 'The parliament meets again on Tuesday morning.', 'Парламент снова заседает во вторник утром.'],
      ['campaign', 'кампания', 'сущ.', 'Her campaign focused on cheaper housing.', 'Её кампания была посвящена более дешёвому жилью.'],
      ['candidate', 'кандидат', 'сущ.', 'Every candidate spoke for ten short minutes.', 'Каждый кандидат говорил десять коротких минут.'],
      ['democracy', 'демократия', 'сущ.', 'True democracy needs patience and honest people.', 'Настоящей демократии нужны терпение и честные люди.'],
      ['opposition', 'оппозиция', 'сущ.', 'The opposition voted against the new budget.', 'Оппозиция проголосовала против нового бюджета.'],
      ['majority', 'большинство', 'сущ.', 'A small majority supported the final plan.', 'Небольшое большинство поддержало итоговый план.'],
      ['debate', 'дебаты', 'сущ.', 'The debate lasted four noisy hours.', 'Дебаты длились четыре шумных часа.'],
      ['corruption', 'коррупция', 'сущ.', 'Quiet corruption makes honest business impossible.', 'Тихая коррупция делает честный бизнес невозможным.'],
      ['official', 'чиновник', 'сущ.', 'One official refused to answer the question.', 'Один чиновник отказался отвечать на вопрос.'],
      ['petition', 'петиция', 'сущ.', 'Thousands signed the petition for cleaner water.', 'Тысячи людей подписали петицию за чистую воду.'],
      ['taxpayer', 'налогоплательщик', 'сущ.', 'Every taxpayer deserves a clear explanation.', 'Каждый налогоплательщик заслуживает ясного объяснения.'],
      ['treaty', 'договор, соглашение', 'сущ.', 'Both sides signed the treaty in June.', 'Обе стороны подписали соглашение в июне.']
    ]},
    { id: 'technology', title: 'Технологии и интернет', words: [
      ['algorithm', 'алгоритм', 'сущ.', 'The algorithm suggests videos I never wanted.', 'Алгоритм предлагает видео, которых я не хотел.'],
      ['network', 'сеть', 'сущ.', 'The whole network went down at noon.', 'Вся сеть упала в полдень.'],
      ['security', 'безопасность', 'сущ.', 'Good security protects both data and people.', 'Хорошая безопасность защищает и данные, и людей.'],
      ['database', 'база данных', 'сущ.', 'The database holds every old customer record.', 'База данных хранит каждую старую запись клиента.'],
      ['update', 'обновлять', 'глаг.', 'Please update the app before Friday.', 'Пожалуйста, обнови приложение до пятницы.'],
      ['download', 'скачивать', 'глаг.', 'I download the files every Sunday morning.', 'Я скачиваю файлы каждое воскресенье утром.'],
      ['upload', 'загружать', 'глаг.', 'She will upload the photos tonight.', 'Сегодня вечером она загрузит фотографии.'],
      ['browser', 'браузер', 'сущ.', 'My browser keeps closing without any warning.', 'Мой браузер закрывается без предупреждения.'],
      ['server', 'сервер', 'сущ.', 'The server was slow all day yesterday.', 'Вчера сервер был медленным весь день.'],
      ['encrypt', 'шифровать', 'глаг.', 'They encrypt every message before sending it.', 'Они шифруют каждое сообщение перед отправкой.'],
      ['hacker', 'хакер', 'сущ.', 'A hacker tried to open the account.', 'Хакер попытался открыть счёт.'],
      ['malware', 'вредоносная программа', 'сущ.', 'The malware deleted half of the files.', 'Вредоносная программа удалила половину файлов.'],
      ['backup', 'резервная копия', 'сущ.', 'Keep a backup on a separate drive.', 'Держи резервную копию на отдельном диске.'],
      ['wireless', 'беспроводной', 'прил.', 'The wireless connection works upstairs only.', 'Беспроводное соединение работает только наверху.'],
      ['stream', 'транслировать', 'глаг.', 'They stream the concert every summer night.', 'Они транслируют концерт каждый летний вечер.'],
      ['click', 'щёлкать, нажимать', 'глаг.', 'Just click the green button twice.', 'Просто нажми на зелёную кнопку дважды.'],
      ['search', 'искать', 'глаг.', 'I search the library almost every day.', 'Я ищу в библиотеке почти каждый день.'],
      ['access', 'получать доступ', 'глаг.', 'You cannot access these files without permission.', 'Без разрешения ты не получишь доступ к этим файлам.']
    ]}
  ];

  data.TOPICS = data.TOPICS.concat(TOPICS);
  TOPICS.forEach(topic => topic.words.forEach(item => {
    const w = { en: item[0], ru: item[1], pos: item[2], topic: topic.id, ex: item[3], exRu: item[4] };
    data.WORDS.push(w);
    data.byWord[w.en.toLowerCase()] = w;
  }));
})();

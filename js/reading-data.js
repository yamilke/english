/* Тексты для чтения с вопросами на понимание.
   Уровни: a1, a2, b1, b2, c1, c2.
   Формат: { id, level, title, text, questions: [{ q, options, a, why }] }.
   Тексты на английском, вопросы и пояснения — по-русски, a — индекс верного ответа. */
(function () {
  'use strict';
  const E = (window.E = window.E || {});
  const data = (E.data = E.data || {});

  data.READING = [
    {
      id: 'r-a1-1',
      level: 'a1',
      title: 'Мой день',
      text: 'My name is Anna. I get up at seven o\'clock. I have breakfast and go to work by bus. I work in a small shop. At six I come home and cook dinner. In the evening I read a book or watch TV. I go to bed at eleven.',
      questions: [
        { q: 'Во сколько Анна встаёт?', options: ['В шесть', 'В семь', 'В одиннадцать'], a: 1, why: 'В тексте: «I get up at seven o\'clock».' },
        { q: 'Как она добирается до работы?', options: ['Пешком', 'На машине', 'На автобусе'], a: 2, why: 'Она говорит: «go to work by bus».' },
        { q: 'Что Анна делает вечером?', options: ['Читает или смотрит телевизор', 'Работает в магазине', 'Готовит завтрак'], a: 0, why: '«In the evening I read a book or watch TV» — завтрак она готовит утром.' }
      ]
    },
    {
      id: 'r-a1-2',
      level: 'a1',
      title: 'Моя семья',
      text: 'My family is not big. There are four people: my mother, my father, my sister and me. We live in a flat near the park. My mother is a nurse and my father is a driver. My sister is ten. She likes dogs and ice cream. On Sundays we have dinner together.',
      questions: [
        { q: 'Сколько человек в семье?', options: ['Три', 'Четыре', 'Пять'], a: 1, why: 'Перечислены мама, папа, сестра и сам автор — четыре.' },
        { q: 'Кто работает медсестрой?', options: ['Мама', 'Папа', 'Сестра'], a: 0, why: '«My mother is a nurse», а папа — водитель.' },
        { q: 'Чем семья занимается по воскресеньям?', options: ['Гуляет в парке', 'Едет к бабушке', 'Ужинает вместе'], a: 2, why: '«On Sundays we have dinner together» — про бабушку в тексте нет.' }
      ]
    },
    {
      id: 'r-a2-1',
      level: 'a2',
      title: 'В супермаркете',
      text: 'Last Saturday I went to the supermarket with my friend Kate. We needed food for the week, because Kate\'s parents were coming to visit her. The shop was very busy. We bought bread, milk, eggs, some chicken and two big bags of apples. Kate wanted a chocolate cake, but it was too expensive, so we took a cheaper one. We paid at the self-checkout and carried everything home in a taxi. Next time we will go early in the morning.',
      questions: [
        { q: 'Зачем друзья пошли в супермаркет?', options: ['Купить еду на неделю', 'Купить подарок', 'Просто погулять'], a: 0, why: '«We needed food for the week» — к Кейт приезжали родители.' },
        { q: 'Почему они не купили шоколадный торт?', options: ['Он был невкусный', 'Его не было в магазине', 'Он был слишком дорогой'], a: 2, why: '«it was too expensive, so we took a cheaper one».' },
        { q: 'Как они доставили покупки домой?', options: ['На автобусе', 'На такси', 'Пешком'], a: 1, why: '«carried everything home in a taxi».' }
      ]
    },
    {
      id: 'r-a2-2',
      level: 'a2',
      title: 'Мой город',
      text: 'I live in a small town in the north of the country. It is quiet and green, and there is a river near the centre. In summer many people come here to walk and swim. There are two schools, a library and a modern sports centre. My favourite place is the old market, where farmers sell vegetables and honey. The town is not famous, but I like it.',
      questions: [
        { q: 'Где находится город?', options: ['На севере страны', 'На юге страны', 'На берегу моря'], a: 0, why: '«in a small town in the north of the country».' },
        { q: 'Почему летом сюда приезжает много людей?', options: ['На работу', 'Гулять и купаться', 'На выставку'], a: 1, why: '«people come here to walk and swim».' },
        { q: 'Что автор любит больше всего?', options: ['Библиотеку', 'Спортивный центр', 'Старый рынок'], a: 2, why: '«My favourite place is the old market».' }
      ]
    },
    {
      id: 'r-b1-1',
      level: 'b1',
      title: 'Утро с новостями',
      text: 'Every morning millions of people open the news on their phones before they get out of bed. For many of them this is a habit, not a choice. The problem is that bad news travels faster than good news, so we often see accidents, wars and problems first. Scientists say that too much negative information can make us worried and tired. Some doctors now advise their patients to read the news only once a day and never right before sleep. Others think it is important to know what is happening in the world. The truth is probably somewhere in the middle.',
      questions: [
        { q: 'Почему люди часто видят плохие новости первыми?', options: ['Хороших новостей не бывает', 'Плохие новости распространяются быстрее', 'Телефоны показывают их только утром'], a: 1, why: '«bad news travels faster than good news».' },
        { q: 'Какой совет дают некоторые врачи?', options: ['Читать новости раз в день и не перед сном', 'Не читать новости совсем', 'Читать новости только утром'], a: 0, why: '«read the news only once a day and never right before sleep».' },
        { q: 'Что автор думает об истине?', options: ['Что новости не нужны', 'Что учёные ошибаются', 'Что она, вероятно, посередине'], a: 2, why: '«The truth is probably somewhere in the middle».' }
      ]
    },
    {
      id: 'r-b1-2',
      level: 'b1',
      title: 'Сортировать мусор',
      text: 'In our city there is a new rule: people must separate their rubbish at home. Paper goes into one box, glass into another, and food waste into a third. At first many people were angry because it takes time. My neighbour, for example, said it was a waste of energy. However, after a few months the results were surprising. The city sent thirty per cent less rubbish to the dump, and the money from recycled plastic paid for new trees in the parks. Now my neighbour is the first person to take his boxes out on Monday morning. Small habits really can change a city.',
      questions: [
        { q: 'Что требует новое правило?', options: ['Платить за каждый пакет', 'Сортировать мусор дома', 'Не выбрасывать стекло'], a: 1, why: '«people must separate their rubbish at home».' },
        { q: 'Почему сначала люди были недовольны?', options: ['Это занимает время', 'Правило было очень дорогим', 'В городе не было урн'], a: 0, why: '«people were angry because it takes time».' },
        { q: 'Что изменилось через несколько месяцев?', options: ['Люди перестали сортировать', 'Деревья в парках погибли', 'На свалку стали отправлять на 30% меньше мусора'], a: 2, why: '«The city sent thirty per cent less rubbish to the dump».' }
      ]
    },
    {
      id: 'r-b2-1',
      level: 'b2',
      title: 'Искусственный интеллект',
      text: 'Artificial intelligence is now part of ordinary life, even if we do not always notice it. It suggests the films we watch, helps doctors read scans and chooses which advertisement appears on our screen. Supporters say that these systems save time and reduce human mistakes. Critics, however, point out two serious problems. First, an algorithm learns from old data, so it can repeat old unfairness. Second, when a machine makes a decision, it is often impossible to ask it why. Several countries are therefore writing new laws that force companies to explain how their systems work. The debate is not really about machines. It is about who has the power to decide and who must answer for the result.',
      questions: [
        { q: 'Какие две проблемы называют критики?', options: ['Высокая цена и медленная работа', 'Повтор старой несправедливости и невозможность спросить «почему»', 'Потеря рабочих мест и шум'], a: 1, why: 'В тексте два пункта: «repeat old unfairness» и «impossible to ask it why».' },
        { q: 'Почему алгоритм может повторять старую несправедливость?', options: ['Он учится на старых данных', 'Он создан людьми', 'Он не умеет говорить'], a: 0, why: '«an algorithm learns from old data, so it can repeat old unfairness».' },
        { q: 'О чём на самом деле идёт спор, по мнению автора?', options: ['О том, вредны ли машины', 'О новых законах', 'О том, кто решает и кто отвечает за результат'], a: 2, why: '«who has the power to decide and who must answer for the result».' }
      ]
    },
    {
      id: 'r-b2-2',
      level: 'b2',
      title: 'Город на велосипедах',
      text: 'Ten years ago almost nobody in our town cycled to work. The streets were narrow, the drivers were impatient and there were only a few bike lanes. Not everyone was happy about the plan. Then the local government tried an experiment. For one summer they closed the main street to cars on Sundays and lent bicycles for free. Thousands of people came, and the idea became popular. Today the town has forty kilometres of bike lanes, and the number of cyclists has grown five times. Shop owners who once complained that they would lose customers now say that people on bikes stop more often than drivers. Change, it seems, can begin with a single summer.',
      questions: [
        { q: 'Как власть сначала проверила идею?', options: ['Закрыла главную улицу для машин по воскресеньям', 'Построила сорок километров дорожек', 'Запретила машины навсегда'], a: 0, why: '«For one summer they closed the main street to cars on Sundays».' },
        { q: 'Что теперь говорят владельцы магазинов?', options: ['Что они теряют покупателей', 'Что велосипедисты останавливаются чаще водителей', 'Что дорожки им не нужны'], a: 1, why: '«people on bikes stop more often than drivers».' },
        { q: 'Во сколько раз выросло число велосипедистов?', options: ['В пять раз', 'В два раза', 'В десять раз'], a: 0, why: '«the number of cyclists has grown five times».' }
      ]
    },
    {
      id: 'r-c1-1',
      level: 'c1',
      title: 'Зачем мозгу сон',
      text: 'Sleep researchers have long suspected that the brain does something useful at night, but only in the last twenty years have they been able to watch it happen. During deep sleep the brain appears to replay the events of the day, strengthening some connections and quietly removing others. This process seems to explain why a good night\'s rest improves memory and why a single sleepless night can make us forgetful and irritable. What is more surprising is the cost. Studies suggest that people who regularly sleep less than six hours are more likely to develop heart problems, gain weight and lose concentration at work. Yet modern culture still treats sleep as something that can be shortened to make room for more productive hours. Researchers argue that this is a false economy: the hours we take from sleep are rarely as productive as the ones we lose.',
      questions: [
        { q: 'Что делает мозг во время глубокого сна?', options: ['Полностью отдыхает', 'Проигрывает события дня, укрепляя и убирая связи', 'Запоминает все события без исключения'], a: 1, why: '«the brain appears to replay the events of the day, strengthening some connections and quietly removing others».' },
        { q: 'Что говорят исследования о людях, которые спят меньше шести часов?', options: ['Сон не влияет на здоровье', 'Они реже болеют', 'У них чаще бывают проблемы с сердцем и хуже концентрация'], a: 2, why: '«more likely to develop heart problems, gain weight and lose concentration at work».' },
        { q: 'Почему автор называет экономию на сне ложной?', options: ['Часы, отнятые у сна, редко бывают такими же продуктивными', 'Сон стоит дорого', 'Люди спят слишком много'], a: 0, why: '«the hours we take from sleep are rarely as productive as the ones we lose».' }
      ]
    },
    {
      id: 'r-c1-2',
      level: 'c1',
      title: 'Работа из дома',
      text: 'When offices closed in 2020, millions of employees discovered something unexpected: they could do their work from the kitchen table. Five years later the argument about remote work is still going on, and it has become strangely emotional. Managers complain that new staff learn slowly when nobody meets them by the coffee machine. Employees, on the other hand, describe a quieter life without a two-hour journey and with more time for their families. The evidence is mixed. Research shows that simple tasks are often done faster at home, while creative work and training suffer. Perhaps the real question is not where people work but how they are managed. A company that trusts its staff can be effective in any building, and one that does not will fail wherever it puts them.',
      questions: [
        { q: 'О чём идёт спор в тексте?', options: ['О зарплате сотрудников', 'О плюсах и минусах удалённой работы', 'О кофе в офисе'], a: 1, why: 'Весь текст — про «the argument about remote work» с доводами обеих сторон.' },
        { q: 'Что показывает исследование?', options: ['Дома все работают лучше', 'В офисе работать невозможно', 'Простые задачи дома идут быстрее, а творческая работа и обучение страдают'], a: 2, why: '«simple tasks are often done faster at home, while creative work and training suffer».' },
        { q: 'Какой вопрос автор считает главным?', options: ['Не где люди работают, а как ими управляют', 'Сколько дней в неделю быть в офисе', 'Кто платит за интернет'], a: 0, why: '«the real question is not where people work but how they are managed».' }
      ]
    },
    {
      id: 'r-c2-1',
      level: 'c2',
      title: 'Музей на экране',
      text: 'Anyone who has queued for an hour to see a single painting will understand the strange promise of the virtual museum. On a screen, the crowd disappears, the lighting is perfect and the masterpiece can be examined from a distance of five centimetres. Its defenders insist that this is not a substitute for the real thing but a doorway to it: a child who explores an Egyptian tomb on a tablet may one day insist on seeing the real one. Critics reply that a doorway without a building is simply a picture, and that the aura of an object, the sense that it has survived centuries and that thousands of people have stood before it, cannot be photographed, let alone downloaded. Both sides, it seems to me, are describing the same truth from different ends. What we call culture is neither the object nor its image, but the habit of paying attention; and a habit can be learned almost anywhere.',
      questions: [
        { q: 'Какую роль защитники отводят виртуальному музею?', options: ['Полную замену настоящего музея', '«Дверь» к настоящему музею', 'Способ сэкономить на билетах'], a: 1, why: '«not a substitute for the real thing but a doorway to it».' },
        { q: 'В чём главный аргумент критиков?', options: ['Виртуальные музеи слишком дороги', 'Дети не любят планшеты', '«Ауру» предмета нельзя ни сфотографировать, ни скачать'], a: 2, why: '«cannot be photographed, let alone downloaded».' },
        { q: 'К какому выводу приходит автор?', options: ['Культура — это привычка внимания, ей можно научиться почти везде', 'Виртуальные музеи нужно запретить', 'Настоящие музеи устарели'], a: 0, why: 'Финал: «the habit of paying attention; and a habit can be learned almost anywhere».' }
      ]
    },
    {
      id: 'r-c2-2',
      level: 'c2',
      title: 'Среднее число',
      text: 'Statistics, we are told, never lie, and yet a single average can hide almost everything that matters. Suppose a study reports that patients in a new programme live, on average, four months longer. It sounds like a triumph until we ask who was included. Perhaps the programme helped a small group enormously and did nothing for the rest; perhaps it helped nobody and the difference came from the fact that healthier people were more likely to join. The average, in other words, is not a description of reality but a decision about which details to throw away. This does not make statistics useless; it makes them a tool, and a tool is only as good as the hand that holds it. The honest response to a number is neither blind trust nor lazy contempt, but a second question: compared with what, measured how, and for whom?',
      questions: [
        { q: 'Почему одно среднее может вводить в заблуждение?', options: ['Оно всегда считается неверно', 'Оно скрывает, кто именно входил в группу', 'Оно не используется в медицине'], a: 1, why: '«a single average can hide almost everything that matters», и автор спрашивает «who was included».' },
        { q: 'Какой пример приводит автор?', options: ['Исследование, где пациенты живут в среднем на четыре месяца дольше', 'Опрос о счастье', 'Школа с высокими оценками'], a: 0, why: '«patients in a new programme live, on average, four months longer».' },
        { q: 'Какой второй вопрос автор считает честным ответом на число?', options: ['Как получить больше денег', 'Кто автор исследования', 'С чем сравнивают, как измеряли и для кого'], a: 2, why: 'Финал: «compared with what, measured how, and for whom?».' }
      ]
    }
  ];
})();

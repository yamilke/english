/* Карта уровней: от нуля до C2.
   Уровень ссылается на темы грамматики (по id) и темы слов (по id).
   Темы, которых ещё нет, перечислены в planned и показываются как «скоро». */
(function () {
  'use strict';
  const E = (window.E = window.E || {});
  const data = (E.data = E.data || {});

  data.LEVELS = [
    {
      id: 'a1',
      label: '0 → A1',
      title: 'Старт',
      sub: 'первые фразы: кто, что, где',
      topics: [
        'to-be', 'pronouns', 'this-that', 'articles', 'there-is', 'plurals',
        'present-simple', 'have-got', 'can', 'prepositions', 'questions'
      ],
      words: ['basics', 'home', 'food', 'feelings', 'actions']
    },
    {
      id: 'a2',
      label: 'A1 → A2',
      title: 'База',
      sub: 'прошлое, будущее, сравнения',
      topics: [
        'present-continuous', 'past-simple', 'future', 'quantifiers', 'countable',
        'comparisons', 'modals', 'too-enough', 'conjunctions', 'how-often', 'would-like'
      ],
      words: ['city', 'work', 'health', 'time', 'shopping', 'travel', 'nature', 'describe', 'tech']
    },
    {
      id: 'b1',
      label: 'A2 → B1',
      title: 'Средний',
      sub: 'времена, условия, чужая речь',
      topics: [
        'present-perfect', 'present-perfect-vs-past', 'past-continuous', 'used-to',
        'conditionals-1', 'conditionals-2', 'relative-clauses', 'question-tags',
        'so-such', 'reported-speech', 'gerund-infinitive', 'adverbs-degree'
      ],
      words: ['work-life', 'opinions', 'society']
    },
    {
      id: 'b2',
      label: 'B1 → B2',
      title: 'Выше среднего',
      sub: 'пассив, инверсия, сложные связи',
      topics: [
        'present-perfect-continuous', 'past-perfect', 'mixed-conditionals', 'passive-voice',
        'modals-deduction', 'inversion', 'causative', 'linking-words',
        'wish-if-only', 'relative-defining', 'reported-speech-b2', 'gerund-infinitive-advanced'
      ],
      words: ['media', 'environment', 'science']
    },
    {
      id: 'c1',
      label: 'B2 → C1',
      title: 'Продвинутый',
      sub: 'номинализация, причастия, стиль',
      topics: [
        'advanced-conditionals', 'future-perfect-continuous', 'ellipsis-substitution',
        'advanced-passive', 'nominalisation', 'participle-clauses', 'complex-inversion',
        'cleft-sentences', 'modals-past', 'phrasal-verbs', 'mixed-tenses-narrative',
        'discourse-markers'
      ],
      words: ['academic', 'business', 'abstract']
    },
    {
      id: 'c2',
      label: 'C1 → C2',
      title: 'Свободный',
      sub: 'нюансы, регистр, риторика',
      topics: [
        'precision-modality', 'subtle-tense-shifts', 'complex-noun-phrases',
        'pseudo-cleft', 'ellipsis-formal', 'inversion-style',
        'register-shifts', 'syntactic-flexibility', 'nominalisation-academic',
        'layered-conditionals', 'ambiguity-disambiguation', 'rhetoric-grammar'
      ],
      words: ['nuance', 'idioms', 'rhetoric']
    }
  ];

  /** Быстрый доступ к уровню темы. */
  data.LEVEL_OF_TOPIC = {};
  data.LEVELS.forEach(lv => lv.topics.forEach(id => { data.LEVEL_OF_TOPIC[id] = lv.id; }));

  data.levelById = function (id) {
    return data.LEVELS.find(lv => lv.id === id) || null;
  };

  /** Тема закрыта, если лучший результат не ниже 60%. */
  data.TOPIC_PASS = 60;
})();

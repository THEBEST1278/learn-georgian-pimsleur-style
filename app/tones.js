// How Georgian builds its words, for Letters › Word building, and pairs for Listen › Tricky sounds.
//
// Georgian has no tones and no strong stress, so the engine's tone tools (from the Thai course) stay switched
// off: check() never finds one. What is used here:
//   CHANGES      how small pieces on the front and the end of a word do the work of is, in, from, with, not and
//                to me: one card each on the Word building page
//   SOUNDS       pairs of words one sound apart, for Listen › Tricky sounds: above all the letters that pop
//                (ტ კ პ ჭ წ ყ) against the ones with a puff of air (თ ქ ფ ჩ ც ხ)
//   KINDS        their labels on the Listen page
// Have a native speaker check every word here (docs/REVIEW.md).
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');
  const W = (th, en) => [th, LANG.romanize(th), en];

  // Ways the spelling is not said letter by letter. Each card: the rule, and words to hear it in.
  const CHANGES = [
    { key: 'is', title: 'Is is one letter', note: 'An -ა on the end is the word is. კარგი is good, კარგია it’s good.',
      words: [W('კარგი', 'good'), W('კარგია', 'it’s good'), W('ძვირი', 'expensive'), W('ძვირია', 'it’s expensive'), W('ღია', 'open'), W('ღიაა', 'it’s open')] },
    { key: 'in', title: 'In, on, from', note: 'The small words of English go on the end: -ში is in, -ზე on, -დან from, -მდე as far as.',
      words: [W('სახლი', 'a house'), W('სახლში', 'at home'), W('სახლიდან', 'from home'), W('მაგიდაზე', 'on the table'), W('ბათუმამდე', 'as far as Batumi')] },
    { key: 'with', title: 'With and without', note: '-ით is with or by. For without, put უ- in front and -ოდ behind.',
      words: [W('რძით', 'with milk'), W('მეტროთი', 'by metro'), W('შაქრით', 'with sugar'), W('უშაქროდ', 'without sugar')] },
    { key: 'mine', title: 'Me and you, in front', note: 'What you want, have or like comes to you: მ- at the front is me, გ- is you.',
      words: [W('მინდა', 'I want'), W('გინდა', 'you want'), W('მაქვს', 'I have'), W('გაქვს', 'you have'), W('მომწონს', 'I like it'), W('მოგწონს', 'you like it')] },
    { key: 'do', title: 'I do it', note: 'What you do yourself begins with ვ-, a soft v.',
      words: [W('ვმუშაობ', 'I work'), W('მუშაობ', 'you work'), W('ვიცი', 'I know'), W('იცი', 'you know'), W('ვჭამ', 'I eat'), W('ჭამ', 'you eat')] },
    { key: 'polite', title: 'One letter of politeness', note: '-თ on the end speaks to a stranger, or to several people.',
      words: [W('ხარ', 'you are (a friend)'), W('ხართ', 'you are (politely)'), W('გაქვს', 'you have (a friend)'), W('გაქვთ', 'you have (politely)'), W('გმადლობ', 'thank you (a friend)'), W('გმადლობთ', 'thank you (politely)')] },
    { key: 'not', title: 'Three words for no', note: 'არ is not, ვერ is can’t, and ნუ is a kind don’t.',
      words: [W('არ მოვალ', 'I won’t come'), W('ვერ მოვალ', 'I can’t come'), W('ნუ ნერვიულობ', 'don’t worry')] },
    { key: 'many', title: 'More than one', note: 'Many is -ებ- before the last letter. After a number you don’t need it.',
      words: [W('მთა', 'a mountain'), W('მთები', 'mountains'), W('სახლი', 'a house'), W('სახლები', 'houses'), W('ხუთი სახლი', 'five houses')] },
    { key: 'past', title: 'The front of a verb', note: 'A small piece in front often finishes the job, or says which way.',
      words: [W('ვწერ', 'I’m writing'), W('დავწერე', 'I wrote it'), W('მივდივარ', 'I’m going'), W('მოვდივარ', 'I’m coming'), W('წავედი', 'I went'), W('მოვედი', 'I came')] },
    { key: 'place', title: 'A place for', note: 'სა- in front and -ო or -ე behind make a place for something.',
      words: [W('სტუმარი', 'a guest'), W('სასტუმრო', 'a hotel'), W('ფული', 'money'), W('საფულე', 'a wallet'), W('ქართველი', 'a Georgian'), W('საქართველო', 'Georgia')] },
    { key: 'pop', title: 'The letters that pop', note: 'ტ კ პ ჭ წ ყ are made with your breath held, and burst out with no air after them. Whisper k, t, p hard without breathing out.',
      words: [W('კარგი', 'good'), W('პური', 'bread'), W('ტაქსი', 'a taxi'), W('წყალი', 'water'), W('ყავა', 'coffee'), W('ჭიქა', 'a glass')] },
    { key: 'pile', title: 'Consonants in a pile', note: 'Georgian likes to pile them up, and all of them are said. Start slowly, from the end: ვა, ყვა, მყვა…',
      words: [W('მწვანე', 'green'), W('ფრთხილად', 'careful!'), W('მწვადი', 'grilled meat'), W('გვერდით', 'next to'), W('მწყურია', 'I’m thirsty')] },
  ];

  // Words one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 't1', kind: 't', title: 'თარი or ტარი', words: [W('თარი', 'a tar, an instrument with strings'), W('ტარი', 'a handle')] },
    { key: 't2', kind: 't', title: 'დოლი or ტოლი', words: [W('დოლი', 'a drum'), W('ტოლი', 'equal')] },
    { key: 'k1', kind: 'k', title: 'ქარი or კარი', words: [W('ქარი', 'wind'), W('კარი', 'a door')] },
    { key: 'k2', kind: 'k', title: 'ქერა or კერა', words: [W('ქერა', 'blond'), W('კერა', 'a hearth')] },
    { key: 'k3', kind: 'k', title: 'ქუდი or კუდი', words: [W('ქუდი', 'a hat'), W('კუდი', 'a tail')] },
    { key: 'p1', kind: 'p', title: 'ფური or პური', words: [W('ფური', 'a cow (in old books)'), W('პური', 'bread')] },
    { key: 'p2', kind: 'p', title: 'ფარი or პარი', words: [W('ფარი', 'a shield'), W('პარი', 'a bet; a pair')] },
    { key: 'ch1', kind: 'ch', title: 'ჩირი or ჭირი', words: [W('ჩირი', 'dried fruit'), W('ჭირი', 'the plague')] },
    { key: 'ch2', kind: 'ch', title: 'ჯერი or ჭერი', words: [W('ჯერი', 'a turn'), W('ჭერი', 'a ceiling')] },
    { key: 'ts2', kind: 'ts', title: 'ცელი or წელი', words: [W('ცელი', 'a scythe'), W('წელი', 'a year; a waist')] },
    { key: 'q1', kind: 'q', title: 'ხელი or ყელი', words: [W('ხელი', 'a hand'), W('ყელი', 'a throat')] },
    { key: 'q2', kind: 'q', title: 'ხმა or ყმა', words: [W('ხმა', 'a voice'), W('ყმა', 'a serf')] },
    { key: 'gh1', kind: 'gh', title: 'ხარი or ღარი', words: [W('ხარი', 'an ox'), W('ღარი', 'a groove')] },
    { key: 'gh2', kind: 'gh', title: 'ქარი or ხარი', words: [W('ქარი', 'wind'), W('ხარი', 'an ox')] },
  ];
  const KINDS = { t: 't or t’', k: 'k or k’', p: 'p or p’', ch: 'ch or ch’', ts: 'ts or ts’', q: 'kh or q’', gh: 'kh or gh or k' };

  const api = {
    check: () => null,
    tagFor: () => '',
    CONTRASTS: [], CHANGES, SOUNDS, KINDS,
    CHART: { heads: [], cols: [], rows: {} },
    LIST: [], LABEL: {}, SHORT: {}, CONTOUR: {}, TONE_NAMES: {}, TONE_HOW: {}, TONE_SHORT: {}, BY_SYLLABLE: true,
    SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {},
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();

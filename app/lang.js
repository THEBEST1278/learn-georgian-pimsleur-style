// The language this app teaches: Georgian. Everything the engine (app.js) needs to know about Georgian is here.
//
// Georgian has one letter for each sound, and every letter is said, so the pronunciation guide is made here from
// the spelling, one syllable per hyphen: გამარჯობა ga-mar-jo-ba.
//   k, t, p, ts and ch have a puff of air (ქ თ ფ ც ჩ); k', t', p', ts', ch' and q' pop, with no air (კ ტ პ წ ჭ ყ);
//   gh is a soft gargle (ღ), kh a rough h (ხ), zh the s of pleasure (ჟ).
// There is no strong stress, no capitals, and no word that changes for a man or a woman.
(function () {
  const MAP = {
    ა: 'a', ბ: 'b', გ: 'g', დ: 'd', ე: 'e', ვ: 'v', ზ: 'z', თ: 't', ი: 'i', კ: "k'", ლ: 'l', მ: 'm', ნ: 'n', ო: 'o',
    პ: "p'", ჟ: 'zh', რ: 'r', ს: 's', ტ: "t'", უ: 'u', ფ: 'p', ქ: 'k', ღ: 'gh', ყ: "q'", შ: 'sh', ჩ: 'ch', ც: 'ts',
    ძ: 'dz', წ: "ts'", ჭ: "ch'", ხ: 'kh', ჯ: 'j', ჰ: 'h',
  };
  const VOWEL = /[აეიოუ]/;
  // How many consonants of a run between two vowels close the syllable before it.
  function closes(run) {
    const [a, b, c] = run;
    if (run.length < 2) return 0;
    if (/[რლმნ]/.test(a)) return 1;                       // გამარ-ჯობა
    if (b === 'ვ') return c ? 2 : 0;                      // ექვ-სი, but ნა-ხვამდის
    if (a === 'ს') return 1;                              // სას-ტუმრო
    if (/[რლ]/.test(b)) return 0;                         // მა-დლობა
    if (/[კგქღხყ]/.test(b) && !/[კგქღხყ]/.test(a)) return 0; // ო-თხი: said together
    return 1;                                             // ოც-და
  }
  // The syllables of a word: [{ ch, text, stressed: false }], ch the letters written, text in the guide.
  function syllables(word) {
    const out = [''];
    let run = '', seen = false;
    for (const ch of String(word)) {
      if (!MAP[ch]) continue;
      if (!VOWEL.test(ch)) { run += ch; continue; }
      if (seen) {
        const n = closes(run);
        out[out.length - 1] += run.slice(0, n);
        out.push(run.slice(n) + ch);
      } else out[0] = run + ch;
      seen = true; run = '';
    }
    out[out.length - 1] += run;
    return out.map(ch => ({ ch, text: [...ch].map(c => MAP[c]).join(''), stressed: false }));
  }
  const wordRom = w => String(w).split('-').filter(Boolean).map(p => syllables(p).map(x => x.text).join('-')).join('-');

  const LET = 'ა-ჰ'; // the letters

  const api = {
    code: 'ka',
    bcp47: 'ka-GE',
    name: 'Georgian',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's voices Giorgi and Eka, until native
    // recordings replace them).
    speakers: { male: 'Giorgi', female: 'Nino' },
    testPhrase: 'გამარჯობა! როგორ ხართ?',
    // Anything that is not part of a word: the letters are, and a hyphen inside a word (შაბათ-კვირა).
    notLetters: new RegExp(`[^${LET}-]`, 'g'),
    wordRe: new RegExp(`[${LET}]`),
    // The guide has one unit per word.
    romUnit: /[^\s—–]+/g,
    plainReading: false,
    stripPoints: s => s,
    lower: s => String(s),
    upper: s => String(s),
    // Speech recognition: compare without punctuation or spaces.
    speechNorm: s => String(s).normalize('NFC').replace(/[\s.,!?…'’"“”:;()~—–-]/g, ''),
    syncUrl: 'https://learn-georgian-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` are the letter of the card `it`.
    part: (it, text) => [...text].map(c => c === it.th),

    // The Letters tab: the Georgian alphabet.
    letters: {
      tab: 'Letters',
      kinds: { vowel: 'letter', cons: 'letter', pop: 'letter', extra: 'letter', mark: 'sign' },
      intro: k => `This ${k} sounds like this:`,
      ask: k => `How do you say this ${k}?`,
      which: k => `Which ${k} makes this sound? Picture it, or write it in the air.`,
      soundAsk: it => (it.kind === 'mark' ? 'What does this sign do?' : 'How is this said?'),
      soundIntro: n => `${n} letters, a few new ones each round`,
      spoken: false,
      today: 'Five minutes on the Georgian letters.',
    },

    // The pronunciation guide: one unit per word, its syllables joined with hyphens.
    romanize: text => String(text || '').normalize('NFC').replace(new RegExp(`[${LET}]+(?:-[${LET}]+)*`, 'g'), wordRom).replace(/[“”„]/g, '"'),
    // The key of a word's own recording and meaning: the word itself (Georgian has no capitals).
    wordKey(text, from, to) {
      return text.slice(from, to).normalize('NFC').replace(api.notLetters, '').replace(/^-+|-+$/g, '');
    },
    syllables: w => syllables(w),
    word: w => wordRom(w),

    // Georgian has no he and she, and nothing changes for a man or a woman, so {m|f} is only for people's names:
    //   {გიორგი|ნინო}   the speaker's own name: the man's voice | the woman's voice
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();

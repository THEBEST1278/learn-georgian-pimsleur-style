// The Georgian alphabet (მხედრული mkhedruli), for the Letters tab: 33 letters, no capitals, one letter for each sound,
// and every letter is said. The vowels come first, then the letters close to English, the ones with a puff of air,
// four new sounds, and the six that pop.
//
// Each item is one letter.
//   th      – the letter, shown big on screen
//   name    – what the Georgian voice says for it: the letter's own name (ბან)
//   rom     – the name in the guide's letters (from app/lang.js)
//   kind    – 'vowel', 'cons' or 'pop' (an ejective)
//   sound   – the sound, short: shown big on the Sounds card
//   say     – what the English narrator says about the sound
//   example – a word with it {th, en}
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (kind, th, name, sound, say, example, more = {}) => ({ id: 'L:' + th.split(' ')[0], th, name, kind, sound, say, example, ...more });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: "vowels", title: "Letters 1 · The five vowels",
        items: [
          S("vowel", "ა", "ან", "a", "ა is a, as in father. On the end of a word it often means is: კარგია, it is good", ex("აბანო", "a bathhouse")),
          S("vowel", "ე", "ენ", "e", "ე is e, as in met", ex("ერთი", "one")),
          S("vowel", "ი", "ინ", "i", "ი is i, the ee of see, but short. Nearly every naming word ends in it", ex("იაფი", "cheap")),
          S("vowel", "ო", "ონ", "o", "ო is o, as in more", ex("ორი", "two")),
          S("vowel", "უ", "უნ", "u", "უ is u, as in rule", ex("უცებ", "suddenly")),
        ],
      },
      {
        key: "easy", title: "Letters 2 · Nearly English",
        items: [
          S("cons", "ბ", "ბან", "b", "ბ is b", ex("ბანკი", "a bank")),
          S("cons", "გ", "გან", "g", "გ is always a hard g, as in go", ex("გზა", "a road")),
          S("cons", "დ", "დონ", "d", "დ is d", ex("დედა", "mum")),
          S("cons", "ვ", "ვინ", "v", "ვ is v. After another consonant it is softer, close to a w", ex("ვინ", "who")),
          S("cons", "ზ", "ზენ", "z", "ზ is z", ex("ზღვა", "the sea")),
          S("cons", "ლ", "ლას", "l", "ლ is l", ex("ლამაზი", "beautiful")),
          S("cons", "მ", "მან", "m", "მ is m. On the front of a word it often means me: მინდა, I want", ex("მე", "I")),
          S("cons", "ნ", "ნარ", "n", "ნ is n", ex("ნომერი", "a number")),
          S("cons", "რ", "რაე", "r", "რ is r, a tap with the tip of the tongue", ex("რა", "what")),
          S("cons", "ს", "სან", "s", "ს is s", ex("სად", "where")),
          S("cons", "ჰ", "ჰაე", "h", "ჰ is h. It is a rare letter", ex("ჰო", "yeah")),
        ],
      },
      {
        key: "air", title: "Letters 3 · With a puff of air",
        items: [
          S("cons", "თ", "თან", "t", "თ is t with a puff of air after it, as in English tea. The guide writes it t", ex("თეთრი", "white")),
          S("cons", "ქ", "ქან", "k", "ქ is k with a puff of air, as in English key", ex("ქალაქი", "a city")),
          S("cons", "ფ", "ფარ", "p", "ფ is p with a puff of air, as in English pie. Georgian has no f, and uses this instead: ფილმი, a film", ex("ფული", "money")),
          S("cons", "ჩ", "ჩინ", "ch", "ჩ is ch, as in chair", ex("ჩაი", "tea")),
          S("cons", "ც", "ცან", "ts", "ც is ts, as in cats", ex("ცოტა", "a little")),
          S("cons", "შ", "შინ", "sh", "შ is sh", ex("შენ", "you (to a friend)")),
          S("cons", "ჟ", "ჟან", "zh", "ჟ is zh, the s of pleasure. It is the rarest consonant", ex("ჟურნალი", "a magazine")),
        ],
      },
      {
        key: "voiced", title: "Letters 4 · dz, j, gh, kh",
        items: [
          S("cons", "ძ", "ძილ", "dz", "ძ is dz, as in adds", ex("ძმა", "a brother")),
          S("cons", "ჯ", "ჯან", "j", "ჯ is j, as in jam", ex("ჯერ", "yet")),
          S("cons", "ღ", "ღან", "gh", "ღ is gh, a soft gargle, like the French r", ex("ღვინო", "wine")),
          S("cons", "ხ", "ხან", "kh", "ხ is kh, a rough h made at the back of the mouth, as in Scottish loch", ex("ხვალ", "tomorrow")),
        ],
      },
      {
        key: "pop", title: "Letters 5 · The ones that pop",
        items: [
          S("pop", "ტ", "ტარ", "t'", "ტ is t held back until it pops, with no air at all. Hold your breath, say t, and only then breathe", ex("ტაქსი", "a taxi")),
          S("pop", "პ", "პარ", "p'", "პ is the p that pops. Put your hand in front of your mouth: you should feel nothing", ex("პური", "bread")),
          S("pop", "კ", "კან", "k'", "კ is the k that pops", ex("კარგი", "good")),
          S("pop", "ჭ", "ჭარ", "ch'", "ჭ is the ch that pops", ex("ჭიქა", "a glass")),
          S("pop", "წ", "წილ", "ts'", "წ is the ts that pops", ex("წიგნი", "a book")),
          S("pop", "ყ", "ყარ", "q'", "ყ is the famous one: a k made as far back as you can, and it pops. It is in coffee, and in I love you", ex("ყავა", "coffee")),
        ],
      },
    ],
  };

  // The names and the examples in the guide's letters come from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = it.rom || window.LANG.romanize(it.name);
    if (it.example && !it.example.rom) it.example.rom = window.LANG.romanize(it.example.th);
  }
})();

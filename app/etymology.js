// Where Georgian words come from, for the Words page and the word cards. Georgian belongs to a small family of its
// own in the Caucasus, so its words don't look like English ones. But many are built from pieces: სა- in front and
// -ო behind make a place for something (სტუმარი a guest, სასტუმრო a hotel).
window.ETYMOLOGY = {
  "გამარჯობა": { en: "hello", parts: [["გამარჯვება", null, "victory"]], note: "People who were always ready to fight wished each other victory. It stayed, and now it is hello." },
  "საქართველო": { en: "Georgia", parts: [["სა", null, "a place for"], ["ქართველ", null, "Georgian"], ["ო", null, "(the end of a place word)"]], note: "The Georgians’ own name for their land. The English name comes from somewhere else." },
  "სასტუმრო": { en: "a hotel", parts: [["სა", null, "a place for"], ["სტუმარი", null, "a guest"], ["ო", null, "(the end of a place word)"]] },
  "საავადმყოფო": { en: "a hospital", parts: [["სა", null, "a place for"], ["ავადმყოფი", null, "someone ill"], ["ო", null, "(the end of a place word)"]] },
  "სამზარეულო": { en: "a kitchen", parts: [["სა", null, "a place for"], ["მზარეული", null, "a cook"], ["ო", null, "(the end of a place word)"]] },
  "საფულე": { en: "a wallet", parts: [["სა", null, "a place for"], ["ფული", null, "money"], ["ე", null, "(an ending)"]] },
  "თბილისი": { en: "Tbilisi", parts: [["თბილი", null, "warm"]], note: "Named after its hot springs. The story says a king’s falcon fell into one." },
  "ოცდაათი": { en: "thirty", parts: [["ოცი", null, "twenty"], ["და", null, "and"], ["ათი", null, "ten"]] },
  "ორმოცი": { en: "forty", parts: [["ორი", null, "two"], ["მ", null, "(times)"], ["ოცი", null, "twenty"]] },
  "ათასი": { en: "a thousand", parts: [["ათი", null, "ten"], ["ასი", null, "a hundred"]], note: "Ten hundreds." },
  "ორშაბათი": { en: "Monday", parts: [["ორი", null, "two"], ["შაბათი", null, "Saturday"]], note: "The second day, with Saturday as the first." },
  "ხუთშაბათი": { en: "Thursday", parts: [["ხუთი", null, "five"], ["შაბათი", null, "Saturday"]] },
  "ფეხბურთი": { en: "football", parts: [["ფეხი", null, "a foot"], ["ბურთი", null, "a ball"]] },
  "ფეხსაცმელი": { en: "shoes", parts: [["ფეხი", null, "a foot"], ["საცმელი", null, "something to wear"]] },
  "ყავისფერი": { en: "brown", parts: [["ყავა", null, "coffee"], ["ფერი", null, "a colour"]] },
  "ვარდისფერი": { en: "pink", parts: [["ვარდი", null, "a rose"], ["ფერი", null, "a colour"]] },
  "ნახვამდის": { en: "goodbye", parts: [["ნახვა", null, "seeing"], ["მდის", null, "until"]] },
  "უშაქროდ": { en: "without sugar", parts: [["უ", null, "without"], ["შაქარი", null, "sugar"], ["ოდ", null, "(the way something is done)"]] },
  "ბებიაჩემი": { en: "my grandmother", parts: [["ბებია", null, "grandmother"], ["ჩემი", null, "my"]] },
  "ინგლისურად": { en: "in English", parts: [["ინგლისური", null, "English"], ["ად", null, "(the way something is done)"]] },
  "მეგობარი": { en: "a friend", parts: [["მე", null, "(someone who)"], ["გობი", null, "a wooden bowl"]], note: "So the story goes: friends are people who eat from the same bowl." },
  "ღვინო": { en: "wine", parts: [["ღვინო", null, "wine"]], note: "Some scholars think that the English word wine, and all its cousins, began here." },
};

// Word families: one piece, many words. Shown on the Words page.
window.ROOTS = [
  { root: "სა–ო", en: "a place for", words: [["საქართველო", null, "Georgia"], ["სასტუმრო", null, "a hotel"], ["საავადმყოფო", null, "a hospital"], ["სამზარეულო", null, "a kitchen"], ["სამსახური", null, "a job"]] },
  { root: "ფერი", en: "a colour", words: [["ფერი", null, "a colour"], ["ყავისფერი", null, "brown"], ["ვარდისფერი", null, "pink"]] },
  { root: "ფული", en: "money", words: [["ფული", null, "money"], ["საფულე", null, "a wallet"], ["უფულო", null, "without money"]] },
  { root: "შაბათი", en: "Saturday, and the days counted from it", words: [["შაბათი", null, "Saturday"], ["ორშაბათი", null, "Monday"], ["სამშაბათი", null, "Tuesday"], ["ოთხშაბათი", null, "Wednesday"], ["ხუთშაბათი", null, "Thursday"]] },
  { root: "ოცი", en: "twenty", words: [["ოცი", null, "twenty"], ["ოცდაერთი", null, "twenty-one"], ["ოცდაათი", null, "thirty"], ["ორმოცი", null, "forty"], ["სამოცი", null, "sixty"], ["ოთხმოცი", null, "eighty"]] },
  { root: "მშვიდობა", en: "peace", words: [["მშვიდობა", null, "peace"], ["მშვიდი", null, "calm"], ["დილა მშვიდობისა", null, "good morning"]] },
  { root: "ქართ", en: "Georgian", words: [["ქართული", null, "Georgian, the language"], ["ქართველი", null, "a Georgian"], ["ქართულად", null, "in Georgian"], ["საქართველო", null, "Georgia"]] },
  { root: "დღე", en: "a day", words: [["დღე", null, "a day"], ["დღეს", null, "today"], ["ყოველდღე", null, "every day"], ["ნაშუადღევს", null, "in the afternoon"]] },
  { root: "თბილი", en: "warm", words: [["თბილი", null, "warm"], ["თბილისი", null, "Tbilisi"], ["გათბობა", null, "heating"]] },
  { root: "გამარჯვება", en: "victory", words: [["გამარჯობა", null, "hello"], ["გაუმარჯოს", null, "cheers"], ["გაგიმარჯოს", null, "hello, in answer"]] },
  { root: "ფეხი", en: "a foot", words: [["ფეხი", null, "a foot"], ["ფეხბურთი", null, "football"], ["ფეხსაცმელი", null, "shoes"]] },
  { root: "სტუმარი", en: "a guest", words: [["სტუმარი", null, "a guest"], ["სასტუმრო", null, "a hotel"], ["სტუმრად", null, "on a visit"]] },
  { root: "მი–", en: "to me", words: [["მინდა", null, "I want"], ["მიყვარს", null, "I love"], ["მცივა", null, "I’m cold"], ["მშია", null, "I’m hungry"], ["მტკივა", null, "it hurts me"], ["მომწონს", null, "I like"]] },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);

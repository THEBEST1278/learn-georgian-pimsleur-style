// Songs for the Song tab. Only words that are free to use: old songs whose writers died long ago, traditional
// children's songs, and a Bible verse from an old translation. (A modern song needs its writer's permission;
// one without it can still be "words only", with sections: [], teaching its vocabulary.)
//   sections: lines of th (Georgian), en (meaning), gloss: [English, Georgian] pairs in English order, so
//             the meaning lights up word by word. rom (pronunciation guide) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
//   source, sourceLabel: where to hear it sung
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: "jakob",
    title: "ძმაო იაკობ",
    titleEn: "Brother Jacob",
    artist: "Traditional · a children’s round, in words made for this course",
    source: yt("ძმაო იაკობ სიმღერა"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "You already know the tune: Frère Jacques, Are you sleeping, Brother John? The easiest place to start.",
    sections: [
      { name: "Song", lines: [
        { th: "ძმაო იაკობ, ძმაო იაკობ", en: "Brother Jacob, Brother Jacob", gloss: [["Brother", "ძმაო"], ["Jacob", "იაკობ"]] },
        { th: "გძინავს შენ? გძინავს შენ?", en: "are you sleeping? are you sleeping?", gloss: [["you", "შენ"], ["sleeping", "გძინავს"]] },
        { th: "რეკავს ზარი, რეკავს ზარი", en: "the bell is ringing, the bell is ringing", gloss: [["the bell", "ზარი"], ["ringing", "რეკავს"]] },
        { th: "დინ-დან-დონ! დინ-დან-დონ!", en: "ding, dang, dong! ding, dang, dong!", gloss: [["ding, dang, dong", "დინ-დან-დონ"]] },
      ] },
    ],
    words: [
      { id: "song-sleeping", en: "are you sleeping?", th: "გძინავს?" },
      { id: "song-bell", en: "the bell is ringing", th: "ზარი რეკავს." },
    ],
  },
  {
    id: "suliko",
    title: "სულიკო",
    titleEn: "Suliko",
    artist: "Akaki Tsereteli · 1895",
    source: yt("სულიკო სიმღერა ტექსტით"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "The most famous Georgian song. Suliko is a name, and it means little soul. Someone looks for the grave of the one they love, and asks a rose and a nightingale.",
    sections: [
      { name: "First verse", lines: [
        { th: "საყვარლის საფლავს ვეძებდი", en: "I was looking for my love’s grave", gloss: [["my love’s", "საყვარლის"], ["grave", "საფლავს"], ["I was looking for", "ვეძებდი"]] },
        { th: "ვერ ვნახე დაკარგულიყო", en: "I couldn’t find it, it was lost", gloss: [["couldn’t", "ვერ"], ["find", "ვნახე"], ["it was lost", "დაკარგულიყო"]] },
        { th: "გულამოსკვნილი ვტიროდი", en: "I wept with a breaking heart", gloss: [["I wept", "ვტიროდი"], ["with a breaking heart", "გულამოსკვნილი"]] },
        { th: "სადა ხარ, ჩემო სულიკო?", en: "where are you, my Suliko?", gloss: [["where", "სადა"], ["are you", "ხარ"], ["my", "ჩემო"], ["Suliko", "სულიკო"]] },
      ] },
      { name: "Second verse", lines: [
        { th: "ეკალში ვარდი შევნიშნე", en: "I noticed a rose among the thorns", gloss: [["I noticed", "შევნიშნე"], ["a rose", "ვარდი"], ["among the thorns", "ეკალში"]] },
        { th: "ობლად რომ ამოსულიყო", en: "that had grown up all alone", gloss: [["that", "რომ"], ["had grown up", "ამოსულიყო"], ["all alone", "ობლად"]] },
        { th: "გულის კანკალით ვკითხავდი", en: "with a trembling heart I asked it", gloss: [["with a trembling", "კანკალით"], ["heart", "გულის"], ["I asked", "ვკითხავდი"]] },
        { th: "შენ ხომ არა ხარ სულიკო?", en: "could it be you, Suliko?", gloss: [["you", "შენ"], ["could it be", "ხომ"], ["Suliko", "სულიკო"]] },
      ] },
    ],
    words: [
      { id: "song-where-my", en: "where are you, my friend?", th: "სად ხარ, ჩემო მეგობარო?" },
      { id: "song-rose", en: "a rose", th: "ვარდი." },
      { id: "song-heart", en: "a heart", th: "გული." },
      { id: "song-i-was-looking", en: "I was looking for you", th: "გეძებდი." },
    ],
  },
  {
    id: "iavnana",
    title: "იავნანა",
    titleEn: "Iavnana, a lullaby",
    artist: "Traditional",
    source: yt("იავნანა ქართული ხალხური"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "An old lullaby. Ia is a violet, vardi a rose, and nana is what you sing to a child, all over the Caucasus.",
    sections: [
      { name: "Song", lines: [
        { th: "იავნანა, ვარდო ნანა", en: "violet, nana, rose, nana", gloss: [["violet, nana", "იავნანა"], ["rose", "ვარდო"], ["nana", "ნანა"]] },
        { th: "იავნანინაო", en: "iavnaninao", gloss: [["iavnaninao", "იავნანინაო"]] },
        { th: "დაიძინე, გენაცვალე", en: "go to sleep, my darling", gloss: [["go to sleep", "დაიძინე"], ["my darling", "გენაცვალე"]] },
        { th: "იავნანინაო", en: "iavnaninao", gloss: [["iavnaninao", "იავნანინაო"]] },
      ] },
    ],
    words: [
      { id: "song-go-to-sleep", en: "go to sleep!", th: "დაიძინე!" },
      { id: "song-darling", en: "my darling", th: "გენაცვალე." },
      { id: "song-violet", en: "a violet", th: "ია." },
    ],
  },
  {
    id: "mravalzhamier",
    title: "მრავალჟამიერ",
    titleEn: "Many years",
    artist: "Traditional · a table song",
    source: yt("მრავალჟამიერ სიმღერა"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "Sung at every Georgian feast, in three voices that lean on each other. There is nothing like Georgian singing: a song from there was sent into space on Voyager in 1977.",
    sections: [
      { name: "Song", lines: [
        { th: "მრავალჟამიერ, მრავალჟამიერ", en: "for many years, for many years", gloss: [["for many years", "მრავალჟამიერ"]] },
        { th: "ღმერთმა ინებოს", en: "may God will it", gloss: [["God", "ღმერთმა"], ["may will it", "ინებოს"]] },
        { th: "თქვენი სიცოცხლე", en: "your life", gloss: [["your", "თქვენი"], ["life", "სიცოცხლე"]] },
        { th: "მრავალჟამიერ", en: "for many years", gloss: [["for many years", "მრავალჟამიერ"]] },
      ] },
    ],
    words: [
      { id: "song-many-years", en: "for many years! (a wish)", th: "მრავალჟამიერ!" },
      { id: "song-life", en: "life", th: "სიცოცხლე." },
    ],
  },
  {
    id: "psalm",
    title: "უფალი ჩემი მწყემსია",
    titleEn: "The Lord is my shepherd",
    artist: "Psalm 23, in everyday Georgian",
    source: yt("ფსალმუნი უფალი მწყემსი ჩემი"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "From the Bible, put into plain words for this course.",
    sections: [
      { name: "Psalm", lines: [
        { th: "უფალი ჩემი მწყემსია", en: "the Lord is my shepherd", gloss: [["the Lord", "უფალი"], ["my", "ჩემი"], ["shepherd", "მწყემსია"]] },
        { th: "არაფერი მომაკლდება", en: "I shall lack nothing", gloss: [["nothing", "არაფერი"], ["I shall lack", "მომაკლდება"]] },
        { th: "მწვანე მინდორზე მასვენებს", en: "he lets me rest on a green meadow", gloss: [["green", "მწვანე"], ["meadow", "მინდორზე"], ["lets me rest", "მასვენებს"]] },
        { th: "წყნარ წყალთან მივყავარ", en: "he leads me to quiet water", gloss: [["quiet", "წყნარ"], ["water", "წყალთან"], ["leads me", "მივყავარ"]] },
      ] },
    ],
    words: [
      { id: "song-lord", en: "the Lord", th: "უფალი." },
      { id: "song-shepherd", en: "a shepherd", th: "მწყემსი." },
      { id: "song-nothing", en: "nothing", th: "არაფერი." },
      { id: "song-green-meadow", en: "a green meadow", th: "მწვანე მინდორი." },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}

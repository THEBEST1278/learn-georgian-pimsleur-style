// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Georgian, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["ღიაა", null, "Open"],
    ["დღეს დაკეტილია", null, "Closed today"],
    ["გასასვლელი", null, "Exit"],
    ["ტუალეტი", null, "Toilet"],
    ["აფთიაქი", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Nino introduces herself", kind: "An introduction", lines: [
    ["გამარჯობა! მე მქვია ნინო.", null, "Hello! My name is Nino."],
    ["თბილისში ვცხოვრობ.", null, "I live in Tbilisi."],
    ["ოცდაათი წლის ვარ და მასწავლებელი ვარ.", null, "I'm thirty, and I'm a teacher."],
    ["დაოჯახებული ვარ და ორი შვილი მყავს.", null, "I'm married and I have two children."],
    ["მუსიკა მიყვარს.", null, "I like music."],
  ], questions: [
    ["How old is Nino?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["სალამი! ბოდიში, მაგვიანდება.", null, "Hi! Sorry, I'm late."],
    ["ძალიან წვიმს.", null, "It's raining a lot."],
    ["ავტობუსში ვარ.", null, "I'm on the bus."],
    ["ათ წუთში კაფეში ვიქნები.", null, "I'll be at the café in ten minutes."],
    ["ძალიან მშია! დროებით!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["ბაზარში წადი, თუ შეიძლება.", null, "Please go to the market."],
    ["პური, რძე და კვერცხი გვინდა.", null, "We need bread, milk and eggs."],
    ["და ერთი კილო პომიდორი.", null, "And a kilo of tomatoes."],
    ["თევზი არ იყიდო: ძალიან ძვირია.", null, "Don't buy fish: it's too expensive."],
    ["გმადლობ! საღამოს გნახავ.", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "A message from Batumi", kind: "A message", lines: [
    ["სალამი! ახლა ბათუმში ვარ.", null, "Hi! I'm in Batumi now."],
    ["აქ პირველად ვარ და ძალიან ლამაზია.", null, "This is my first time here, and it's very beautiful."],
    ["გუშინ მუზეუმში წავედი.", null, "Yesterday I went to the museum."],
    ["საჭმელი ძალიან გემრიელია და იაფია.", null, "The food is very good, and it's cheap."],
    ["ხვალ იწვიმებს, ამიტომ სასტუმროში დავრჩები.", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["მენატრები!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["გამარჯობა, საყვარელო! როგორ ხარ დღეს?", null, "Hello, my dear! How are you today?"],
    ["დედა ამბობს, რომ სიცხე გაქვს.", null, "Your mum says you have a fever."],
    ["ჩაი დალიე და ბევრი იძინე.", null, "Drink tea and sleep a lot."],
    ["ხვალ სამსახურში არ წახვიდე.", null, "Don't go to work tomorrow."],
    ["შენთვის ვლოცულობ.", null, "I'm praying for you."],
    ["მალე გამოჯანმრთელდი! ღმერთმა დაგლოცოს!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["ერთ დღეს მარიამი ბაზარში წავიდა.", null, "One day Mariam went to the market."],
    ["უცებ თქვა: \"სად არის ჩემი საფულე?\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["ძალიან ნერვიულობდა.", null, "She was very worried."],
    ["ერთმა კაცმა თქვა: \"ეს თქვენი საფულეა?\"", null, "A man said: “Is this your wallet?”"],
    ["\"დიახ! გმადლობთ!\" თქვა მარიამმა.", null, "“Yes! Thank you!” said Mariam."],
    ["ბოლოს ბედნიერი იყო. \"მადლობა ღმერთს!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Mariam go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);

// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Georgian, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S("greetings", ["გამარჯობა! რა გქვიათ?", "Hello! What's your name?"], ["მე მქვია ლევანი.", "My name is Levan."], ["კარგად ვარ, დიდი მადლობა.", "I'm fine, thank you very much."], ["ძილი ნებისა, დედა!", "Good night, mum!"]),
  S("getting-by", ["ქართული ვიცი.", "I know Georgian."], ["ინგლისური არ ვიცი.", "I don't know English."], ["ბოდიში, კიდევ ერთხელ!", "Sorry, once more!"], ["ეს გესმით?", "Do you understand this?"]),
  S("numbers", ["ოცი წლის ვარ.", "I'm twenty."], ["რამდენი? ხუთი?", "How many? Five?"], ["სამი და ოთხი არის შვიდი.", "Three and four is seven."], ["ას ერთი.", "A hundred and one."]),
  S("money", ["ძალიან იაფია.", "It's very cheap."], ["ბარათი არ მაქვს.", "I don't have a card."], ["ორმოცდაათი ლარი.", "Fifty lari."], ["ყავა რა ღირს?", "How much is the coffee?"]),
  S("want-have-can", ["ყავა არ მინდა.", "I don't want coffee."], ["დრო გაქვთ?", "Do you have time?"], ["ახლა სახლში უნდა წავიდე.", "I have to go home now."], ["ჩაი მიყვარს.", "I love tea."]),
  S("question-words", ["ის სად არის?", "Where is he?"], ["ის რა არის?", "What is that?"], ["რატომ მიდიხართ?", "Why are you leaving?"], ["როდის მიდიხართ?", "When are you leaving?"]),
  S("cafe", ["ორი ყავა, თუ შეიძლება.", "Two coffees, please."], ["ყავა ცივია.", "The coffee is cold."], ["შაქარი არ მინდა.", "I don't want sugar."], ["ჩაი გემრიელია.", "The tea is delicious."]),
  S("food", ["თევზს არ ვჭამ.", "I don't eat fish."], ["თევზი ძალიან გემრიელია.", "The fish is delicious."], ["კიდევ ცოტა პური, თუ შეიძლება.", "A little more bread, please."], ["ხინკალი მიყვარს.", "I love khinkali."]),
  S("market", ["პომიდორი რა ღირს?", "How much are the tomatoes?"], ["ეს წითელი გაქვთ?", "Do you have this in red?"], ["ამას ავიღებ.", "I'll take this one."], ["ხვალ ღიაა?", "Is it open tomorrow?"]),
  S("directions", ["ეკლესია ახლოს არის.", "The church is nearby."], ["მარჯვნივ მოუხვიეთ, და მერე პირდაპირ.", "Turn right, and then straight ahead."], ["ბანკი შორს არის.", "The bank is far."], ["იქ არა, აქ.", "Not there, here."]),
  S("transport", ["ავტობუსი ბათუმში მიდის?", "Does the bus go to Batumi?"], ["მატარებელი როდის მოდის?", "When does the train come?"], ["ათი წუთი მეტროთი.", "Ten minutes by metro."], ["იქ გააჩერეთ, თუ შეიძლება.", "Stop there, please."]),
  S("airport", ["ჩემი რეისი ხვალ არის.", "My flight is tomorrow."], ["ერთი კვირით ვარ აქ.", "I'm here for a week."], ["ჩემი ბარგი სად არის?", "Where is my luggage?"], ["სამუშაოდ არ ვარ აქ.", "I'm not here for work."]),
  S("hotel", ["გასაღები არ მუშაობს.", "The key doesn't work."], ["საუზმე შვიდ საათზეა.", "Breakfast is at seven."], ["ორი ღამით, თუ შეიძლება.", "For two nights, please."], ["ჩემი ოთახი ძალიან პატარაა.", "My room is very small."]),
  S("about-you", ["საქართველოში ვცხოვრობ.", "I live in Georgia."], ["ლონდონიდან ვარ.", "I'm from London."], ["მასწავლებელი არ ვარ.", "I'm not a teacher."], ["ბებიაჩემი მასწავლებელი იყო.", "My grandmother was a teacher."]),
  S("family", ["ჩემი ძმა ლონდონში ცხოვრობს.", "My brother lives in London."], ["ეს დედაჩემია.", "This is my mum."], ["ერთი შვილი მყავს.", "I have one child."], ["და არ მყავს.", "I don't have a sister."]),
  S("free-time", ["ფეხბურთი არ მიყვარს.", "I don't like football."], ["ხვალ ზღვაზე წავიდეთ?", "Shall we go to the sea tomorrow?"], ["ცურვა არ ვიცი.", "I can't swim."], ["ქართული მუსიკა მომწონს.", "I like Georgian music."]),
  S("days", ["ხვალ ორშაბათია.", "Tomorrow is Monday."], ["შაბათს ვისვენებ.", "I'm off on Saturday."], ["გუშინ პარასკევი იყო.", "Yesterday was Friday."], ["ყოველდღე ვმუშაობ.", "I work every day."]),
  S("telling-time", ["ხუთი საათია.", "It's five o'clock."], ["ერთ საათში მოვალ.", "I'll come in an hour."], ["რვა საათზე ვიწყებ.", "I start at eight."], ["ახლა დრო არ მაქვს.", "I don't have time now."]),
  S("weather", ["ხვალ ცივა?", "Is it cold tomorrow?"], ["ზამთარში თოვს.", "In winter it snows."], ["ზაფხულში ძალიან ცხელა.", "In summer it's very hot."], ["დღეს არ წვიმს.", "It's not raining today."]),
  S("feelings", ["დღეს ბედნიერი ვარ.", "I'm happy today."], ["რატომ ნერვიულობ?", "Why are you worried?"], ["არ მეშინია.", "I'm not scared."], ["ძალიან მენატრები.", "I miss you very much."]),
  S("health", ["მუცელი აღარ მტკივა.", "My stomach doesn't hurt any more."], ["ექიმი სად არის?", "Where is the doctor?"], ["დღეს უკეთ ვარ.", "I'm better today."], ["სიცხე არ მაქვს.", "I don't have a fever."]),
  S("phone", ["ჩემი ტელეფონი სად არის?", "Where is my phone?"], ["ხვალ დაგირეკავ.", "I'll call you tomorrow."], ["ანა აქ არ არის.", "Ana isn't here."], ["თქვენი ნომერი არ ვიცი.", "I don't know your number."]),
  S("city", ["ხიდი ძალიან ძველია.", "The bridge is very old."], ["მუზეუმი დღეს დაკეტილია.", "The museum is closed today."], ["თბილისი ლამაზი ქალაქია.", "Tbilisi is a beautiful city."], ["წიგნის მაღაზია სად არის?", "Where is the bookshop?"]),
  S("faith", ["ბიბლიას ვკითხულობ.", "I'm reading the Bible."], ["ეკლესია აქ არის.", "The church is here."], ["მადლობა ღმერთს, კარგად ვარ.", "Thank God, I'm well."], ["მშვიდობა მინდა.", "I want peace."]),
  S("reactions", ["ზუსტად არ ვიცი.", "I don't know exactly."], ["ძალიან კარგი იდეაა!", "It's a very good idea!"], ["მართლა მოხვალ?", "Will you really come?"], ["არა მგონია.", "I don't think so."]),
  S("home", ["შუქი არ მუშაობს.", "The light doesn't work."], ["სახლში მოდი!", "Come home!"], ["დედა სამზარეულოშია.", "Mum is in the kitchen."], ["საჭმელი ძალიან გემრიელია.", "The food is delicious."]),
  S("problems", ["გასაღები დავკარგე.", "I've lost my key."], ["ინტერნეტი არ მუშაობს.", "The internet isn't working."], ["მანქანა მომპარეს.", "My car has been stolen."], ["ყველაფერი დავკარგე.", "I’ve lost everything."]),
  S("opinions", ["მგონი, არ არის ადვილი.", "I think it's not easy."], ["ეს ჩემთვის მნიშვნელოვანია.", "This is important to me."], ["არ მომეწონა.", "I didn't like it."], ["ქართული რთული არ არის!", "Georgian isn't difficult!"]),
  S("work", ["დღეს არ ვმუშაობ.", "I'm not working today."], ["ჩემი უფროსი კარგია.", "My boss is good."], ["რვა საათზე ვამთავრებ.", "I finish at eight."], ["ახალი კომპიუტერი მინდა.", "I want a new computer."]),
  S("describing", ["ჩემი სახლი პატარაა.", "My house is small."], ["წითელი ღვინო მიყვარს.", "I love red wine."], ["ეს ახალი მანქანაა.", "This is a new car."], ["წყალი ძალიან ცივია.", "The water is very cold."]),
  S("past", ["გუშინ ხინკალი ვჭამე.", "I ate khinkali yesterday."], ["შარშან აქ ვიყავი.", "I was here last year."], ["ანა ვნახე.", "I saw Ana."], ["გუშინ არ ვმუშაობდი.", "I wasn't working yesterday."]),
  S("future", ["ხვალ ვიმუშავებ.", "I'll work tomorrow."], ["მომავალ წელს მოვალ.", "I'll come next year."], ["ხვალ სახლში არ ვიქნები.", "I won't be at home tomorrow."], ["დაგირეკავ, გპირდები.", "I'll call you, I promise."]),
  S("doing-now", ["დედას ველოდები.", "I'm waiting for mum."], ["მუსიკას ვუსმენ.", "I'm listening to music."], ["ახლა რას კითხულობ?", "What are you reading now?"], ["ბაბუას სძინავს.", "Grandpa is sleeping."]),
  S("comparing", ["ეს უფრო იაფია.", "This is cheaper."], ["ჩემი ძმა ჩემზე მაღალია.", "My brother is taller than me."], ["თბილისი უფრო დიდია.", "Tbilisi is bigger."], ["დღეს უფრო ცივა.", "It's colder today."]),
  S("connectors", ["თუ გინდა, წავიდეთ.", "If you want, let's go."], ["მხოლოდ წყალი მინდა.", "I only want water."], ["ჯერ კიდევ აქ ვარ.", "I'm still here."], ["მშია, მაგრამ დრო არ მაქვს.", "I'm hungry, but I don't have time."]),
  S("story", ["დიდი ხნის წინ აქ ვცხოვრობდი.", "I lived here a long time ago."], ["ამის შემდეგ სახლში წავედი.", "After that I went home."], ["ერთ დღეს მოვალ.", "One day I'll come."], ["უცებ გაიღვიძა.", "Suddenly he woke up."]),
];
for (const set of window.SENTENCES) for (const it of set.items) it[1] = window.LANG.romanize(it[0]);
})();

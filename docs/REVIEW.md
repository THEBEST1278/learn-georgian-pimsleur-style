# Checking the Georgian: a guide for native speakers

The course was written by Claude, not by a native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people actually say it this way?** The course teaches everyday spoken Georgian: *თქვენ* with strangers, *შენ* with friends. If people would say it differently, change it.
2. **The pronunciation guide** under each phrase (*გამარჯობა* → *ga-mar-jo-ba*). It is made by the rules in [app/lang.js](../app/lang.js).
3. **The English meaning** and the short notes the narrator reads.
4. **The computer voice.** Listen to the phrase in the app: if the voice says a word wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `hello`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **The Letters tab** in [app/letters.js](../app/letters.js) and [app/tones.js](../app/tones.js): the key words, how
  each sound is described for an English speaker, and the pairs for Tricky sounds.
- **New sentences** in [app/drills.js](../app/drills.js).
- **Word stories and families** in [app/etymology.js](../app/etymology.js). Please flag any that are wrong.
- **Songs** in [app/songs.js](../app/songs.js).
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| the course as a whole | No native speaker has read it yet. Which phrases would you never say? |
| `im-fine`, `not-bad` | *კარგად ვარ*, *არა მიშავს* |
| `how-say` | *ეს ქართულად როგორ იქნება?* |
| `that-one` | *ის მინდა* |
| `how-long` | *რამდენი დრო დასჭირდება?* |
| `quarter-past`, `quarter-to` | *სამის თხუთმეტი წუთია*, *ოთხს აკლია თხუთმეტი წუთი* |
| `sad` | *მოწყენილი ვარ*: does it say feeling down, or bored? |
| `whos-speaking` | *ვინ ბრძანდებით?* on the phone |
| `god-willing`, `believe` | The faith unit: *თუ ღმერთმა ინება*, *ღმერთის მწამს* |
| `come-on` | *მიდი!* |
| `story-over` | *ჭირი იქა, ლხინი აქა, ქატო იქა, ფქვილი აქა* |
| Conversations | *რას ინებებთ?* in a café; *მიირთვით!* when the food is brought |
| Tricky sounds | Can you hear the pop in both computer voices? |
| *სულიკო* | The words as they are usually sung? |
| The words of *ძმაო იაკობ* and Psalm 23 | They were put into Georgian for this course. |

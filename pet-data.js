/* PET (B1 Preliminary) Reading papers — five versions, six parts each.
   This file holds level metadata, version 1, and version-neutral grammar notes. */

const PET_STORAGE_KEY = 'pet-practice-progress-v1';

const PET_PARTS_V1 = [
  {
    id: 'part1',
    number: 1,
    title: 'Signs and messages',
    skill: 'Reading',
    description: 'Five short real-world texts with multiple-choice questions.',
    instructions: 'Read each notice or message and choose the correct answer, A, B or C.',
    recommendedMinutes: 6,
    type: 'reading-mc',
    passage: `1. LIBRARY — Please return all books to the desk before closing time. Books left overnight will be charged at £1 per day.

2. SCHOOL TRIP — Bring a packed lunch and warm clothes. The bus leaves at 8:30; please arrive ten minutes early.

3. CAFÉ — Today only: free coffee with any sandwich bought before 11 am.

4. FOOTBALL CLUB — Training cancelled on Wednesday because of rain. Same time next week.

5. To: Alex — Can you collect my bike from the shop? It is ready now. I will pay you back tomorrow. Sam`,
    questions: [
      { id: 1, text: 'Notice 1 — What must library users do?', options: ['Pay £1 when they borrow a book.', 'Return books before the library closes.', 'Leave books at the desk overnight.'], answer: 'B', explanation: 'The notice says books must be returned before closing time; the £1 charge is a penalty for leaving them overnight.' },
      { id: 2, text: 'Notice 2 — What should students bring?', options: ['A ticket and a map.', 'A warm drink.', 'Food and warm clothes.'], answer: 'C', explanation: '“A packed lunch and warm clothes” means food and warm clothing.' },
      { id: 3, text: 'Notice 3 — When is the coffee free?', options: ['All day today.', 'Only before 11 am.', 'Only after 11 am.'], answer: 'B', explanation: 'The offer applies to sandwiches bought “before 11 am”.' },
      { id: 4, text: 'Notice 4 — What has happened to training?', options: ['It has moved to another day this week.', 'It has been cancelled once because of the weather.', 'The club has closed permanently.'], answer: 'B', explanation: 'It was cancelled on Wednesday because of rain, but will happen at the same time next week.' },
      { id: 5, text: 'Notice 5 — What does Sam want Alex to do?', options: ['Collect a bike.', 'Repair a bike.', 'Lend him some money.'], answer: 'A', explanation: '“Collect my bike from the shop” means pick it up; Sam offers to pay Alex back.' }
    ]
  },
  {
    id: 'part2',
    number: 2,
    title: 'Matching',
    skill: 'Reading',
    description: 'Match five people with eight short advertisements.',
    instructions: 'For questions 1–5, match each person with one of the texts A–H.',
    recommendedMinutes: 8,
    type: 'matching',
    texts: [
      { label: 'A', title: 'Photo club', body: 'Saturday mornings. Bring your own camera. No experience needed and there is no fee.' },
      { label: 'B', title: 'Swimming pool', body: 'Open every day from 7 am to 9 pm. Beginner lessons every Tuesday evening.' },
      { label: 'C', title: 'Book club', body: 'Meets at the library on the first Thursday of each month. We choose one book to discuss together.' },
      { label: 'D', title: 'Skate park', body: 'Open after school until 8 pm. Helmets must be worn at all times.' },
      { label: 'E', title: 'Cooking class', body: 'Wednesday evenings. Learn to prepare simple meals with a professional chef.' },
      { label: 'F', title: 'Tennis courts', body: 'Book a court online. Rackets and balls are available to borrow at the desk.' },
      { label: 'G', title: 'Art studio', body: 'Painting classes for all ages on Saturday afternoons. Materials provided.' },
      { label: 'H', title: 'Language exchange', body: 'Practise English with native speakers over coffee every Friday evening. All levels welcome.' }
    ],
    questions: [
      { id: 1, text: 'Lisa wants to practise speaking English after work on Friday.', answer: 'H', explanation: 'The language exchange meets on Friday evenings for conversation with native speakers.' },
      { id: 2, text: 'Tom owns a camera and is free on Saturday mornings.', answer: 'A', explanation: 'The photo club meets on Saturday mornings and asks members to bring their own camera.' },
      { id: 3, text: 'Ana wants to try a sport but has no equipment.', answer: 'F', explanation: 'At the tennis courts, rackets and balls can be borrowed, so she needs no equipment.' },
      { id: 4, text: 'Ben would like a creative activity for his children on Saturday afternoon.', answer: 'G', explanation: 'The art studio runs Saturday afternoon painting classes for all ages.' },
      { id: 5, text: 'Sara wants to read more and discuss books with other people.', answer: 'C', explanation: 'The book club meets monthly at the library to discuss a chosen book.' }
    ]
  },
  {
    id: 'part3',
    number: 3,
    title: 'Longer text',
    skill: 'Reading',
    description: 'Read an article and answer five detailed questions.',
    instructions: 'Read the article and choose the best answer, A, B or C, for each question.',
    recommendedMinutes: 10,
    type: 'reading-mc',
    passage: `When her school announced a competition to design a community garden, Mia thought it would be a good chance to get outside. She had never grown anything before, but she liked the idea of turning an empty corner of the playground into somewhere green.

Her first plan was too ambitious. She wanted fruit trees, a pond and a wooden bridge. Her science teacher, Mr Ellis, pointed out that they had only £200 and a term in which to finish the project. “Start small,” he advised. “Prove that it works, then ask for more.”

Mia redesigned the plan. Her class built six raised beds from recycled wood and filled them with soil. Each group chose what to grow: tomatoes, herbs, salads and strawberries. The work was harder than expected. Watering every day in the hot weeks took time, and a few plants died because they were watered too much.

Then something unexpected happened. Pupils from other classes began to visit at lunchtime. They asked questions, helped with the watering and even started their own small pots on the windowsills. The garden became a place where students talked to each other instead of looking at their phones.

At the end of the term, Mia's class won the competition. The prize was £500, which they spent on more beds and a rainwater tank. Mia says the best part was not the prize. “I used to think gardening was something old people did,” she laughs. “Now I check on my plants every morning before school.”`,
    questions: [
      { id: 1, text: 'Why did Mia enter the competition?', options: ['She wanted to spend more time outdoors.', 'She already knew how to grow fruit.', 'Her teacher made her do it.'], answer: 'A', explanation: 'The first paragraph says she thought it was “a good chance to get outside”.' },
      { id: 2, text: 'What was the problem with Mia’s first plan?', options: ['It was too expensive and too big.', 'It used the wrong plants.', 'Nobody liked the design.'], answer: 'A', explanation: 'Mr Ellis said they had only £200 and one term, so the trees, pond and bridge were unrealistic.' },
      { id: 3, text: 'What advice did Mr Ellis give?', options: ['Ask the school for more money.', 'Begin with something simple.', 'Work on the project alone.'], answer: 'B', explanation: 'He said “Start small” and prove it works before asking for more.' },
      { id: 4, text: 'What surprised Mia and her class?', options: ['Some plants grew too quickly.', 'Other students became interested and joined in.', 'The competition was cancelled.'], answer: 'B', explanation: 'Pupils from other classes visited, helped water the plants and started their own pots.' },
      { id: 5, text: 'What does Mia say she enjoys most now?', options: ['Winning the prize money.', 'Talking to her science teacher.', 'Looking after her plants each morning.'], answer: 'C', explanation: 'In the final paragraph she says the best part was not the prize, and that she checks her plants every morning.' }
    ]
  },
  {
    id: 'part4',
    number: 4,
    title: 'Gapped text',
    skill: 'Reading',
    description: 'Put five sentences back into an article in the correct order.',
    instructions: 'Read the article and choose from the sentences A–F the one which fits each gap. There is one extra sentence you do not need.',
    recommendedMinutes: 8,
    type: 'gapped-text',
    sentences: [
      { label: 'A', text: 'At first, even a short run left him breathless.' },
      { label: 'B', text: 'This gave him something to work towards each week.' },
      { label: 'C', text: 'He now runs five kilometres without stopping.' },
      { label: 'D', text: 'His friends were surprised by the change.' },
      { label: 'E', text: 'However, he soon discovered that the hardest part was starting.' },
      { label: 'F', text: 'The park was busy with dog walkers and families.' }
    ],
    segments: [
      { text: 'Daniel had never been interested in running. Last year, though, his doctor suggested that he needed to do more exercise. ' },
      { gap: 1 },
      { text: ' He bought a pair of trainers and joined a local running group that met every Saturday morning.\n\n' },
      { gap: 2 },
      { text: ' The group trained for a park run — a five-kilometre event open to everyone. ' },
      { gap: 3 },
      { text: ' Slowly he got stronger. Six months later, he took part in his first race. ' },
      { gap: 4 },
      { text: ' They had only ever known him as someone who preferred watching sport on television.\n\nDaniel says the secret is to set small goals. ' },
      { gap: 5 },
      { text: ' “Do not think about the distance,” he says. “Just put on your trainers and go.”' }
    ],
    gaps: {
      1: { answer: 'E', explanation: 'The contrast with “However” follows the doctor’s advice and introduces the real difficulty — getting started.' },
      2: { answer: 'A', explanation: 'This describes his early attempts, before the mention of the park run in the next sentence.' },
      3: { answer: 'B', explanation: '“This” refers to training for the park run, which gave him a weekly goal.' },
      4: { answer: 'D', explanation: 'The following sentence explains why his friends were surprised.' },
      5: { answer: 'C', explanation: 'This is the small goal/result that illustrates his advice about setting goals. F is the extra sentence.' }
    }
  },
  {
    id: 'part5',
    number: 5,
    title: 'Multiple-choice cloze',
    skill: 'Use of English',
    description: 'Choose the correct word for each of six gaps.',
    instructions: 'For questions 1–6, read the text and choose the best word, A, B, C or D, for each gap.',
    recommendedMinutes: 6,
    type: 'gap-mc',
    segments: [
      { text: 'Our school newspaper started three years ago with just four students. At first, nobody thought it would ' },
      { gap: 1 },
      { text: ' very successful. Now twenty students write for it every month.\n\nThe paper covers everything from school trips ' },
      { gap: 2 },
      { text: ' new films. Last month we interviewed a local writer, who told us that the best stories are the ones you can ' },
      { gap: 3 },
      { text: ' with someone else. Our readers often send us letters ' },
      { gap: 4 },
      { text: ' questions about friendships and exams. We try to answer as many as we can.\n\nWorking on the paper has ' },
      { gap: 5 },
      { text: ' my writing a lot. It has also taught me to listen carefully ' },
      { gap: 6 },
      { text: ' people before I write about them.' }
    ],
    gaps: {
      1: { options: ['become', 'make', 'do', 'get'], answer: 'A', explanation: '“Become successful” is the correct verb here; “make” and “do” do not work with the adjective.' },
      2: { options: ['with', 'to', 'from', 'about'], answer: 'B', explanation: '“From … to …” is used to list a range of things: from school trips to new films.' },
      3: { options: ['talk', 'share', 'speak', 'say'], answer: 'B', explanation: 'You “share” a story with someone; the other verbs do not take this structure.' },
      4: { options: ['ask', 'asking', 'asks', 'asked'], answer: 'B', explanation: 'The reduced relative clause “letters asking questions” is correct after the plural noun.' },
      5: { options: ['raised', 'grown', 'improved', 'increased'], answer: 'C', explanation: '“Improved my writing” means made it better; the other verbs do not collocate here.' },
      6: { options: ['at', 'to', 'for', 'on'], answer: 'B', explanation: 'The fixed phrase is “listen to someone”.' }
    }
  },
  {
    id: 'part6',
    number: 6,
    title: 'Open cloze',
    skill: 'Use of English',
    description: 'Write one word in each of six gaps.',
    instructions: 'For questions 1–6, read the text and think of the word which best fits each gap. Use only one word in each gap.',
    recommendedMinutes: 6,
    type: 'gap-open',
    segments: [
      { text: 'Every Sunday, a small market opens ' },
      { gap: 1 },
      { text: ' the centre of our town. It is ' },
      { gap: 2 },
      { text: ' popular than the supermarket, because you can meet the people who grow the food.\n\nMy mother goes there ' },
      { gap: 3 },
      { text: ' she needs fresh vegetables. Last week we bought strawberries and ' },
      { gap: 4 },
      { text: ' of them were delicious. There is also a man ' },
      { gap: 5 },
      { text: ' sells homemade bread. He arrives at six in the morning, ' },
      { gap: 6 },
      { text: ' the stalls open at eight.' }
    ],
    gaps: {
      1: { answer: 'in', alternatives: [], explanation: 'A market opens “in” a place such as the centre of town.' },
      2: { answer: 'more', alternatives: [], explanation: 'The comparative is needed because it is followed by “than”.' },
      3: { answer: 'when', alternatives: ['if'], explanation: '“When she needs…” introduces the time/condition for her visit.' },
      4: { answer: 'both', alternatives: ['all'], explanation: '“Both of them” refers to two things — here, two baskets of strawberries.' },
      5: { answer: 'who', alternatives: ['that'], explanation: 'A relative pronoun referring to a person: “a man who sells bread”.' },
      6: { answer: 'while', alternatives: ['but', 'and'], explanation: '“While” contrasts his early arrival with the later opening time.' }
    }
  }
];

const PET_PART_META = PET_PARTS_V1.map((part) => ({
  id: part.id,
  number: part.number,
  title: part.title,
  skill: part.skill,
  description: part.description,
  instructions: part.instructions,
  recommendedMinutes: part.recommendedMinutes,
  type: part.type
}));

function PP(number, content) {
  return Object.assign({}, PET_PART_META[number - 1], content);
}

const PET_TESTS = { test1: PET_PARTS_V1 };

/* Version-neutral B1 grammar notes. Each note lists the question numbers it helps with. */
const PET_GRAMMAR_NOTES = {
  part1: [
    { title: 'Read notices for their main message', questions: [1, 2, 4], body: 'A notice usually has one practical message. Ask yourself what the reader must do or what has changed, rather than translating every word.' },
    { title: 'Look for time and place details', questions: [2, 3], body: 'Times, dates and places are common exam details. Underline expressions such as “before 11 am” or “arrive ten minutes early”.' },
    { title: 'Check who is writing to whom', questions: [5], body: 'In short messages, identify the writer and the reader first. Then decide what action the writer wants.' }
  ],
  part2: [
    { title: 'Match meaning, not the same words', questions: [1, 2, 3, 4, 5], body: 'The person descriptions and the adverts use different words for the same idea. Look for synonyms: “practise speaking” matches “language exchange”.' },
    { title: 'Check every condition', questions: [2, 3, 4], body: 'A person may have a free time or own a particular item. Make sure the chosen text matches all the details, not just the topic.' }
  ],
  part3: [
    { title: 'Find the evidence in the text', questions: [1, 2, 3], body: 'Detail questions usually follow the order of the article. Find the sentence that states the fact before you choose an option.' },
    { title: 'Notice what changed or surprised someone', questions: [4, 5], body: 'Words such as “however”, “then” and “unexpected” often introduce the answer to a question about a change or reaction.' }
  ],
  part4: [
    { title: 'Reference words look backwards', questions: [1, 2, 3], body: '“This”, “he” and “they” must refer to something already mentioned. Check that the sentence before the gap gives a clear target.' },
    { title: 'Linkers show the direction', questions: [4, 5], body: '“However” signals contrast; “at first” introduces an early stage. Choose the sentence that fits the logic around the gap.' }
  ],
  part5: [
    { title: 'Word partners (collocations)', questions: [1, 4, 5, 6], body: 'Learn which words go together: “become successful”, “improve writing”, “listen to”, “ask questions”.' },
    { title: 'Prepositions and structures', questions: [2, 3], body: '“From … to …” lists a range, and “share something with someone” has a fixed structure.' }
  ],
  part6: [
    { title: 'Articles and comparatives', questions: [1, 2], body: 'Use “in” for places, and remember that “than” must follow a comparative such as “more”.' },
    { title: 'Relative pronouns and linkers', questions: [3, 4, 5, 6], body: '“Who” refers to people; “while” contrasts two times or situations. Read the whole sentence before writing one word.' }
  ]
};

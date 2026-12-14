/* A2 Key papers — five versions, five reading parts each.
   This file holds level metadata, version 1, and version-neutral A2 grammar notes. */

const KEY_STORAGE_KEY = 'key-practice-progress-v1';

const KEY_PARTS_V1 = [
  {
    id: 'part1',
    number: 1,
    title: 'Short messages',
    skill: 'Reading',
    description: 'Six real-world notices and messages with multiple-choice questions.',
    instructions: 'Read each text and choose the best answer, A, B or C.',
    recommendedMinutes: 6,
    type: 'reading-mc',
    passage: `1. SCHOOL LIBRARY — All books must be returned by Friday. You can borrow books again on Monday.

2. BUS STOP — The number 12 bus will not stop here today. Please take the number 15 from the next stop.

3. Hi Nina, I cannot come to your party on Saturday because I am visiting my grandmother. See you at school on Monday! Tom

4. SWIMMING POOL — Closed until 10 am on Sundays for cleaning. Open as usual Monday to Saturday.

5. SALE — All jackets are half price this week only. Shoes are not included.

6. To: Ben — Do not forget your football boots! The match starts at 4 pm, so please be at the park by 3:30. Coach Ali`,
    questions: [
      { id: 1, text: 'Notice 1 — When must books be returned?', options: ['On Monday.', 'On Friday.', 'Before every lesson.'], answer: 'B', explanation: 'The notice says all books must be returned by Friday; Monday is when borrowing starts again.' },
      { id: 2, text: 'Notice 2 — What should passengers do today?', options: ['Wait for the number 12 here.', 'Take the number 15 from the next stop.', 'Walk to the bus station.'], answer: 'B', explanation: 'The number 12 is not stopping, and passengers are told to take the number 15 at the next stop.' },
      { id: 3, text: 'Message 3 — Why cannot Tom go to the party?', options: ['He is ill.', 'He has to study.', 'He is visiting his grandmother.'], answer: 'C', explanation: 'Tom says he is visiting his grandmother on Saturday.' },
      { id: 4, text: 'Notice 4 — What is different on Sundays?', options: ['The pool opens later.', 'The pool is closed all day.', 'The pool is only for children.'], answer: 'A', explanation: 'On Sundays the pool stays closed until 10 am, so it opens later than usual.' },
      { id: 5, text: 'Notice 5 — What is on sale?', options: ['Shoes.', 'Jackets.', 'Everything in the shop.'], answer: 'B', explanation: 'Only jackets are half price; the notice says shoes are not included.' },
      { id: 6, text: 'Message 6 — What must Ben do?', options: ['Bring his boots and arrive by 3:30.', 'Start the match at 3:30.', 'Meet Coach Ali at 4 pm.'], answer: 'A', explanation: 'Coach Ali reminds Ben about his boots and asks him to be at the park by 3:30.' }
    ]
  },
  {
    id: 'part2',
    number: 2,
    title: 'Multiple matching',
    skill: 'Reading',
    description: 'Match seven statements with three short texts about young people.',
    instructions: 'Read the three texts. For questions 1–7, choose the person, A, B or C, who matches each statement.',
    recommendedMinutes: 8,
    type: 'matching',
    texts: [
      { label: 'A', title: 'Maya', body: 'I have a dog called Rex. I take him for a walk before school every morning. On Saturdays I help at an animal home near my house. I love biology and I would like to be a vet one day.' },
      { label: 'B', title: 'Leo', body: 'At weekends I go hiking in the hills with my dad. I take my camera because I like photographing birds. Last summer we slept in a tent for a week. I prefer quiet places to busy cities.' },
      { label: 'C', title: 'Sofia', body: 'I enjoy making things. I paint pictures and I also make clothes for my friends. On Friday evenings I have guitar lessons. My favourite food is my grandmother’s soup, and I am learning to cook it.' }
    ],
    questions: [
      { id: 1, text: 'Who would like a job working with animals?', answer: 'A', explanation: 'Maya says she would like to be a vet, a doctor for animals.' },
      { id: 2, text: 'Who walks in the countryside at weekends?', answer: 'B', explanation: 'Leo goes hiking in the hills with his dad at weekends.' },
      { id: 3, text: 'Who plays an instrument?', answer: 'C', explanation: 'Sofia has guitar lessons on Friday evenings.' },
      { id: 4, text: 'Who has slept in a tent?', answer: 'B', explanation: 'Leo and his dad slept in a tent for a week last summer.' },
      { id: 5, text: 'Who has a pet at home?', answer: 'A', explanation: 'Maya has a dog called Rex.' },
      { id: 6, text: 'Who enjoys both art and cooking?', answer: 'C', explanation: 'Sofia paints pictures and is learning to cook her grandmother’s soup.' },
      { id: 7, text: 'Who likes taking photographs?', answer: 'B', explanation: 'Leo takes his camera hiking because he likes photographing birds.' }
    ]
  },
  {
    id: 'part3',
    number: 3,
    title: 'Longer text',
    skill: 'Reading',
    description: 'Read a story and answer five detailed questions.',
    instructions: 'Read the text and choose the best answer, A, B or C, for each question.',
    recommendedMinutes: 10,
    type: 'reading-mc',
    passage: `On her way home from school, Emma found a wallet on the bus. It was brown and quite old. Inside there was a photo of a family, a bus ticket and twenty pounds. Nobody was sitting near it.

Emma took the wallet to the bus station office. A woman behind the desk asked her to wait. Ten minutes later, a man came in. He looked worried and was holding a small bag. When he saw the wallet, he smiled. “Thank you,” he said. “I lost it this morning. The photo is of my children.”

Emma felt happy, but she also felt a little nervous because she had never spoken to a stranger at the bus station before. The man offered her twenty pounds, but she said no. “I am glad you have it back,” she said.

The next week, Emma saw the same man at the bus stop. He gave her a small box. Inside was a ticket for a football match, with two seats — one for him and one for Emma. Her favourite team was playing. Emma still remembers that day. She says that doing something kind made her feel braver than any football match.`,
    questions: [
      { id: 1, text: 'Where did Emma find the wallet?', options: ['At school.', 'On the bus.', 'At the football match.'], answer: 'B', explanation: 'The first sentence says she found it on the bus on her way home from school.' },
      { id: 2, text: 'What was inside the wallet?', options: ['A photo, a ticket and money.', 'A phone and a key.', 'Only twenty pounds.'], answer: 'A', explanation: 'It contained a family photo, a bus ticket and twenty pounds.' },
      { id: 3, text: 'How did Emma feel when she spoke to the man?', options: ['Angry.', 'A little nervous.', 'Very bored.'], answer: 'B', explanation: 'She felt happy but also a little nervous because she had never spoken to a stranger there before.' },
      { id: 4, text: 'What did the man want to give Emma at first?', options: ['A football ticket.', 'Twenty pounds.', 'A small box.'], answer: 'B', explanation: 'He offered her twenty pounds, but she said no.' },
      { id: 5, text: 'What does Emma say she remembers most about that day?', options: ['Winning the football match.', 'Meeting the man’s children.', 'That being kind made her braver.'], answer: 'C', explanation: 'In the last sentence she says doing something kind made her feel braver than any football match.' }
    ]
  },
  {
    id: 'part4',
    number: 4,
    title: 'Multiple-choice cloze',
    skill: 'Use of English',
    description: 'Choose the correct word for each of six gaps.',
    instructions: 'For questions 1–6, read the text and choose the best word, A, B, C or D, for each gap.',
    recommendedMinutes: 6,
    type: 'gap-mc',
    segments: [
      { text: 'I have always ' },
      { gap: 1 },
      { text: ' interested in animals. My uncle works ' },
      { gap: 2 },
      { text: ' a vet, and on Saturdays I help him in his clinic. I like to ' },
      { gap: 3 },
      { text: ' the dogs and give them fresh water. Last month a woman ' },
      { gap: 4 },
      { text: ' us a sick cat. We looked after it ' },
      { gap: 5 },
      { text: ' it was strong again. Now the cat is ' },
      { gap: 6 },
      { text: ' and runs around the clinic all day.' }
    ],
    gaps: {
      1: { options: ['had', 'been', 'gone', 'made'], answer: 'B', explanation: 'The present perfect of “be” is “have been”: “I have always been interested”.' },
      2: { options: ['for', 'at', 'as', 'with'], answer: 'C', explanation: '“Work as a vet” describes someone’s job.' },
      3: { options: ['drink', 'feed', 'eat', 'give'], answer: 'B', explanation: 'You “feed” an animal, meaning you give it food.' },
      4: { options: ['put', 'took', 'brought', 'carried'], answer: 'C', explanation: 'She “brought” the cat to the clinic, meaning she took it there with her.' },
      5: { options: ['because', 'when', 'while', 'until'], answer: 'D', explanation: '“Until” shows that the care continued up to the time the cat became strong.' },
      6: { options: ['health', 'healthily', 'healthy', 'healthier'], answer: 'C', explanation: 'After “is” we need the adjective “healthy”.' }
    }
  },
  {
    id: 'part5',
    number: 5,
    title: 'Open cloze',
    skill: 'Use of English',
    description: 'Write one word in each of six gaps in an email.',
    instructions: 'For questions 1–6, read the email and think of the word which best fits each gap. Use only one word in each gap.',
    recommendedMinutes: 6,
    type: 'gap-open',
    segments: [
      { text: 'Hi Grandma,\n\nThank you ' },
      { gap: 1 },
      { text: ' your letter. I am looking ' },
      { gap: 2 },
      { text: ' to seeing you next weekend. The train leaves ' },
      { gap: 3 },
      { text: ' 9 o’clock, and Mum will pick me ' },
      { gap: 4 },
      { text: ' at the station. I have bought the book ' },
      { gap: 5 },
      { text: ' you wanted. I hope the weather will ' },
      { gap: 6 },
      { text: ' nice.\n\nLove,\nAnna' }
    ],
    gaps: {
      1: { answer: 'for', alternatives: [], explanation: 'We thank someone “for” something: “Thank you for your letter”.' },
      2: { answer: 'forward', alternatives: [], explanation: 'The fixed phrase is “look forward to” something.' },
      3: { answer: 'at', alternatives: [], explanation: 'We use “at” with a clock time: “at 9 o’clock”.' },
      4: { answer: 'up', alternatives: [], explanation: '“Pick someone up” means collect them in a car.' },
      5: { answer: 'that', alternatives: ['which'], explanation: '“That” (or “which”) introduces the description of the book.' },
      6: { answer: 'be', alternatives: [], explanation: 'After “will” we use the infinitive without “to”: “will be nice”.' }
    }
  }
];

const KEY_TESTS = { test1: KEY_PARTS_V1 };

/* Version-neutral A2 grammar notes. Each note lists the question numbers it helps with. */
const KEY_GRAMMAR_NOTES = {
  part1: [
    { title: 'Find the main message', questions: [1, 2, 4, 5], body: 'A short notice has one practical message. Ask yourself what the reader must do or what has changed, instead of translating every word.' },
    { title: 'Check times, places and people', questions: [1, 2, 3, 6], body: 'Underline details such as “by Friday”, “the next stop” or “by 3:30”. Wrong answers often change one small detail.' },
    { title: 'Read messages for the action', questions: [3, 6], body: 'In a note or email, first identify who is writing. Then ask what the writer wants the other person to do.' }
  ],
  part2: [
    { title: 'Match meaning, not words', questions: [1, 2, 4, 5, 7], body: 'The questions and texts often use different words for the same idea. “Wants a job with animals” matches “would like to be a vet”.' },
    { title: 'Check every detail', questions: [3, 6], body: 'Make sure the person matches all the information in the statement, not just the general topic.' }
  ],
  part3: [
    { title: 'Answers follow the order of the text', questions: [1, 2, 3], body: 'Detail questions usually follow the story. Find the sentence that gives the fact before you choose an option.' },
    { title: 'Look for feelings and changes', questions: [3, 4, 5], body: 'Words such as “nervous”, “glad” and “still remembers” tell you how someone felt or what mattered to them.' }
  ],
  part4: [
    { title: 'Learn common word partners', questions: [1, 2, 3, 4], body: 'Some words must go together: “been interested”, “work as”, “feed a dog”, “bring something to a place”.' },
    { title: 'Choose the right word class', questions: [5, 6], body: 'Use a linker such as “until” to show time, and an adjective such as “healthy” after the verb “be”.' }
  ],
  part5: [
    { title: 'Prepositions after verbs', questions: [1, 2, 3, 4], body: 'Learn the whole phrase: “thank you for”, “look forward to”, “at 9 o’clock”, “pick someone up”.' },
    { title: 'Small grammar words', questions: [5, 6], body: '“That” links the description to the noun, and after “will” we use the infinitive without “to”.' }
  ]
};

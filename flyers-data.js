/* A2 Flyers papers — five versions, six auto-markable parts each, following the
   real Reading and Writing task types. Version 1, metadata and language notes. */

const FLYERS_STORAGE_KEY = 'flyers-practice-progress-v1';

const FLYERS_PARTS_V1 = [
  {
    id: 'part1',
    number: 1,
    title: 'Words and meanings',
    skill: 'Reading',
    description: 'Choose the right word from a box of fifteen to match ten definitions.',
    instructions: 'Look and read. Choose the correct word for each definition — drag it onto the line, or tap a word and then tap the line. There are fifteen words but only ten sentences.',
    segmentsTitle: 'Definitions',
    recommendedMinutes: 6,
    type: 'gap-wordbank',
    wordBank: ['astronaut', 'dentist', 'envelope', 'farmer', 'helmet', 'hospital', 'jam', 'library', 'parrot', 'pilot', 'postcard', 'restaurant', 'shoulder', 'tennis', 'umbrella'],
    segments: [
      { text: '1. You write on this and send it to a friend: ' }, { gap: 1 },
      { text: '\n\n2. This person flies a plane: ' }, { gap: 2 },
      { text: '\n\n3. You wear this to keep your head safe: ' }, { gap: 3 },
      { text: '\n\n4. You go here to read or borrow books: ' }, { gap: 4 },
      { text: '\n\n5. This person looks after your teeth: ' }, { gap: 5 },
      { text: '\n\n6. This bird can copy words that you say: ' }, { gap: 6 },
      { text: '\n\n7. You put this on bread and it is made from fruit: ' }, { gap: 7 },
      { text: '\n\n8. This is part of your body between your neck and your arm: ' }, { gap: 8 },
      { text: '\n\n9. You use this when it rains: ' }, { gap: 9 },
      { text: '\n\n10. This person works with animals on a farm: ' }, { gap: 10 }
    ],
    gaps: {
      1: { answer: 'postcard', alternatives: [], explanation: 'A postcard is a small card you write on and send to someone.' },
      2: { answer: 'pilot', alternatives: [], explanation: 'A pilot flies a plane.' },
      3: { answer: 'helmet', alternatives: [], explanation: 'A helmet protects your head.' },
      4: { answer: 'library', alternatives: [], explanation: 'You borrow books from a library.' },
      5: { answer: 'dentist', alternatives: [], explanation: 'A dentist looks after people’s teeth.' },
      6: { answer: 'parrot', alternatives: [], explanation: 'A parrot is a bird that can copy words.' },
      7: { answer: 'jam', alternatives: [], explanation: 'Jam is made from fruit and you spread it on bread.' },
      8: { answer: 'shoulder', alternatives: [], explanation: 'Your shoulder is between your neck and your arm.' },
      9: { answer: 'umbrella', alternatives: [], explanation: 'You hold an umbrella over you when it rains.' },
      10: { answer: 'farmer', alternatives: [], explanation: 'A farmer works on a farm, often with animals.' }
    }
  },
  {
    id: 'part2',
    number: 2,
    title: 'Complete the conversation',
    skill: 'Reading',
    description: 'Choose the correct missing lines to complete a conversation between two people.',
    instructions: 'Complete the conversation. For each gap, choose the correct line, A–H. There are three lines you do not need.',
    recommendedMinutes: 5,
    type: 'gapped-text',
    sentences: [
      { label: 'A', text: 'We will leave at eight o’clock.' },
      { label: 'B', text: 'Yes, I have got my camera.' },
      { label: 'C', text: 'To the science museum.' },
      { label: 'D', text: 'No, the bus stops at our school gate.' },
      { label: 'E', text: 'I am really excited!' },
      { label: 'F', text: 'You need to bring your lunch.' },
      { label: 'G', text: 'It finishes at half past three.' },
      { label: 'H', text: 'My friend Mia is coming too.' }
    ],
    segments: [
      { text: 'Dad: Where are you going tomorrow?\n\nRuby: ' }, { gap: 1 },
      { text: '\n\nDad: What time do we leave?\n\nRuby: ' }, { gap: 2 },
      { text: '\n\nDad: Have you got your camera?\n\nRuby: ' }, { gap: 3 },
      { text: '\n\nDad: What do I need to bring?\n\nRuby: ' }, { gap: 4 },
      { text: '\n\nDad: When does the museum close?\n\nRuby: ' }, { gap: 5 }
    ],
    gaps: {
      1: { answer: 'C', explanation: 'Dad asks where they are going, so Ruby says “To the science museum”.' },
      2: { answer: 'A', explanation: 'The question asks for a time: “We will leave at eight o’clock”.' },
      3: { answer: 'B', explanation: '“Have you got your camera?” is answered by “Yes, I have”.' },
      4: { answer: 'F', explanation: 'Dad asks what to bring, so the answer is “You need to bring your lunch”.' },
      5: { answer: 'G', explanation: '“When does it close?” is answered with a time: “half past three”.' }
    }
  },
  {
    id: 'part3',
    number: 3,
    title: 'Choose words from the box',
    skill: 'Reading',
    description: 'Read a short text and copy the correct words from the box into six gaps.',
    instructions: 'Read the text. Drag the correct word from the box into each gap, or tap a word and then tap the gap.',
    recommendedMinutes: 6,
    type: 'gap-wordbank',
    wordBank: ['dig', 'flowers', 'seeds', 'sunny', 'teacher', 'wait', 'water'],
    segmentsTitle: 'Text',
    segments: [
      { text: 'Our class has a small garden behind the school. Last month our ' }, { gap: 1 },
      { text: ' gave us some ' }, { gap: 2 },
      { text: '. First we had to ' }, { gap: 3 },
      { text: ' the soil. Then we put the seeds in and gave them ' }, { gap: 4 },
      { text: '. The garden is very ' }, { gap: 5 },
      { text: ' now, and there are ' }, { gap: 6 },
      { text: ' everywhere.' }
    ],
    gaps: {
      1: { answer: 'teacher', alternatives: [], explanation: 'A teacher gives the class the seeds.' },
      2: { answer: 'seeds', alternatives: [], explanation: 'You plant seeds in a garden.' },
      3: { answer: 'dig', alternatives: [], explanation: '“Had to” is followed by the infinitive: “dig the soil”.' },
      4: { answer: 'water', alternatives: [], explanation: 'Plants need water to grow.' },
      5: { answer: 'sunny', alternatives: [], explanation: 'The adjective “sunny” describes the garden in good weather.' },
      6: { answer: 'flowers', alternatives: [], explanation: 'The plural “flowers” matches “there are”.' }
    }
  },
  {
    id: 'part4',
    number: 4,
    title: 'Choose the correct word',
    skill: 'Reading',
    description: 'Read a story with ten gaps and choose the best word, A, B or C, for each one.',
    instructions: 'Read the story. For each question, choose the correct word, A, B or C.',
    recommendedMinutes: 8,
    type: 'gap-mc',
    segments: [
      { text: 'Last Sunday, Tom ' }, { gap: 1 },
      { text: ' in the park when he heard a noise. Under a tree there ' }, { gap: 2 },
      { text: ' a small cat. It was ' }, { gap: 3 },
      { text: ' and hungry. Tom ' }, { gap: 4 },
      { text: ' it home and gave it some milk. His mother said, “We must ' }, { gap: 5 },
      { text: ' its owner.” They put a notice ' }, { gap: 6 },
      { text: ' the shop window. The next day, a girl ' }, { gap: 7 },
      { text: ' the notice and came to their house. She was very ' }, { gap: 8 },
      { text: '. “Thank you!” she said. Tom was happy too, ' }, { gap: 9 },
      { text: ' he had to say goodbye to the cat. Now he visits it ' }, { gap: 10 },
      { text: ' Saturday.' }
    ],
    gaps: {
      1: { options: ['walk', 'was walking', 'walks'], answer: 'B', explanation: 'The past continuous “was walking” describes what was happening when he heard the noise.' },
      2: { options: ['is', 'was', 'were'], answer: 'B', explanation: 'The story is in the past and “a small cat” is singular: “there was”.' },
      3: { options: ['scared', 'scary', 'scare'], answer: 'A', explanation: 'The cat felt afraid, so we use “scared”.' },
      4: { options: ['take', 'took', 'takes'], answer: 'B', explanation: '“Took” is the past of “take”.' },
      5: { options: ['find', 'found', 'finding'], answer: 'A', explanation: 'After “must” we use the infinitive without “to”: “must find”.' },
      6: { options: ['in', 'on', 'under'], answer: 'A', explanation: 'The notice was “in the shop window”.' },
      7: { options: ['read', 'reads', 'reading'], answer: 'A', explanation: '“Read” is the past of “read” and fits “the next day”.' },
      8: { options: ['happy', 'happily', 'happiness'], answer: 'A', explanation: 'After “was” we need the adjective “happy”.' },
      9: { options: ['because', 'so', 'but'], answer: 'C', explanation: '“But” joins two contrasting ideas: he was happy but sad to say goodbye.' },
      10: { options: ['every', 'each', 'all'], answer: 'A', explanation: 'The fixed phrase is “every Saturday”.' }
    }
  },
  {
    id: 'part5',
    number: 5,
    title: 'Complete the sentences',
    skill: 'Reading',
    description: 'Read a story and complete seven sentences with one, two or three words.',
    instructions: 'Look at the story and read the sentences. Write one, two or three words in each gap.',
    recommendedMinutes: 8,
    type: 'gap-open',
    segmentsTitle: 'Sentences',
    passage: `A summer surprise

Amir lived in a small house near the sea. Every morning he helped his father in the boat. One day, Amir found a bottle in the sand. Inside there was a piece of paper. It said, “Come to the old lighthouse at six o’clock.” Amir was curious. He told his sister, Leila, and they walked along the beach together.

At the lighthouse, a friendly man was waiting. He gave them two tickets for a boat trip. “You found my message,” he smiled.`,
    segments: [
      { text: '1. Amir’s house was near the ' }, { gap: 1 }, { text: '.' },
      { text: '\n\n2. He helped his father in the ' }, { gap: 2 }, { text: ' every morning.' },
      { text: '\n\n3. Amir found a ' }, { gap: 3 }, { text: ' in the sand.' },
      { text: '\n\n4. There was a piece of paper ' }, { gap: 4 }, { text: ' the bottle.' },
      { text: '\n\n5. The message said to come to the old ' }, { gap: 5 }, { text: ' at six o’clock.' },
      { text: '\n\n6. Amir and Leila walked along the ' }, { gap: 6 }, { text: ' together.' },
      { text: '\n\n7. The man gave them two tickets for a ' }, { gap: 7 }, { text: '.' }
    ],
    gaps: {
      1: { answer: 'sea', alternatives: [], explanation: 'The first sentence says the house was near the sea.' },
      2: { answer: 'boat', alternatives: [], explanation: 'Amir helped his father in the boat every morning.' },
      3: { answer: 'bottle', alternatives: [], explanation: 'He found a bottle in the sand.' },
      4: { answer: 'inside', alternatives: ['in'], explanation: 'The paper was inside the bottle.' },
      5: { answer: 'lighthouse', alternatives: [], explanation: 'The message invited them to the old lighthouse.' },
      6: { answer: 'beach', alternatives: ['sand'], explanation: 'They walked along the beach together.' },
      7: { answer: 'boat trip', alternatives: ['trip'], explanation: 'The man gave them two tickets for a boat trip.' }
    }
  },
  {
    id: 'part6',
    number: 6,
    title: 'Complete the diary',
    skill: 'Reading',
    description: 'Write one missing word in each of five gaps in a diary entry.',
    instructions: 'Read the diary and think of the missing word. Write one word in each gap.',
    recommendedMinutes: 5,
    type: 'gap-open',
    segmentsTitle: 'Diary',
    segments: [
      { text: 'Dear Diary,\n\nToday we ' }, { gap: 1 },
      { text: ' a picnic in the park. The sun ' }, { gap: 2 },
      { text: ' shining and everyone was happy. My brother ' }, { gap: 3 },
      { text: ' a ball with his new friend. We ' }, { gap: 4 },
      { text: ' sandwiches and fruit. I hope we can go ' }, { gap: 5 },
      { text: ' next weekend!\n\nLove,\nSara' }
    ],
    gaps: {
      1: { answer: 'had', alternatives: [], explanation: '“Had a picnic” is the past of “have a picnic”.' },
      2: { answer: 'was', alternatives: [], explanation: 'The past continuous is “the sun was shining”.' },
      3: { answer: 'played', alternatives: [], explanation: '“Played a ball” uses the past simple of “play”.' },
      4: { answer: 'ate', alternatives: [], explanation: '“Ate” is the past of “eat”.' },
      5: { answer: 'again', alternatives: [], explanation: '“Go again next weekend” means go another time.' }
    }
  }
];

const FLYERS_TESTS = { test1: FLYERS_PARTS_V1 };

/* Version-neutral hints for the six real Flyers task types. */
const FLYERS_GRAMMAR_NOTES = {
  part1: [
    { title: 'Read the whole definition', questions: [1, 2, 5, 8, 10], body: 'A definition describes what a thing is or does, not the word itself. Read from the first word to the last before you choose.' },
    { title: 'Check the small grammar words', questions: [3, 4, 6, 7, 9], body: '“A”, “an”, plurals and words such as “wear” or “use” help you find the right word. Copy it exactly from the box.' }
  ],
  part2: [
    { title: 'Answer the question asked', questions: [1, 2, 4, 5], body: 'Look at the line before the gap. A “where” question needs a place, a “when” question needs a time and a “what” question needs a thing.' },
    { title: 'Match the grammar too', questions: [2, 3, 4], body: 'A good answer must sound right in the conversation. “Have you got…?” often takes “Yes, I have”.' }
  ],
  part3: [
    { title: 'Use the words around the gap', questions: [1, 2, 4, 5, 6], body: 'Look at the word before and after the gap. “Some” is followed by a plural, and “there are” needs a plural noun.' },
    { title: 'Choose the right word class', questions: [3, 5], body: 'After “had to” use a verb such as “dig”. After “is very” use an adjective such as “sunny”.' }
  ],
  part4: [
    { title: 'Past, present and after “must”', questions: [1, 2, 4, 7, 9], body: 'Time words such as “last Sunday” or “the next day” tell you which verb form to use. After “must”, use the infinitive.' },
    { title: 'Word class and fixed phrases', questions: [3, 5, 6, 8, 10], body: 'After “was” you need an adjective such as “happy”. Learn phrases such as “in the window” and “every Saturday”.' }
  ],
  part5: [
    { title: 'Find the same idea in the story', questions: [1, 2, 3, 5, 6], body: 'The sentences use different words from the story. Look for the idea, for example “house near the sea”, then write the missing words.' },
    { title: 'Watch out for pronouns', questions: [4, 7], body: 'Work out what “it” or “them” refers to before you answer. Keep your answer short: one, two or three words.' }
  ],
  part6: [
    { title: 'Diaries use the past', questions: [1, 3, 4], body: 'Most of the diary tells you what happened: “had”, “played”, “ate”.' },
    { title: 'Small words complete the picture', questions: [2, 5], body: '“Was shining” describes what was happening, and “again” says the trip may happen another time.' }
  ]
};

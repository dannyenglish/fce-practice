/* A2 Flyers papers — five versions, five auto-markable parts each.
   This file holds level metadata, version 1 and version-neutral language notes. */

const FLYERS_STORAGE_KEY = 'flyers-practice-progress-v1';

const FLYERS_PARTS_V1 = [
  {
    id: 'part1',
    number: 1,
    title: 'Short messages',
    skill: 'Reading',
    description: 'Six short notices and messages with easy multiple-choice questions.',
    instructions: 'Read each text and choose the best answer, A, B or C.',
    recommendedMinutes: 6,
    type: 'reading-mc',
    passage: `1. PET SHOP — The shop is closed on Mondays. It is open Tuesday to Saturday, 9 am – 5 pm.

2. Hi Zoe, I cannot play tennis after school today. I have to look after my little brother. See you tomorrow! Bea

3. SCHOOL GARDEN — Please water the plants on Friday. The garden gate closes at 4 pm.

4. ZOO — You can watch the penguins eat at 11:30 every day. Please do not use a camera flash.

5. To: Sam — Your football boots are in my bag. I will bring them to school on Monday. Dad

6. LIBRARY — New comic books are here! You can take two home and keep them for one week.`,
    questions: [
      { id: 1, text: 'Notice 1 — When is the pet shop closed?', options: ['On Monday.', 'On Saturday.', 'Every day.'], answer: 'A', explanation: 'The notice says the shop is closed on Mondays.' },
      { id: 2, text: 'Message 2 — Why cannot Bea play tennis?', options: ['She is ill.', 'She must look after her brother.', 'She has a tennis lesson.'], answer: 'B', explanation: 'Bea says she has to look after her little brother.' },
      { id: 3, text: 'Notice 3 — What should students do on Friday?', options: ['Close the gate.', 'Water the plants.', 'Plant new flowers.'], answer: 'B', explanation: 'The sign asks students to water the plants on Friday.' },
      { id: 4, text: 'Notice 4 — What time do the penguins eat?', options: ['9:00.', '11:30.', '16:00.'], answer: 'B', explanation: 'Penguin feeding time is 11:30 every day.' },
      { id: 5, text: 'Message 5 — Where are Sam’s boots?', options: ['At school.', 'In Dad’s bag.', 'In the garden.'], answer: 'B', explanation: 'Dad says the boots are in his bag and he will bring them to school.' },
      { id: 6, text: 'Notice 6 — How many comics can you borrow?', options: ['One.', 'Two.', 'Three.'], answer: 'B', explanation: 'The library says you can take two comic books home.' }
    ]
  },
  {
    id: 'part2',
    number: 2,
    title: 'Who is who?',
    skill: 'Reading',
    description: 'Match six sentences with three children who love animals.',
    instructions: 'Read about Mia, Tom and Aisha. For questions 1–6, choose the child, A, B or C, who matches each sentence.',
    recommendedMinutes: 7,
    type: 'matching',
    texts: [
      { label: 'A', title: 'Mia', body: 'I live on a farm with my parents. I ride my horse, Star, every morning before school. My favourite subject is biology. When I am older, I want to be a vet and help sick animals.' },
      { label: 'B', title: 'Tom', body: 'I have a green parrot called Kiwi. He can say ten words! I like drawing birds and I keep all my pictures in a blue folder. On Sundays I visit my grandpa, who has a big garden.' },
      { label: 'C', title: 'Aisha', body: 'Every Saturday I help at an animal home near my house. I walk the dogs and give the rabbits fresh grass. I really want a kitten, but my mum says our flat is too small.' }
    ],
    questions: [
      { id: 1, text: 'Who has a bird at home?', answer: 'B', explanation: 'Tom has a parrot called Kiwi.' },
      { id: 2, text: 'Who rides a horse every day?', answer: 'A', explanation: 'Mia rides her horse Star every morning before school.' },
      { id: 3, text: 'Who helps at an animal home at weekends?', answer: 'C', explanation: 'Aisha helps at an animal home every Saturday.' },
      { id: 4, text: 'Who would like a cat?', answer: 'C', explanation: 'Aisha says she really wants a kitten.' },
      { id: 5, text: 'Who likes drawing animals?', answer: 'B', explanation: 'Tom likes drawing birds.' },
      { id: 6, text: 'Who wants a job with animals?', answer: 'A', explanation: 'Mia wants to be a vet, a doctor for animals.' }
    ]
  },
  {
    id: 'part3',
    number: 3,
    title: 'A story: the lost puppy',
    skill: 'Reading',
    description: 'Read a short story and answer five questions about it.',
    instructions: 'Read the story and choose the best answer, A, B or C, for each question.',
    recommendedMinutes: 8,
    type: 'reading-mc',
    passage: `On Saturday morning, Leo saw a small brown puppy in the park. The puppy was sitting next to a bench and crying. Leo gave it some water and sat down beside it. On the puppy’s collar there was a little tag. It said: “Pip, 7 Apple Street”.

Leo ran home. “We should take him home,” he said to his mum. His mum smiled and said yes. They walked to Apple Street with Pip. A woman opened the door. “Pip!” she shouted. The puppy jumped up and ran straight to her. The woman was crying and laughing at the same time.

She gave Leo a big hug and a packet of biscuits. “You are a kind boy,” she said. Leo felt very happy. On Monday, his teacher asked him to tell the class about it. When he finished, everyone clapped.`,
    questions: [
      { id: 1, text: 'Where did Leo find the puppy?', options: ['In the park.', 'At school.', 'On Apple Street.'], answer: 'A', explanation: 'The first sentence says Leo saw the puppy in the park.' },
      { id: 2, text: 'What was on the puppy’s collar?', options: ['Leo’s address.', 'Pip’s name and address.', 'A phone number.'], answer: 'B', explanation: 'The tag said “Pip, 7 Apple Street”.' },
      { id: 3, text: 'Who said they should take the puppy home?', options: ['The woman.', 'Leo’s teacher.', 'Leo’s mum.'], answer: 'C', explanation: 'Leo’s mum agreed when Leo said they should take Pip home.' },
      { id: 4, text: 'How did the woman feel when she saw Pip?', options: ['Angry.', 'Very happy.', 'Sleepy.'], answer: 'B', explanation: 'She shouted, laughed and cried — she was very happy to see him.' },
      { id: 5, text: 'What happened at school on Monday?', options: ['Leo got a new puppy.', 'The class clapped for Leo.', 'Leo lost his biscuits.'], answer: 'B', explanation: 'After Leo told the story, everyone in the class clapped.' }
    ]
  },
  {
    id: 'part4',
    number: 4,
    title: 'Choose the right word',
    skill: 'Reading',
    description: 'Choose the best word for six gaps in a short text about a class pet.',
    instructions: 'For questions 1–6, read the text and choose the best word, A, B or C, for each gap.',
    recommendedMinutes: 6,
    type: 'gap-mc',
    segments: [
      { text: 'Our class has a hamster called Nori. She lives ' },
      { gap: 1 },
      { text: ' a cage near the window. Every morning, Mia gives ' },
      { gap: 2 },
      { text: ' fresh water. Nori likes ' },
      { gap: 3 },
      { text: ' apples, but she never eats bananas. Last week she ' },
      { gap: 4 },
      { text: ' out of her cage and hid behind a book. We ' },
      { gap: 5 },
      { text: ' very worried, but then we found her. Now we always close the cage ' },
      { gap: 6 },
      { text: '.' }
    ],
    gaps: {
      1: { options: ['in', 'on', 'at'], answer: 'A', explanation: 'An animal lives “in” a cage.' },
      2: { options: ['she', 'her', 'hers'], answer: 'B', explanation: 'After “gives” we use “her”: Mia gives her fresh water.' },
      3: { options: ['eat', 'eating', 'eats'], answer: 'B', explanation: 'After “likes” we can use the ing-form: “likes eating apples”.' },
      4: { options: ['climb', 'climbs', 'climbed'], answer: 'C', explanation: '“Last week” tells us this is past, so we need “climbed”.' },
      5: { options: ['are', 'were', 'will be'], answer: 'B', explanation: 'The story is in the past: “we were very worried”.' },
      6: { options: ['careful', 'carefully', 'care'], answer: 'B', explanation: 'The word describes how we close the cage, so we need “carefully”.' }
    }
  },
  {
    id: 'part5',
    number: 5,
    title: 'Complete the email',
    skill: 'Reading',
    description: 'Write one word in each of six gaps in an email about a farm visit.',
    instructions: 'For questions 1–6, read the email and write one word in each gap.',
    recommendedMinutes: 6,
    type: 'gap-open',
    segments: [
      { text: 'Hi Ella,\n\nLast Saturday I ' },
      { gap: 1 },
      { text: ' to a farm with my class. We ' },
      { gap: 2 },
      { text: ' the cows and collected eggs. I had never ' },
      { gap: 3 },
      { text: ' so many animals before! The farmer gave ' },
      { gap: 4 },
      { text: ' fresh milk for lunch. In the afternoon we played football ' },
      { gap: 5 },
      { text: ' the field. It was the ' },
      { gap: 6 },
      { text: ' day ever!\n\nLove,\nBen' }
    ],
    gaps: {
      1: { answer: 'went', alternatives: [], explanation: '“Went” is the past of “go”: “I went to a farm”.' },
      2: { answer: 'saw', alternatives: [], explanation: '“Saw” is the past of “see”: “we saw the cows”.' },
      3: { answer: 'seen', alternatives: [], explanation: 'After “had never” we use the past participle: “had never seen”.' },
      4: { answer: 'us', alternatives: [], explanation: 'After “gave” we use “us”: the farmer gave us milk.' },
      5: { answer: 'in', alternatives: ['on'], explanation: 'We play “in the field”.' },
      6: { answer: 'best', alternatives: [], explanation: '“The best day ever” compares this day with all other days.' }
    }
  }
];

const FLYERS_TESTS = { test1: FLYERS_PARTS_V1 };

/* Version-neutral A2 Flyers language notes. Each note lists the questions it helps with. */
const FLYERS_GRAMMAR_NOTES = {
  part1: [
    { title: 'Read the little word changes', questions: [1, 3, 4, 6], body: 'Short notices often change one small detail, such as a day, a time or a number. Underline those words before you choose.' },
    { title: 'Ask who, why and where', questions: [2, 5, 6], body: 'For a message, ask: Who wrote it? What do they want? Where is the thing now? The answer is in the message, not in the options.' }
  ],
  part2: [
    { title: 'Match the idea, not the word', questions: [1, 2, 3, 4], body: 'The sentence may use different words from the text. “Has a bird at home” matches “I have a green parrot”.' },
    { title: 'Check every sentence again', questions: [5, 6], body: 'Two children may like the same topic. Read the whole sentence to find the one detail that matches.' }
  ],
  part3: [
    { title: 'Follow the story order', questions: [1, 2, 3], body: 'The answers usually follow the story. Look for the sentence with the same information before you choose.' },
    { title: 'Feelings tell you a lot', questions: [4, 5], body: 'Words such as “laughing”, “crying” and “clapped” show how a person feels or what happened at the end.' }
  ],
  part4: [
    { title: 'Look before and after the gap', questions: [1, 2, 3], body: 'The words around the gap help you: “lives in a cage”, “gives her water”, “likes eating apples”.' },
    { title: 'Past time and describing words', questions: [4, 5, 6], body: '“Last week” needs a past verb, and a word that describes how we do something often ends in -ly.' }
  ],
  part5: [
    { title: 'One word, whole phrase', questions: [1, 2, 3], body: 'Learn the phrase, not just the word: “went to”, “saw the cows”, “had never seen”.' },
    { title: 'Small words matter', questions: [4, 5, 6], body: 'Words such as “us”, “in” and “best” are short but important. Read the whole sentence after you write them.' }
  ]
};

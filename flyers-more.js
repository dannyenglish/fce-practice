/* A2 Flyers papers — versions 4 and 5. */

FLYERS_TESTS.test4 = [
  {
    id: 'part1',
    number: 1,
    title: 'Short messages',
    skill: 'Reading',
    description: 'Six short notices and messages with easy multiple-choice questions.',
    instructions: 'Read each text and choose the best answer, A, B or C.',
    recommendedMinutes: 6,
    type: 'reading-mc',
    passage: `1. COOKING CLUB — We meet on Tuesdays at 4 pm in the school kitchen. Ask Ms Bell to join.

2. To: Oliver — The cake is in the fridge. Please do not eat it before the party! Mum

3. SCHOOL CANTEEN — Today: soup and bread. Vegetarian pizza on Fridays.

4. Hi Ava, I cannot come to your picnic. I am helping my dad in his shop on Saturday. Good luck! Nina

5. MARKET — Fresh apples are half price after 4 pm. Closed on Sundays.

6. RECIPE CLUB — Bring two eggs and a cup of flour on Wednesday. We will make pancakes.`,
    questions: [
      { id: 1, text: 'Notice 1 — When does the cooking club meet?', options: ['On Monday.', 'On Tuesday.', 'On Friday.'], answer: 'B', explanation: 'The club meets on Tuesdays at 4 pm.' },
      { id: 2, text: 'Message 2 — Where is the cake?', options: ['In the fridge.', 'On the table.', 'At school.'], answer: 'A', explanation: 'Mum says the cake is in the fridge.' },
      { id: 3, text: 'Notice 3 — When can you get pizza?', options: ['Today.', 'On Fridays.', 'Never.'], answer: 'B', explanation: 'The canteen serves vegetarian pizza on Fridays.' },
      { id: 4, text: 'Message 4 — Why cannot Nina come?', options: ['She is ill.', 'She is helping her dad.', 'She has a piano lesson.'], answer: 'B', explanation: 'Nina is helping her dad in his shop on Saturday.' },
      { id: 5, text: 'Notice 5 — When are apples cheaper?', options: ['Before 4 pm.', 'After 4 pm.', 'On Sunday.'], answer: 'B', explanation: 'Apples are half price after 4 pm.' },
      { id: 6, text: 'Notice 6 — What will they make?', options: ['Pancakes.', 'Soup.', 'Salad.'], answer: 'A', explanation: 'The recipe club will make pancakes.' }
    ]
  },
  {
    id: 'part2',
    number: 2,
    title: 'Who is who?',
    skill: 'Reading',
    description: 'Match six sentences with three children who enjoy cooking and food.',
    instructions: 'Read about Ben, Yasmin and Kai. For questions 1–6, choose the child, A, B or C, who matches each sentence.',
    recommendedMinutes: 7,
    type: 'matching',
    texts: [
      { label: 'A', title: 'Ben', body: 'Every Sunday I make pancakes for my family. I help my mum in the kitchen and I love trying new recipes. One day I want to be a chef in a restaurant.' },
      { label: 'B', title: 'Yasmin', body: 'I bake cakes with my grandmother. Chocolate cake is my favourite, and I am entering a baking competition at school. I write all my recipes in a pink notebook.' },
      { label: 'C', title: 'Kai', body: 'I grow vegetables in the school garden. In summer we pick tomatoes and carrots and I make salads for my family. Carrots are my favourite food.' }
    ],
    questions: [
      { id: 1, text: 'Who wants to be a chef?', answer: 'A', explanation: 'Ben wants to be a chef in a restaurant.' },
      { id: 2, text: 'Who grows vegetables?', answer: 'C', explanation: 'Kai grows vegetables in the school garden.' },
      { id: 3, text: 'Who is in a competition?', answer: 'B', explanation: 'Yasmin is entering a baking competition.' },
      { id: 4, text: 'Who makes pancakes?', answer: 'A', explanation: 'Ben makes pancakes for his family every Sunday.' },
      { id: 5, text: 'Who loves chocolate?', answer: 'B', explanation: 'Yasmin says chocolate cake is her favourite.' },
      { id: 6, text: 'Who makes salads?', answer: 'C', explanation: 'Kai makes salads with vegetables from the garden.' }
    ]
  },
  {
    id: 'part3',
    number: 3,
    title: 'A story: the cake competition',
    skill: 'Reading',
    description: 'Read a short story and answer five questions about it.',
    instructions: 'Read the story and choose the best answer, A, B or C, for each question.',
    recommendedMinutes: 8,
    type: 'reading-mc',
    passage: `Last month, our school had a cake competition. My friend Amir and I decided to make a lemon cake. We read the recipe twice, but we forgot the sugar!

When we took the cake out of the oven, it looked beautiful, but it tasted terrible. Amir’s face turned red. “Nobody will eat this,” he said.

Then our teacher, Mrs Patel, had an idea. She put the cake on a plate and added fresh strawberries and a little honey. “Now it is a strawberry cake!” she said. We laughed. We did not win a prize, but everyone asked for a piece.`,
    questions: [
      { id: 1, text: 'What did they decide to make?', options: ['A lemon cake.', 'A chocolate cake.', 'A pie.'], answer: 'A', explanation: 'They decided to make a lemon cake.' },
      { id: 2, text: 'What did they forget?', options: ['The eggs.', 'The sugar.', 'The flour.'], answer: 'B', explanation: 'The story says they forgot the sugar.' },
      { id: 3, text: 'How did the cake taste at first?', options: ['Terrible.', 'Perfect.', 'Salty but good.'], answer: 'A', explanation: 'It looked beautiful but tasted terrible.' },
      { id: 4, text: 'What did Mrs Patel add?', options: ['More sugar.', 'Strawberries and honey.', 'Lemon juice.'], answer: 'B', explanation: 'She added fresh strawberries and a little honey.' },
      { id: 5, text: 'What happened at the end?', options: ['They won first prize.', 'Everyone asked for a piece.', 'They threw the cake away.'], answer: 'B', explanation: 'They did not win, but everyone asked for a piece of the cake.' }
    ]
  },
  {
    id: 'part4',
    number: 4,
    title: 'Choose the right word',
    skill: 'Reading',
    description: 'Choose the best word for six gaps in a pizza recipe.',
    instructions: 'For questions 1–6, read the text and choose the best word, A, B or C, for each gap.',
    recommendedMinutes: 6,
    type: 'gap-mc',
    segments: [
      { text: 'First, we ' },
      { gap: 1 },
      { text: ' the flour and water in a big bowl. Then my brother ' },
      { gap: 2 },
      { text: ' the dough for ten minutes. We ' },
      { gap: 3 },
      { text: ' tomato sauce on the pizza and added cheese. My mum put vegetables ' },
      { gap: 4 },
      { text: ' top. The oven was very ' },
      { gap: 5 },
      { text: ', so we waited carefully. After twenty minutes, the pizza was ready and it smelled ' },
      { gap: 6 },
      { text: '.' }
    ],
    gaps: {
      1: { options: ['mix', 'mixed', 'mixing'], answer: 'B', explanation: 'This part of the recipe is in the past: “we mixed”.' },
      2: { options: ['rolled', 'rolls', 'rolling'], answer: 'A', explanation: '“Rolled” is the past of “roll”.' },
      3: { options: ['put', 'puts', 'putting'], answer: 'A', explanation: 'The past of “put” is “put”.' },
      4: { options: ['on', 'in', 'under'], answer: 'A', explanation: 'We put vegetables “on top”.' },
      5: { options: ['hot', 'tall', 'quick'], answer: 'A', explanation: 'An oven is “hot”; after “was” we need an adjective.' },
      6: { options: ['wonderful', 'wonderfully', 'wonder'], answer: 'A', explanation: 'After “smelled” we use the adjective “wonderful”.' }
    }
  },
  {
    id: 'part5',
    number: 5,
    title: 'Complete the note',
    skill: 'Reading',
    description: 'Write one word in each of six gaps in a note to a friend.',
    instructions: 'For questions 1–6, read the note and write one word in each gap.',
    recommendedMinutes: 6,
    type: 'gap-open',
    segments: [
      { text: 'Dear Sam,\n\nWould you like to ' },
      { gap: 1 },
      { text: ' to the cooking club with me on Tuesday? We are going to ' },
      { gap: 2 },
      { text: ' pasta and a fruit salad. My mum says I can ' },
      { gap: 3 },
      { text: ' our kitchen if we clean it after. You do not ' },
      { gap: 4 },
      { text: ' to bring anything — I have got plenty of tomatoes. The club starts ' },
      { gap: 5 },
      { text: ' 4 o’clock and finishes at 5:30. Please tell me ' },
      { gap: 6 },
      { text: ' you can come!\n\nAva' }
    ],
    gaps: {
      1: { answer: 'come', alternatives: [], explanation: '“Would you like to come?” is a friendly invitation.' },
      2: { answer: 'make', alternatives: ['cook'], explanation: 'After “going to” we use the infinitive: “make pasta”.' },
      3: { answer: 'use', alternatives: ['borrow'], explanation: '“Can I use our kitchen?” asks for permission.' },
      4: { answer: 'need', alternatives: ['have'], explanation: '“You do not need to bring anything” means it is not necessary.' },
      5: { answer: 'at', alternatives: [], explanation: 'We use “at” with a clock time.' },
      6: { answer: 'if', alternatives: ['whether'], explanation: '“Tell me if you can come” asks for a yes or no answer.' }
    }
  }
];

FLYERS_TESTS.test5 = [
  {
    id: 'part1',
    number: 1,
    title: 'Short messages',
    skill: 'Reading',
    description: 'Six short notices and messages with easy multiple-choice questions.',
    instructions: 'Read each text and choose the best answer, A, B or C.',
    recommendedMinutes: 6,
    type: 'reading-mc',
    passage: `1. NATURE CLUB — Meeting on Thursday at 3 pm. Wear old clothes and bring gloves.

2. SCHOOL — The bin for paper is now next to the library door. Please do not put food in it.

3. Hi Ben, the tree planting is on Friday, not Thursday. We will meet at the school gate at 9. Dad

4. PARK — Please keep to the paths. Do not pick the flowers.

5. GREEN SHOP — Bring your own bag and get 50p off your shopping.

6. To: Maya — I took your plant home by mistake. It is on my windowsill. Sorry! Sarah`,
    questions: [
      { id: 1, text: 'Notice 1 — What should you bring?', options: ['Gloves.', 'A camera.', 'A notebook.'], answer: 'A', explanation: 'The nature club asks you to bring gloves.' },
      { id: 2, text: 'Notice 2 — Where is the paper bin?', options: ['Next to the library.', 'In the garden.', 'In the kitchen.'], answer: 'A', explanation: 'The paper bin is next to the library door.' },
      { id: 3, text: 'Message 3 — What has changed?', options: ['The place.', 'The day.', 'The time.'], answer: 'B', explanation: 'Tree planting is now on Friday instead of Thursday.' },
      { id: 4, text: 'Notice 4 — What must you not do?', options: ['Walk on the paths.', 'Pick the flowers.', 'Feed the birds.'], answer: 'B', explanation: 'The sign says, “Do not pick the flowers”.' },
      { id: 5, text: 'Notice 5 — What is the offer?', options: ['A free bag.', '50p off if you bring a bag.', 'Free fruit.'], answer: 'B', explanation: 'Bringing your own bag saves you 50p.' },
      { id: 6, text: 'Message 6 — Where is Maya’s plant?', options: ['On Sarah’s windowsill.', 'At school.', 'In the park.'], answer: 'A', explanation: 'Sarah says the plant is on her windowsill.' }
    ]
  },
  {
    id: 'part2',
    number: 2,
    title: 'Who is who?',
    skill: 'Reading',
    description: 'Match six sentences with three children who help the environment.',
    instructions: 'Read about Emma, Theo and Zara. For questions 1–6, choose the child, A, B or C, who matches each sentence.',
    recommendedMinutes: 7,
    type: 'matching',
    texts: [
      { label: 'A', title: 'Emma', body: 'I help in the school garden every Wednesday. We grow tomatoes and beans, and I love watching them get bigger. I want to be a scientist when I leave school.' },
      { label: 'B', title: 'Theo', body: 'At weekends I collect rubbish on the beach with my sister. I ride my bike to school and we recycle all our paper at home. My favourite day is Saturday.' },
      { label: 'C', title: 'Zara', body: 'I walk to school with my dog. In winter I put food out for the birds and I built a birdhouse for our garden. I know the names of all the birds near my house.' }
    ],
    questions: [
      { id: 1, text: 'Who grows vegetables?', answer: 'A', explanation: 'Emma grows tomatoes and beans in the school garden.' },
      { id: 2, text: 'Who rides a bike to school?', answer: 'B', explanation: 'Theo rides his bike to school.' },
      { id: 3, text: 'Who feeds birds?', answer: 'C', explanation: 'Zara puts food out for the birds in winter.' },
      { id: 4, text: 'Who wants to be a scientist?', answer: 'A', explanation: 'Emma wants to be a scientist when she leaves school.' },
      { id: 5, text: 'Who collects rubbish?', answer: 'B', explanation: 'Theo collects rubbish on the beach at weekends.' },
      { id: 6, text: 'Who has a birdhouse?', answer: 'C', explanation: 'Zara built a birdhouse for her garden.' }
    ]
  },
  {
    id: 'part3',
    number: 3,
    title: 'A story: the little seed',
    skill: 'Reading',
    description: 'Read a short story and answer five questions about it.',
    instructions: 'Read the story and choose the best answer, A, B or C, for each question.',
    recommendedMinutes: 8,
    type: 'reading-mc',
    passage: `Emma found a small seed in an old packet in the school garden. “I wonder what this will be,” she said. Her friend Theo laughed. “It is only a seed!”

Emma put the seed in a pot with soil and watered it every day. After two weeks, a green leaf appeared. Emma was so excited that she told her whole class.

In June, the plant had bright yellow flowers. The caretaker, Mr Silva, smiled. “It is a sunflower,” he said. “You grew it from one little seed.” Emma took a photo of it for the school newspaper.`,
    questions: [
      { id: 1, text: 'Where did Emma find the seed?', options: ['In the school garden.', 'In the park.', 'At home.'], answer: 'A', explanation: 'She found it in an old packet in the school garden.' },
      { id: 2, text: 'What did Theo think about the seed?', options: ['It was special.', 'It was only a seed.', 'It was a flower.'], answer: 'B', explanation: 'Theo laughed and said it was only a seed.' },
      { id: 3, text: 'What appeared after two weeks?', options: ['A yellow flower.', 'A green leaf.', 'A big root.'], answer: 'B', explanation: 'After two weeks, a green leaf appeared.' },
      { id: 4, text: 'Who said it was a sunflower?', options: ['Theo.', 'Emma’s mum.', 'Mr Silva.'], answer: 'C', explanation: 'The caretaker, Mr Silva, told Emma it was a sunflower.' },
      { id: 5, text: 'What did Emma do for the school newspaper?', options: ['Took a photo.', 'Wrote a story.', 'Sold seeds.'], answer: 'A', explanation: 'She took a photo of the sunflower for the school newspaper.' }
    ]
  },
  {
    id: 'part4',
    number: 4,
    title: 'Choose the right word',
    skill: 'Reading',
    description: 'Choose the best word for six gaps in a text about recycling.',
    instructions: 'For questions 1–6, read the text and choose the best word, A, B or C, for each gap.',
    recommendedMinutes: 6,
    type: 'gap-mc',
    segments: [
      { text: 'Our school ' },
      { gap: 1 },
      { text: ' a recycling club last year. Every Monday, students ' },
      { gap: 2 },
      { text: ' paper into the blue boxes. We also ' },
      { gap: 3 },
      { text: ' bottles to a recycle centre. Our teacher says that recycling ' },
      { gap: 4 },
      { text: ' the planet. Last month we ' },
      { gap: 5 },
      { text: ' 200 bottles! Next term we ' },
      { gap: 6 },
      { text: ' collect old batteries too.' }
    ],
    gaps: {
      1: { options: ['start', 'started', 'starting'], answer: 'B', explanation: '“Last year” is past time, so we need “started”.' },
      2: { options: ['put', 'puts', 'putting'], answer: 'A', explanation: '“Every Monday” needs the present simple: “students put”.' },
      3: { options: ['take', 'takes', 'taking'], answer: 'A', explanation: 'With “we” we use “take”, not “takes”.' },
      4: { options: ['help', 'helps', 'helping'], answer: 'B', explanation: '“Recycling” is one thing, so we say “it helps”.' },
      5: { options: ['collect', 'collected', 'collecting'], answer: 'B', explanation: '“Last month” needs the past form “collected”.' },
      6: { options: ['will', 'did', 'are'], answer: 'A', explanation: '“Next term” is future: “we will collect”.' }
    }
  },
  {
    id: 'part5',
    number: 5,
    title: 'Complete the email',
    skill: 'Reading',
    description: 'Write one word in each of six gaps in an email from nature camp.',
    instructions: 'For questions 1–6, read the email and write one word in each gap.',
    recommendedMinutes: 6,
    type: 'gap-open',
    segments: [
      { text: 'Hi Grandpa,\n\nI am at a nature camp in the forest. Every morning we ' },
      { gap: 1 },
      { text: ' birds before breakfast. Yesterday we ' },
      { gap: 2 },
      { text: ' a map and walked to a small lake. I saw a frog and three ' },
      { gap: 3 },
      { text: '. The food here is simple, but the air is ' },
      { gap: 4 },
      { text: ' than in the city. We sleep in ' },
      { gap: 5 },
      { text: ' small wooden house with six other children. I will tell you ' },
      { gap: 6 },
      { text: ' about it when I get home!\n\nLove,\nMaya' }
    ],
    gaps: {
      1: { answer: 'see', alternatives: ['watch'], explanation: '“Every morning” needs the present simple: “we see birds”.' },
      2: { answer: 'used', alternatives: ['followed'], explanation: '“Yesterday” is past: “we used a map”.' },
      3: { answer: 'ducks', alternatives: ['birds'], explanation: 'After “three” we need a plural noun.' },
      4: { answer: 'cleaner', alternatives: ['fresher'], explanation: '“Than” tells us to use the comparing form “cleaner”.' },
      5: { answer: 'a', alternatives: [], explanation: '“In a small wooden house” introduces one house.' },
      6: { answer: 'all', alternatives: ['more'], explanation: '“Tell you all about it” means tell you everything.' }
    }
  }
];

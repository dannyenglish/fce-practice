/* A2 Flyers papers — versions 4 and 5, using the real Reading and Writing task types. */

FLYERS_TESTS.test4 = [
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
    wordBank: ['baker', 'biscuit', 'bowl', 'chef', 'chocolate', 'fridge', 'kitchen', 'lemon', 'menu', 'oven', 'pan', 'pepper', 'recipe', 'salad', 'soup'],
    segments: [
      { text: '1. You use this to cook food with dry heat: ' }, { gap: 1 },
      { text: '\n\n2. This person cooks in a restaurant: ' }, { gap: 2 },
      { text: '\n\n3. You read this to learn how to make a dish: ' }, { gap: 3 },
      { text: '\n\n4. This is a cold place where you keep food: ' }, { gap: 4 },
      { text: '\n\n5. You mix food in this: ' }, { gap: 5 },
      { text: '\n\n6. This is a small sweet cake: ' }, { gap: 6 },
      { text: '\n\n7. This list tells you what food a restaurant has: ' }, { gap: 7 },
      { text: '\n\n8. This yellow fruit tastes sour: ' }, { gap: 8 },
      { text: '\n\n9. This hot liquid food is eaten with a spoon: ' }, { gap: 9 },
      { text: '\n\n10. This is a mixture of raw vegetables: ' }, { gap: 10 }
    ],
    gaps: {
      1: { answer: 'oven', alternatives: [], explanation: 'You cook food in an oven.' },
      2: { answer: 'chef', alternatives: [], explanation: 'A chef cooks in a restaurant.' },
      3: { answer: 'recipe', alternatives: [], explanation: 'A recipe tells you how to make a dish.' },
      4: { answer: 'fridge', alternatives: [], explanation: 'A fridge keeps food cold.' },
      5: { answer: 'bowl', alternatives: [], explanation: 'You mix food in a bowl.' },
      6: { answer: 'biscuit', alternatives: [], explanation: 'A biscuit is a small sweet cake.' },
      7: { answer: 'menu', alternatives: [], explanation: 'A menu lists the food in a restaurant.' },
      8: { answer: 'lemon', alternatives: [], explanation: 'A lemon is yellow and tastes sour.' },
      9: { answer: 'soup', alternatives: [], explanation: 'Soup is a hot liquid food eaten with a spoon.' },
      10: { answer: 'salad', alternatives: [], explanation: 'A salad is made from raw vegetables.' }
    }
  },
  {
    id: 'part2',
    number: 2,
    title: 'Complete the conversation',
    skill: 'Reading',
    description: 'Choose the correct missing lines to complete a conversation about a cooking club.',
    instructions: 'Complete the conversation. For each gap, choose the correct line, A–H. There are three lines you do not need.',
    recommendedMinutes: 5,
    type: 'gapped-text',
    sentences: [
      { label: 'A', text: 'At four o’clock.' },
      { label: 'B', text: 'Yes, I have got two eggs.' },
      { label: 'C', text: 'To the school kitchen.' },
      { label: 'D', text: 'No, we are making pizza.' },
      { label: 'E', text: 'I would like to make pasta.' },
      { label: 'F', text: 'Bring an apron, please.' },
      { label: 'G', text: 'Ms Bell is our teacher.' },
      { label: 'H', text: 'On Tuesday.' }
    ],
    segments: [
      { text: 'Mia: When does the club meet?\n\nSam: ' }, { gap: 1 },
      { text: '\n\nMia: Where is it?\n\nSam: ' }, { gap: 2 },
      { text: '\n\nMia: Are you making a cake today?\n\nSam: ' }, { gap: 3 },
      { text: '\n\nMia: Have you got the eggs?\n\nSam: ' }, { gap: 4 },
      { text: '\n\nMia: What time should I come?\n\nSam: ' }, { gap: 5 }
    ],
    gaps: {
      1: { answer: 'H', explanation: '“When does it meet?” asks for a day: “On Tuesday”.' },
      2: { answer: 'C', explanation: '“Where is it?” is answered with a place: “To the school kitchen”.' },
      3: { answer: 'D', explanation: 'The question is about a cake, so Sam corrects it: “we are making pizza”.' },
      4: { answer: 'B', explanation: '“Have you got…?” takes “Yes, I have got two eggs”.' },
      5: { answer: 'A', explanation: '“What time” needs a time: “At four o’clock”.' }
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
    wordBank: ['cheese', 'dough', 'hot', 'mix', 'oil', 'tomatoes', 'water'],
    segmentsTitle: 'Text',
    segments: [
      { text: 'First, ' }, { gap: 1 },
      { text: ' the flour and ' }, { gap: 2 },
      { text: '. Then leave the ' }, { gap: 3 },
      { text: ' for twenty minutes. Put ' }, { gap: 4 },
      { text: ' on top and add ' }, { gap: 5 },
      { text: '. Cook it in a very ' }, { gap: 6 },
      { text: ' oven for fifteen minutes.' }
    ],
    gaps: {
      1: { answer: 'mix', alternatives: [], explanation: 'The recipe begins with an instruction: “mix the flour”.' },
      2: { answer: 'water', alternatives: [], explanation: 'You mix flour and water to make dough.' },
      3: { answer: 'dough', alternatives: [], explanation: 'The dough rests for twenty minutes.' },
      4: { answer: 'tomatoes', alternatives: [], explanation: 'Tomatoes go on top of a pizza.' },
      5: { answer: 'cheese', alternatives: [], explanation: 'You add cheese to a pizza.' },
      6: { answer: 'hot', alternatives: [], explanation: 'A very hot oven cooks the pizza.' }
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
      { text: 'Last month our school ' }, { gap: 1 },
      { text: ' a cake competition. My friend and I ' }, { gap: 2 },
      { text: ' to make a chocolate cake. We ' }, { gap: 3 },
      { text: ' the recipe carefully, but we ' }, { gap: 4 },
      { text: ' the sugar. The cake ' }, { gap: 5 },
      { text: ' terrible. We ' }, { gap: 6 },
      { text: ' sad, but our teacher had an idea. She ' }, { gap: 7 },
      { text: ' some strawberries on top. Then the cake ' }, { gap: 8 },
      { text: ' delicious. We ' }, { gap: 9 },
      { text: ' win a prize, but everyone ' }, { gap: 10 },
      { text: ' a piece.' }
    ],
    gaps: {
      1: { options: ['have', 'had', 'has'], answer: 'B', explanation: '“Last month” is past time: “our school had”.' },
      2: { options: ['decide', 'decided', 'decides'], answer: 'B', explanation: '“Decided” is the past of “decide”.' },
      3: { options: ['read', 'reads', 'reading'], answer: 'A', explanation: 'The past of “read” is spelled “read”.' },
      4: { options: ['forget', 'forgot', 'forgets'], answer: 'B', explanation: '“Forgot” is the past of “forget”.' },
      5: { options: ['taste', 'tasted', 'tastes'], answer: 'B', explanation: '“Tasted” describes how the cake was in the past.' },
      6: { options: ['are', 'were', 'will be'], answer: 'B', explanation: '“We were sad” uses the past of “be”.' },
      7: { options: ['put', 'puts', 'putting'], answer: 'A', explanation: 'The past of “put” is “put”.' },
      8: { options: ['taste', 'tasted', 'tastes'], answer: 'B', explanation: 'The second taste is also in the past: “tasted delicious”.' },
      9: { options: ['didn’t', 'don’t', 'doesn’t'], answer: 'A', explanation: 'The past negative is “didn’t win”.' },
      10: { options: ['ask', 'asked', 'asks'], answer: 'B', explanation: '“Asked” is the past of “ask”.' }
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
    passage: `At the market

On Saturday morning, my mother and I went to the market. We needed fruit for a party. The market was busy and colourful. My mother bought some apples and bananas. I chose a big cake with strawberries on top.

A man was selling fresh fish near the gate. We also bought a bag of bread. On the way home, we stopped at the park and sat on a bench.`,
    segments: [
      { text: '1. They went to the market on ' }, { gap: 1 }, { text: ' morning.' },
      { text: '\n\n2. They needed ' }, { gap: 2 }, { text: ' for a party.' },
      { text: '\n\n3. The market was busy and ' }, { gap: 3 }, { text: '.' },
      { text: '\n\n4. Mother bought apples and ' }, { gap: 4 }, { text: '.' },
      { text: '\n\n5. The writer chose a cake with ' }, { gap: 5 }, { text: '.' },
      { text: '\n\n6. A man was selling ' }, { gap: 6 }, { text: ' near the gate.' },
      { text: '\n\n7. They sat on a ' }, { gap: 7 }, { text: ' in the park.' }
    ],
    gaps: {
      1: { answer: 'Saturday', alternatives: [], explanation: 'They went on Saturday morning.' },
      2: { answer: 'fruit', alternatives: [], explanation: 'They needed fruit for the party.' },
      3: { answer: 'colourful', alternatives: [], explanation: 'The market was busy and colourful.' },
      4: { answer: 'bananas', alternatives: [], explanation: 'Mother bought apples and bananas.' },
      5: { answer: 'strawberries', alternatives: [], explanation: 'The cake had strawberries on top.' },
      6: { answer: 'fish', alternatives: [], explanation: 'A man was selling fresh fish near the gate.' },
      7: { answer: 'bench', alternatives: [], explanation: 'They sat on a bench in the park.' }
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
      { text: 'Dear Diary,\n\nToday I ' }, { gap: 1 },
      { text: ' pancakes for breakfast. It was my first time, so I ' }, { gap: 2 },
      { text: ' very careful. I ' }, { gap: 3 },
      { text: ' two eggs and some milk into the bowl. My dad ' }, { gap: 4 },
      { text: ' the pan. The pancakes were small but ' }, { gap: 5 },
      { text: '. I want to make them again!\n\nLove,\nBen' }
    ],
    gaps: {
      1: { answer: 'made', alternatives: [], explanation: '“Made pancakes” is the past of “make pancakes”.' },
      2: { answer: 'was', alternatives: [], explanation: '“I was very careful” describes how he felt.' },
      3: { answer: 'put', alternatives: [], explanation: 'The past of “put” is “put”.' },
      4: { answer: 'heated', alternatives: ['cooked'], explanation: 'Dad heated the pan before cooking.' },
      5: { answer: 'delicious', alternatives: ['nice', 'good'], explanation: 'An adjective such as “delicious” describes the pancakes.' }
    }
  }
];

FLYERS_TESTS.test5 = [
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
    wordBank: ['bee', 'birdhouse', 'bridge', 'forest', 'garden', 'glove', 'insect', 'lake', 'leaf', 'path', 'plant', 'river', 'scientist', 'soil', 'tree'],
    segments: [
      { text: '1. You walk on this in a park or forest: ' }, { gap: 1 },
      { text: '\n\n2. This is a small house where birds can live: ' }, { gap: 2 },
      { text: '\n\n3. Water flows along this to the sea: ' }, { gap: 3 },
      { text: '\n\n4. This is a place with a lot of trees: ' }, { gap: 4 },
      { text: '\n\n5. You put seeds in this so they can grow: ' }, { gap: 5 },
      { text: '\n\n6. This person studies nature and science: ' }, { gap: 6 },
      { text: '\n\n7. This small flying insect makes honey: ' }, { gap: 7 },
      { text: '\n\n8. You wear this on your hand to keep it warm: ' }, { gap: 8 },
      { text: '\n\n9. This is green and grows on trees: ' }, { gap: 9 },
      { text: '\n\n10. This is a big area of water with land all around it: ' }, { gap: 10 }
    ],
    gaps: {
      1: { answer: 'path', alternatives: [], explanation: 'A path is a narrow road for walking.' },
      2: { answer: 'birdhouse', alternatives: [], explanation: 'A birdhouse is a small house for birds.' },
      3: { answer: 'river', alternatives: [], explanation: 'Water flows along a river to the sea.' },
      4: { answer: 'forest', alternatives: [], explanation: 'A forest has a lot of trees.' },
      5: { answer: 'soil', alternatives: [], explanation: 'Seeds grow in soil.' },
      6: { answer: 'scientist', alternatives: [], explanation: 'A scientist studies nature and science.' },
      7: { answer: 'bee', alternatives: [], explanation: 'Bees make honey.' },
      8: { answer: 'glove', alternatives: [], explanation: 'A glove keeps your hand warm.' },
      9: { answer: 'leaf', alternatives: [], explanation: 'A leaf is green and grows on a tree.' },
      10: { answer: 'lake', alternatives: [], explanation: 'A lake is water with land all around it.' }
    }
  },
  {
    id: 'part2',
    number: 2,
    title: 'Complete the conversation',
    skill: 'Reading',
    description: 'Choose the correct missing lines to complete a conversation about a nature club.',
    instructions: 'Complete the conversation. For each gap, choose the correct line, A–H. There are three lines you do not need.',
    recommendedMinutes: 5,
    type: 'gapped-text',
    sentences: [
      { label: 'A', text: 'At three o’clock.' },
      { label: 'B', text: 'Yes, I have got my gloves.' },
      { label: 'C', text: 'To the school garden.' },
      { label: 'D', text: 'No, we are planting trees.' },
      { label: 'E', text: 'I would like to help with the birds.' },
      { label: 'F', text: 'Wear old clothes, please.' },
      { label: 'G', text: 'Mr Silva is our teacher.' },
      { label: 'H', text: 'On Thursday.' }
    ],
    segments: [
      { text: 'Emma: When does the club meet?\n\nNoah: ' }, { gap: 1 },
      { text: '\n\nEmma: Where do you go?\n\nNoah: ' }, { gap: 2 },
      { text: '\n\nEmma: What are you doing this week?\n\nNoah: ' }, { gap: 3 },
      { text: '\n\nEmma: Do you need any special clothes?\n\nNoah: ' }, { gap: 4 },
      { text: '\n\nEmma: Have you got your gloves?\n\nNoah: ' }, { gap: 5 }
    ],
    gaps: {
      1: { answer: 'H', explanation: '“When does it meet?” asks for a day: “On Thursday”.' },
      2: { answer: 'C', explanation: '“Where do you go?” is answered with a place: “To the school garden”.' },
      3: { answer: 'D', explanation: 'The question asks about the week’s activity: “we are planting trees”.' },
      4: { answer: 'F', explanation: 'The question asks about clothes, so the answer is “Wear old clothes”.' },
      5: { answer: 'B', explanation: '“Have you got…?” takes “Yes, I have got my gloves”.' }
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
    wordBank: ['batteries', 'blue', 'bottles', 'help', 'paper', 'recycle', 'will'],
    segmentsTitle: 'Text',
    segments: [
      { text: 'Our school has a ' }, { gap: 1 },
      { text: ' club. Every Monday, students put ' }, { gap: 2 },
      { text: ' in the green boxes and ' }, { gap: 3 },
      { text: ' in the blue boxes. Our teacher says recycling can ' }, { gap: 4 },
      { text: ' the planet. Next month we ' }, { gap: 5 },
      { text: ' collect old ' }, { gap: 6 },
      { text: ' too.' }
    ],
    gaps: {
      1: { answer: 'recycle', alternatives: [], explanation: 'A “recycle club” collects things to use again.' },
      2: { answer: 'paper', alternatives: [], explanation: 'Paper goes in the green boxes.' },
      3: { answer: 'bottles', alternatives: [], explanation: 'Bottles go in the blue boxes.' },
      4: { answer: 'help', alternatives: [], explanation: 'After “can” we use the infinitive: “can help”.' },
      5: { answer: 'will', alternatives: [], explanation: '“Next month” needs the future form “will collect”.' },
      6: { answer: 'batteries', alternatives: [], explanation: 'Old batteries are collected for recycling.' }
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
      { text: 'Last Friday our class ' }, { gap: 1 },
      { text: ' trees in the school garden. First, we ' }, { gap: 2 },
      { text: ' small holes in the soil. Then we ' }, { gap: 3 },
      { text: ' the young trees in them. Our teacher ' }, { gap: 4 },
      { text: ' us how to water them. It was hard work, ' }, { gap: 5 },
      { text: ' we enjoyed it. Now the trees ' }, { gap: 6 },
      { text: ' a little taller every week. We ' }, { gap: 7 },
      { text: ' them every Monday. Next year, we ' }, { gap: 8 },
      { text: ' plant flowers too. I ' }, { gap: 9 },
      { text: ' never forget that day. It ' }, { gap: 10 },
      { text: ' the best day of the term.' }
    ],
    gaps: {
      1: { options: ['plant', 'planted', 'plants'], answer: 'B', explanation: '“Last Friday” needs the past form “planted”.' },
      2: { options: ['dig', 'dug', 'digging'], answer: 'B', explanation: '“Dug” is the past of “dig”.' },
      3: { options: ['put', 'puts', 'putting'], answer: 'A', explanation: 'The past of “put” is “put”.' },
      4: { options: ['tell', 'told', 'telling'], answer: 'B', explanation: '“Told” is the past of “tell”.' },
      5: { options: ['but', 'so', 'because'], answer: 'A', explanation: '“But” joins two contrasting ideas: hard work, but enjoyable.' },
      6: { options: ['grow', 'grows', 'grew'], answer: 'A', explanation: '“Now” needs the present: “the trees grow”.' },
      7: { options: ['water', 'watered', 'waters'], answer: 'A', explanation: '“Every Monday” needs the present simple with “we”.' },
      8: { options: ['will', 'are', 'did'], answer: 'A', explanation: '“Next year” is future: “we will plant”.' },
      9: { options: ['will', 'would', 'am'], answer: 'A', explanation: '“I will never forget” talks about the future.' },
      10: { options: ['is', 'was', 'will be'], answer: 'B', explanation: 'The day is in the past: “it was the best day”.' }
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
    passage: `The little seed

Emma found a small seed in an old packet in the school garden. She put it in a pot with soil and watered it every day. After two weeks, a green leaf appeared. Emma told her whole class about it.

In June, the plant had bright yellow flowers. The caretaker said it was a sunflower. Emma took a photo of it for the school newspaper.`,
    segments: [
      { text: '1. Emma found a seed in the school ' }, { gap: 1 }, { text: '.' },
      { text: '\n\n2. She put it in a pot with ' }, { gap: 2 }, { text: '.' },
      { text: '\n\n3. She watered it every ' }, { gap: 3 }, { text: '.' },
      { text: '\n\n4. After two weeks, a green ' }, { gap: 4 }, { text: ' appeared.' },
      { text: '\n\n5. Emma told her ' }, { gap: 5 }, { text: ' about the plant.' },
      { text: '\n\n6. The flowers were bright and ' }, { gap: 6 }, { text: '.' },
      { text: '\n\n7. Emma took a ' }, { gap: 7 }, { text: ' for the school newspaper.' }
    ],
    gaps: {
      1: { answer: 'garden', alternatives: [], explanation: 'She found the seed in the school garden.' },
      2: { answer: 'soil', alternatives: [], explanation: 'The pot had soil in it.' },
      3: { answer: 'day', alternatives: [], explanation: 'She watered the seed every day.' },
      4: { answer: 'leaf', alternatives: [], explanation: 'A green leaf appeared after two weeks.' },
      5: { answer: 'class', alternatives: [], explanation: 'Emma told her whole class about the plant.' },
      6: { answer: 'yellow', alternatives: [], explanation: 'The flowers were bright and yellow.' },
      7: { answer: 'photo', alternatives: [], explanation: 'She took a photo for the school newspaper.' }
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
      { text: 'Dear Grandpa,\n\nI am at a nature camp in the forest. Every morning we ' }, { gap: 1 },
      { text: ' birds before breakfast. Yesterday we ' }, { gap: 2 },
      { text: ' a map and walked to a small lake. I saw a frog and three ' }, { gap: 3 },
      { text: '. The air here is ' }, { gap: 4 },
      { text: ' than in the city. We sleep in a small ' }, { gap: 5 },
      { text: ' house. I will tell you all about it when I get home!\n\nLove,\nMaya' }
    ],
    gaps: {
      1: { answer: 'see', alternatives: ['watch'], explanation: '“Every morning” needs the present simple: “we see birds”.' },
      2: { answer: 'used', alternatives: ['followed'], explanation: '“Yesterday” is past: “we used a map”.' },
      3: { answer: 'ducks', alternatives: ['birds'], explanation: 'After “three” we need a plural noun.' },
      4: { answer: 'cleaner', alternatives: ['fresher'], explanation: '“Than” tells us to use the comparing form “cleaner”.' },
      5: { answer: 'wooden', alternatives: ['wood'], explanation: '“Wooden” is the adjective describing the house.' }
    }
  }
];

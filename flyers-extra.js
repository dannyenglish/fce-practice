/* A2 Flyers papers — versions 2 and 3. */

FLYERS_TESTS.test2 = [
  {
    id: 'part1',
    number: 1,
    title: 'Short messages',
    skill: 'Reading',
    description: 'Six short notices and messages with easy multiple-choice questions.',
    instructions: 'Read each text and choose the best answer, A, B or C.',
    recommendedMinutes: 6,
    type: 'reading-mc',
    passage: `1. SCIENCE CLUB — Meeting on Wednesday at 3:30 in Room 6. Please bring a torch.

2. To: Noah — The rain has stopped. We can go camping after school! Mum

3. CINEMA — Space film on Saturday at 10 am. Tickets £3 for children.

4. Hi Priya, I finished your rocket model and put it on my desk. I will bring it to school tomorrow. Leo

5. LIBRARY — The planet books are on the top shelf. Ask a teacher if you need help.

6. STAR PARTY — Friday, 7 pm, in the school garden. If it rains, we will meet in the hall.`,
    questions: [
      { id: 1, text: 'Notice 1 — What should you bring?', options: ['A torch.', 'A telescope.', 'A camera.'], answer: 'A', explanation: 'The science club asks everyone to bring a torch.' },
      { id: 2, text: 'Message 2 — What has changed?', options: ['The rain has stopped.', 'School is closed.', 'The tent is broken.'], answer: 'A', explanation: 'Mum says the rain has stopped, so they can go camping.' },
      { id: 3, text: 'Notice 3 — How much is a child’s ticket?', options: ['£1.', '£3.', '£10.'], answer: 'B', explanation: 'The cinema says children’s tickets are £3.' },
      { id: 4, text: 'Message 4 — Where is the rocket now?', options: ['At school.', 'On Leo’s desk.', 'In Priya’s bag.'], answer: 'B', explanation: 'Leo put the rocket model on his desk.' },
      { id: 5, text: 'Notice 5 — Where are the planet books?', options: ['On the top shelf.', 'Near the door.', 'In Room 6.'], answer: 'A', explanation: 'The notice says the planet books are on the top shelf.' },
      { id: 6, text: 'Notice 6 — Where will they meet if it rains?', options: ['In the garden.', 'In the hall.', 'At the cinema.'], answer: 'B', explanation: 'If it rains, the star party will be in the hall.' }
    ]
  },
  {
    id: 'part2',
    number: 2,
    title: 'Who is who?',
    skill: 'Reading',
    description: 'Match six sentences with three children who are interested in space.',
    instructions: 'Read about Noah, Priya and Emil. For questions 1–6, choose the child, A, B or C, who matches each sentence.',
    recommendedMinutes: 7,
    type: 'matching',
    texts: [
      { label: 'A', title: 'Noah', body: 'I have a telescope in my room and I look at the stars every night. I know the names of lots of planets. When I grow up, I want to be an astronaut and travel into space.' },
      { label: 'B', title: 'Priya', body: 'I build model rockets with my brother. I also read books about Mars and keep a space diary. Every evening I write down something new that I have learned.' },
      { label: 'C', title: 'Emil', body: 'Last summer I went to a space camp. I loved it! I draw planets in my notebook and my favourite poster shows the Moon. I am saving money to go again.' }
    ],
    questions: [
      { id: 1, text: 'Who uses a telescope?', answer: 'A', explanation: 'Noah has a telescope and looks at the stars every night.' },
      { id: 2, text: 'Who builds rockets?', answer: 'B', explanation: 'Priya builds model rockets with her brother.' },
      { id: 3, text: 'Who draws planets?', answer: 'C', explanation: 'Emil draws planets in his notebook.' },
      { id: 4, text: 'Who wants to travel into space?', answer: 'A', explanation: 'Noah wants to be an astronaut and travel into space.' },
      { id: 5, text: 'Who writes about space every day?', answer: 'B', explanation: 'Priya keeps a space diary and writes every evening.' },
      { id: 6, text: 'Who has been to a space camp?', answer: 'C', explanation: 'Emil went to a space camp last summer.' }
    ]
  },
  {
    id: 'part3',
    number: 3,
    title: 'A story: a wish on a star',
    skill: 'Reading',
    description: 'Read a short story and answer five questions about it.',
    instructions: 'Read the story and choose the best answer, A, B or C, for each question.',
    recommendedMinutes: 8,
    type: 'reading-mc',
    passage: `Every summer, Sara stayed with her grandmother in a small village far from the city. One night, they took two chairs into the garden. The sky was dark and full of stars.

Grandmother pointed at a bright star above the roof. “Make a wish,” she said. Sara closed her eyes and wished for her friend Tom, who was ill, to feel better. Suddenly, a shooting star crossed the sky. Sara was sure it was magic.

The next morning, Tom’s mother called. Tom was much better and could play outside again. Sara never forgot that night. She still tells her friends that a kind wish can travel a very long way.`,
    questions: [
      { id: 1, text: 'Where did Sara stay in summer?', options: ['In a village.', 'In a city.', 'At school.'], answer: 'A', explanation: 'She stayed with her grandmother in a small village.' },
      { id: 2, text: 'What did Grandmother ask Sara to do?', options: ['Go to bed.', 'Make a wish.', 'Count the stars.'], answer: 'B', explanation: 'Grandmother pointed at a star and said, “Make a wish”.' },
      { id: 3, text: 'What did Sara wish for?', options: ['A new bike.', 'Tom to get better.', 'More stars.'], answer: 'B', explanation: 'She wished for her friend Tom, who was ill, to feel better.' },
      { id: 4, text: 'What happened the next morning?', options: ['Tom’s mother called.', 'It began to rain.', 'Sara lost the star.'], answer: 'A', explanation: 'Tom’s mother called to say that Tom was much better.' },
      { id: 5, text: 'What did Sara think about the shooting star?', options: ['It was a plane.', 'It was magic.', 'It was a lamp.'], answer: 'B', explanation: 'The story says Sara was sure it was magic.' }
    ]
  },
  {
    id: 'part4',
    number: 4,
    title: 'Choose the right word',
    skill: 'Reading',
    description: 'Choose the best word for six gaps in a text about a museum trip.',
    instructions: 'For questions 1–6, read the text and choose the best word, A, B or C, for each gap.',
    recommendedMinutes: 6,
    type: 'gap-mc',
    segments: [
      { text: 'Last Friday our class ' },
      { gap: 1 },
      { text: ' to a science museum. We ' },
      { gap: 2 },
      { text: ' a real rocket and saw photos of Mars. Our guide, Ms Reed, ' },
      { gap: 3 },
      { text: ' us how astronauts live in space. I asked a question ' },
      { gap: 4 },
      { text: ' the moon, and she answered it. We ' },
      { gap: 5 },
      { text: ' lunch in the museum café. On the bus home, everyone ' },
      { gap: 6 },
      { text: ' excited.' }
    ],
    gaps: {
      1: { options: ['go', 'went', 'going'], answer: 'B', explanation: '“Last Friday” is past time, so we need “went”.' },
      2: { options: ['see', 'saw', 'seen'], answer: 'B', explanation: '“Saw” is the past of “see”.' },
      3: { options: ['tell', 'told', 'telling'], answer: 'B', explanation: 'The story is in the past: “she told us”.' },
      4: { options: ['about', 'with', 'for'], answer: 'A', explanation: 'You ask a question “about” something.' },
      5: { options: ['have', 'had', 'having'], answer: 'B', explanation: '“Had lunch” is the past of “have lunch”.' },
      6: { options: ['was', 'were', 'are'], answer: 'B', explanation: '“Everyone” takes “were” in this past sentence.' }
    }
  },
  {
    id: 'part5',
    number: 5,
    title: 'Complete the postcard',
    skill: 'Reading',
    description: 'Write one word in each of six gaps in a postcard from camp.',
    instructions: 'For questions 1–6, read the postcard and write one word in each gap.',
    recommendedMinutes: 6,
    type: 'gap-open',
    segments: [
      { text: 'Dear Gran,\n\nI am having a great ' },
      { gap: 1 },
      { text: ' at space camp! Yesterday I ' },
      { gap: 2 },
      { text: ' a model rocket and it flew really high. Today we are learning ' },
      { gap: 3 },
      { text: ' to use a telescope. My new friend Amina has ' },
      { gap: 4 },
      { text: ' same hobby as me. The food is ' },
      { gap: 5 },
      { text: ', but I miss your soup! I will be home ' },
      { gap: 6 },
      { text: ' Sunday.\n\nLove,\nNoah' }
    ],
    gaps: {
      1: { answer: 'time', alternatives: [], explanation: 'The phrase is “have a great time”.' },
      2: { answer: 'made', alternatives: ['built'], explanation: '“Made a model rocket” means built one; both words fit.' },
      3: { answer: 'how', alternatives: [], explanation: '“Learning how to use” tells you what you are learning.' },
      4: { answer: 'the', alternatives: [], explanation: 'We say “the same hobby as me”.' },
      5: { answer: 'nice', alternatives: ['good', 'okay'], explanation: 'An adjective such as “nice” describes the food.' },
      6: { answer: 'on', alternatives: [], explanation: 'We use “on” with a day: “on Sunday”.' }
    }
  }
];

FLYERS_TESTS.test3 = [
  {
    id: 'part1',
    number: 1,
    title: 'Short messages',
    skill: 'Reading',
    description: 'Six short notices and messages with easy multiple-choice questions.',
    instructions: 'Read each text and choose the best answer, A, B or C.',
    recommendedMinutes: 6,
    type: 'reading-mc',
    passage: `1. BEACH — Swimming is only allowed between 9 am and 6 pm. Lifeguards finish at 6 pm.

2. ICE CREAM SHOP — Today only: two scoops for the price of one! The offer ends at 5 pm.

3. Hi Dad, we found my sunglasses in the car. We are at the beach now. See you at 4! Mum

4. SURF CLUB — Lessons for children start at 10 am on Saturdays. Bring your own towel.

5. LOST AND FOUND — A blue bag with a toy dolphin was found near the café. Ask at the office.

6. To: Grace — The picnic is on Sunday, not Saturday. Bring a sandwich and a hat. Anna`,
    questions: [
      { id: 1, text: 'Notice 1 — When can you swim?', options: ['Before 9 am.', 'Between 9 am and 6 pm.', 'After 6 pm.'], answer: 'B', explanation: 'Swimming is allowed between 9 am and 6 pm.' },
      { id: 2, text: 'Notice 2 — What is the offer?', options: ['Two scoops for one price.', 'Free cones.', 'Half-price drinks.'], answer: 'A', explanation: 'You can get two scoops for the price of one.' },
      { id: 3, text: 'Message 3 — Where were the sunglasses?', options: ['In the car.', 'On the beach.', 'In the shop.'], answer: 'A', explanation: 'Mum says they found the sunglasses in the car.' },
      { id: 4, text: 'Notice 4 — What must children bring?', options: ['A surfboard.', 'A towel.', 'Lunch.'], answer: 'B', explanation: 'The surf club says to bring your own towel.' },
      { id: 5, text: 'Notice 5 — Where was the bag found?', options: ['Near the café.', 'In the sea.', 'At the bus stop.'], answer: 'A', explanation: 'The blue bag was found near the café.' },
      { id: 6, text: 'Message 6 — What has changed?', options: ['The food.', 'The day.', 'The place.'], answer: 'B', explanation: 'The picnic is on Sunday instead of Saturday.' }
    ]
  },
  {
    id: 'part2',
    number: 2,
    title: 'Who is who?',
    skill: 'Reading',
    description: 'Match six sentences with three children at the seaside.',
    instructions: 'Read about Luca, Grace and Daniel. For questions 1–6, choose the child, A, B or C, who matches each sentence.',
    recommendedMinutes: 7,
    type: 'matching',
    texts: [
      { label: 'A', title: 'Luca', body: 'I love the sea. I collect shells on the beach and build big sandcastles with my little sister. In the evening I help my dad clean the fishing boats.' },
      { label: 'B', title: 'Grace', body: 'I swim in the sea every morning before breakfast. I am learning to be a lifeguard, so I take a swimming class on Fridays. My favourite colour is red, like my towel.' },
      { label: 'C', title: 'Daniel', body: 'I do not like hot sun, so I always sit under an umbrella. I take photographs of the birds that fly over the water. I keep the best photos in a book.' }
    ],
    questions: [
      { id: 1, text: 'Who collects shells?', answer: 'A', explanation: 'Luca collects shells on the beach.' },
      { id: 2, text: 'Who wants to be a lifeguard?', answer: 'B', explanation: 'Grace is learning to be a lifeguard.' },
      { id: 3, text: 'Who takes photos of birds?', answer: 'C', explanation: 'Daniel photographs the birds over the water.' },
      { id: 4, text: 'Who builds sandcastles?', answer: 'A', explanation: 'Luca builds sandcastles with his sister.' },
      { id: 5, text: 'Who sits under an umbrella?', answer: 'C', explanation: 'Daniel does not like hot sun and always sits under an umbrella.' },
      { id: 6, text: 'Who swims every morning?', answer: 'B', explanation: 'Grace swims before breakfast every morning.' }
    ]
  },
  {
    id: 'part3',
    number: 3,
    title: 'A story: the treasure map',
    skill: 'Reading',
    description: 'Read a short story and answer five questions about it.',
    instructions: 'Read the story and choose the best answer, A, B or C, for each question.',
    recommendedMinutes: 8,
    type: 'reading-mc',
    passage: `Last summer, Mia and her brother Jack were walking on the beach. They found an old glass bottle in the sand. Inside there was a piece of paper with a map.

“It’s a treasure map!” Jack shouted. The map showed a big rock, three palm trees and a big X. They walked for twenty minutes and found the rock. Behind it there was a small wooden box.

They opened the box carefully. Inside were some old coins and a note. It said: “For the person who never gives up.” Mia laughed. The treasure was not the money — it was the adventure.`,
    questions: [
      { id: 1, text: 'Where did they find the bottle?', options: ['In the sand.', 'In the sea.', 'In a shop.'], answer: 'A', explanation: 'They found the glass bottle in the sand.' },
      { id: 2, text: 'What was inside the bottle?', options: ['A coin.', 'A map.', 'A shell.'], answer: 'B', explanation: 'Inside the bottle was a piece of paper with a map.' },
      { id: 3, text: 'How long did they walk to find the rock?', options: ['Five minutes.', 'Ten minutes.', 'Twenty minutes.'], answer: 'C', explanation: 'The story says they walked for twenty minutes.' },
      { id: 4, text: 'What was in the wooden box?', options: ['Old coins and a note.', 'A phone.', 'A towel.'], answer: 'A', explanation: 'The box held old coins and a note.' },
      { id: 5, text: 'What did Mia think was the real treasure?', options: ['The money.', 'The adventure.', 'The bottle.'], answer: 'B', explanation: 'In the last sentence, Mia decides the treasure was the adventure.' }
    ]
  },
  {
    id: 'part4',
    number: 4,
    title: 'Choose the right word',
    skill: 'Reading',
    description: 'Choose the best word for six gaps in a text about cleaning a beach.',
    instructions: 'For questions 1–6, read the text and choose the best word, A, B or C, for each gap.',
    recommendedMinutes: 6,
    type: 'gap-mc',
    segments: [
      { text: 'On Sunday, our club ' },
      { gap: 1 },
      { text: ' a beach clean-up. We ' },
      { gap: 2 },
      { text: ' all the rubbish into big bags. My sister found a bottle and I ' },
      { gap: 3 },
      { text: ' six cans. The sun was ' },
      { gap: 4 },
      { text: ', so we drank a lot of water. After two hours, the beach ' },
      { gap: 5 },
      { text: ' clean and everyone was tired but happy. Next month we ' },
      { gap: 6 },
      { text: ' do it again.' }
    ],
    gaps: {
      1: { options: ['had', 'has', 'have'], answer: 'A', explanation: '“On Sunday” is past time: “we had a beach clean-up”.' },
      2: { options: ['put', 'puts', 'putting'], answer: 'A', explanation: 'The past of “put” is also “put”.' },
      3: { options: ['find', 'finds', 'found'], answer: 'C', explanation: '“Found” is the past of “find”.' },
      4: { options: ['hot', 'hotly', 'hotter'], answer: 'A', explanation: 'After “was” we need the adjective “hot”.' },
      5: { options: ['is', 'was', 'will be'], answer: 'B', explanation: 'The whole story is in the past: “the beach was clean”.' },
      6: { options: ['will', 'are', 'did'], answer: 'A', explanation: '“Next month” is future, so we use “will do”.' }
    }
  },
  {
    id: 'part5',
    number: 5,
    title: 'Complete the email',
    skill: 'Reading',
    description: 'Write one word in each of six gaps in an email from the beach.',
    instructions: 'For questions 1–6, read the email and write one word in each gap.',
    recommendedMinutes: 6,
    type: 'gap-open',
    segments: [
      { text: 'Hi Grandma,\n\nWe are on holiday at the beach! Every morning I ' },
      { gap: 1 },
      { text: ' in the sea with Mum. The water is ' },
      { gap: 2 },
      { text: ' but not cold. Yesterday we ' },
      { gap: 3 },
      { text: ' a sandcastle with Dad. It was bigger than me! In the evening we ate fish and ' },
      { gap: 4 },
      { text: ' at a small café. Tomorrow we are going to ' },
      { gap: 5 },
      { text: ' shells and take them home. I hope the weather ' },
      { gap: 6 },
      { text: ' sunny.\n\nLove,\nRuby' }
    ],
    gaps: {
      1: { answer: 'swim', alternatives: [], explanation: '“Every morning” needs the present simple: “I swim”.' },
      2: { answer: 'warm', alternatives: ['nice'], explanation: '“Warm but not cold” describes the water.' },
      3: { answer: 'built', alternatives: ['made'], explanation: '“Yesterday” is past: “we built a sandcastle”.' },
      4: { answer: 'chips', alternatives: [], explanation: 'The common phrase is “fish and chips”.' },
      5: { answer: 'collect', alternatives: ['find'], explanation: 'After “going to” we use the infinitive: “collect shells”.' },
      6: { answer: 'is', alternatives: ['stays'], explanation: '“I hope the weather is sunny” uses the present simple.' }
    }
  }
];

/* A2 Key papers — versions 4 and 5. */

KEY_TESTS.test4 = [
  {
    id: 'part1',
    number: 1,
    title: 'Short messages',
    skill: 'Reading',
    description: 'Six real-world notices and messages with multiple-choice questions.',
    instructions: 'Read each text and choose the best answer, A, B or C.',
    recommendedMinutes: 6,
    type: 'reading-mc',
    passage: `1. SPORTS CENTRE — The gym is closed this week for repairs. It opens again on Monday 8th.

2. Aisha, I took your umbrella by mistake. It is in my locker at school. Sorry! Fatima

3. CINEMA — Children’s films are shown every Saturday at 10 am. Tickets are £3.

4. RESTAURANT — Please wait here to be seated. We do not take bookings for lunch.

5. TRAIN — All trains to Brighton today are delayed by twenty minutes.

6. To: the team — Practice is at 6, not 5, on Friday. Remember to bring water.`,
    questions: [
      { id: 1, text: 'Notice 1 — When does the gym open again?', options: ['Today.', 'On Monday 8th.', 'Next month.'], answer: 'B', explanation: 'The notice says it opens again on Monday 8th after repairs.' },
      { id: 2, text: 'Message 2 — Where is Aisha’s umbrella?', options: ['At home.', 'In a locker at school.', 'In the cinema.'], answer: 'B', explanation: 'Fatima left it in her locker at school.' },
      { id: 3, text: 'Notice 3 — How much is a children’s ticket?', options: ['£3.', '£10.', 'Free.'], answer: 'A', explanation: 'Tickets for the Saturday children’s films cost £3.' },
      { id: 4, text: 'Notice 4 — What should customers do?', options: ['Book a table.', 'Wait to be seated.', 'Come after lunch.'], answer: 'B', explanation: 'The sign asks customers to wait to be seated, and lunch bookings are not taken.' },
      { id: 5, text: 'Notice 5 — What is happening to the trains?', options: ['They are cancelled.', 'They are late.', 'They are going to a different station.'], answer: 'B', explanation: '“Delayed by twenty minutes” means they will leave twenty minutes late.' },
      { id: 6, text: 'Message 6 — What time is practice?', options: ['At 5.', 'At 6.', 'At 8.'], answer: 'B', explanation: 'The message says practice is at 6, not 5.' }
    ]
  },
  {
    id: 'part2',
    number: 2,
    title: 'Multiple matching',
    skill: 'Reading',
    description: 'Match seven statements with three texts about favourite seasons.',
    instructions: 'Read the three texts. For questions 1–7, choose the person, A, B or C, who matches each statement.',
    recommendedMinutes: 8,
    type: 'matching',
    texts: [
      { label: 'A', title: 'Anna', body: 'Summer is my favourite season. My birthday is in July and the days are long and hot. I go to the beach almost every afternoon with my cousins, and we swim until dinner time.' },
      { label: 'B', title: 'Ben', body: 'I love winter best. I wear a warm coat and boots every day. When there is snow, I go sledging with my friends in the park. I also enjoy hot soup after a cold walk.' },
      { label: 'C', title: 'Cara', body: 'Autumn is the most beautiful time where I live. The leaves change colour and I collect the nicest ones in a book. My family helps in a vineyard near our village, and I love the fresh grapes.' }
    ],
    questions: [
      { id: 1, text: 'Who enjoys hot weather?', answer: 'A', explanation: 'Anna says summer days are long and hot and it is her favourite season.' },
      { id: 2, text: 'Who likes playing in the snow?', answer: 'B', explanation: 'Ben goes sledging with his friends when there is snow.' },
      { id: 3, text: 'Who collects leaves?', answer: 'C', explanation: 'Cara collects the nicest autumn leaves in a book.' },
      { id: 4, text: 'Who goes to the beach in the afternoon?', answer: 'A', explanation: 'Anna goes to the beach almost every afternoon with her cousins.' },
      { id: 5, text: 'Who wears a warm coat every day?', answer: 'B', explanation: 'Ben wears a warm coat and boots every day in winter.' },
      { id: 6, text: 'Who helps with a family activity in autumn?', answer: 'C', explanation: 'Cara’s family helps in a vineyard and she loves the grapes.' },
      { id: 7, text: 'Who has a birthday in the favourite season?', answer: 'A', explanation: 'Anna’s birthday is in July, during her favourite season, summer.' }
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
    passage: `Leo’s grandfather had an old blue bicycle. It had been in the garage for twenty years, and one of the wheels was broken. Leo asked if he could try to repair it. His grandfather laughed. “You will need more than a key and a little oil,” he said.

Leo watched videos on the internet and wrote down the parts he needed. He saved his pocket money for three months. Then he and his grandfather took the bicycle to a small shop in town. The owner showed them how to fix the wheel and gave them a second-hand lamp.

Repairing the bike took six weekends. Sometimes Leo wanted to stop, but his grandfather said, “One more job, then we will see.” When they finally finished, the bicycle looked almost new.

Leo rides it to school every day now. His grandfather still has his old key, but he does not need it. “The best part,” Leo says, “was working together. I did not know my grandfather could fix anything.”

Last month they rode to the seaside, forty kilometres from their home. Leo says it was the longest day of his life — in the best possible way.`,
    questions: [
      { id: 1, text: 'Why was the bicycle in the garage?', options: ['It was too small for Leo.', 'It was very old and one wheel was broken.', 'His grandfather did not like the colour.'], answer: 'B', explanation: 'It had been there for twenty years and one wheel was broken.' },
      { id: 2, text: 'How did Leo learn what parts he needed?', options: ['From a teacher at school.', 'From videos on the internet.', 'From a friend in his class.'], answer: 'B', explanation: 'He watched videos on the internet and wrote down the parts.' },
      { id: 3, text: 'What did the shop owner give them?', options: ['A new bicycle.', 'A second-hand lamp.', 'Twenty pounds.'], answer: 'B', explanation: 'The owner showed them how to fix the wheel and gave them a second-hand lamp.' },
      { id: 4, text: 'What helped Leo continue when the work was difficult?', options: ['His grandfather’s encouragement.', 'A video about the seaside.', 'Money from the shop.'], answer: 'A', explanation: 'His grandfather said “One more job, then we will see”, which kept Leo going.' },
      { id: 5, text: 'What does Leo say was the best part?', options: ['Riding to school.', 'Working with his grandfather.', 'Getting a new lamp.'], answer: 'B', explanation: 'He says the best part was working together with his grandfather.' }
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
      { text: 'Last month our class visited a theatre. Our teacher told us to ' },
      { gap: 1 },
      { text: ' quietly in the building. The theatre was much ' },
      { gap: 2 },
      { text: ' than our school hall. An actor showed us ' },
      { gap: 3 },
      { text: ' to use the lights. We were not allowed ' },
      { gap: 4 },
      { text: ' photos inside. I had never ' },
      { gap: 5 },
      { text: ' a play before. It was an ' },
      { gap: 6 },
      { text: ' day.' }
    ],
    gaps: {
      1: { options: ['arrive', 'arrived', 'arriving', 'arrives'], answer: 'A', explanation: 'After “told us to” we use the infinitive: “arrive quietly”.' },
      2: { options: ['old', 'older', 'oldest', 'more old'], answer: 'B', explanation: 'The comparison with “than” needs the comparative “older”.' },
      3: { options: ['what', 'how', 'which', 'why'], answer: 'B', explanation: '“Showed us how to use” means showed the method.' },
      4: { options: ['take', 'taking', 'to take', 'took'], answer: 'C', explanation: '“Allowed to take” uses the infinitive after “allowed”.' },
      5: { options: ['see', 'saw', 'seen', 'seeing'], answer: 'C', explanation: 'The present perfect “had never seen” needs the past participle.' },
      6: { options: ['excite', 'excited', 'exciting', 'excitement'], answer: 'C', explanation: 'The adjective “exciting” describes the day; “excited” describes a person.' }
    }
  },
  {
    id: 'part5',
    number: 5,
    title: 'Open cloze',
    skill: 'Use of English',
    description: 'Write one word in each of six gaps in a letter.',
    instructions: 'For questions 1–6, read the letter and think of the word which best fits each gap. Use only one word in each gap.',
    recommendedMinutes: 6,
    type: 'gap-open',
    segments: [
      { text: 'Dear Amy,\n\nI am glad you can come to stay ' },
      { gap: 1 },
      { text: ' the summer. We live ' },
      { gap: 2 },
      { text: ' a small house near the park. You can sleep ' },
      { gap: 3 },
      { text: ' my sister’s room. Every morning we go ' },
      { gap: 4 },
      { text: ' a walk before breakfast. ' },
      { gap: 5 },
      { text: ' the evening we sometimes watch a film. Please bring ' },
      { gap: 6 },
      { text: ' camera — we can take photos of the cats.\n\nLove,\nRachel' }
    ],
    gaps: {
      1: { answer: 'in', alternatives: [], explanation: 'We use “in” with a season: “in the summer”.' },
      2: { answer: 'in', alternatives: [], explanation: 'You live “in” a house.' },
      3: { answer: 'in', alternatives: [], explanation: 'She can sleep “in” her sister’s room.' },
      4: { answer: 'for', alternatives: [], explanation: 'The fixed phrase is “go for a walk”.' },
      5: { answer: 'In', alternatives: [], explanation: 'The usual phrase is “in the evening”.' },
      6: { answer: 'your', alternatives: [], explanation: 'A possessive is needed: “your camera”.' }
    }
  }
];

KEY_TESTS.test5 = [
  {
    id: 'part1',
    number: 1,
    title: 'Short messages',
    skill: 'Reading',
    description: 'Six real-world notices and messages with multiple-choice questions.',
    instructions: 'Read each text and choose the best answer, A, B or C.',
    recommendedMinutes: 6,
    type: 'reading-mc',
    passage: `1. OFFICE — The meeting at 10 o’clock has moved to the small room.

2. Jo, your tickets are on the kitchen table. Do not forget them! Dad

3. ZOO — Feeding the animals is not allowed. Please do not give them food.

4. BUS — Single journey £2. Return ticket £3.50.

5. Hi Mark, sorry I missed your call. I was in a meeting. I will phone you after five.

6. SCHOOL — The library will close early on Friday at 3 pm.`,
    questions: [
      { id: 1, text: 'Notice 1 — Where is the meeting?', options: ['In the small room.', 'In the main hall.', 'In the café.'], answer: 'A', explanation: 'The meeting has moved to the small room.' },
      { id: 2, text: 'Message 2 — Where are the tickets?', options: ['In the car.', 'On the kitchen table.', 'In Jo’s bag.'], answer: 'B', explanation: 'Dad says the tickets are on the kitchen table.' },
      { id: 3, text: 'Notice 3 — What must visitors not do?', options: ['Take photos.', 'Feed the animals.', 'Sit on the grass.'], answer: 'B', explanation: 'The notice says feeding the animals is not allowed.' },
      { id: 4, text: 'Notice 4 — How much is a return ticket?', options: ['£2.', '£3.50.', '£5.50.'], answer: 'B', explanation: 'A return ticket costs £3.50; £2 is the single fare.' },
      { id: 5, text: 'Message 5 — When will the writer phone?', options: ['Before five.', 'After five.', 'During the meeting.'], answer: 'B', explanation: 'The writer says they will phone after five.' },
      { id: 6, text: 'Notice 6 — What time does the library close on Friday?', options: ['At 3 pm.', 'At 5 pm.', 'At 10 am.'], answer: 'A', explanation: 'It closes early at 3 pm on Friday.' }
    ]
  },
  {
    id: 'part2',
    number: 2,
    title: 'Multiple matching',
    skill: 'Reading',
    description: 'Match seven statements with three texts about helping at home.',
    instructions: 'Read the three texts. For questions 1–7, choose the person, A, B or C, who matches each statement.',
    recommendedMinutes: 8,
    type: 'matching',
    texts: [
      { label: 'A', title: 'Ben', body: 'I help in the kitchen every evening. I follow recipes from a book and make dinner for my family. Afterwards I wash up and clean the table. My favourite meal is the soup I make on Sundays.' },
      { label: 'B', title: 'Sara', body: 'My favourite place is the garden. I pull out weeds, water the plants and grow vegetables such as tomatoes and carrots. In spring I also help my dad cut the grass.' },
      { label: 'C', title: 'Omar', body: 'I look after my little brother, Amir, after school. We play with his cars and I read him stories before his bath. When my parents are busy, I give him his dinner too.' }
    ],
    questions: [
      { id: 1, text: 'Who prepares meals for the family?', answer: 'A', explanation: 'Ben makes dinner for his family every evening.' },
      { id: 2, text: 'Who works outside?', answer: 'B', explanation: 'Sara spends her time in the garden.' },
      { id: 3, text: 'Who looks after a young child?', answer: 'C', explanation: 'Omar looks after his little brother Amir after school.' },
      { id: 4, text: 'Who clears the table after dinner?', answer: 'A', explanation: 'Ben washes up and cleans the table afterwards.' },
      { id: 5, text: 'Who grows vegetables?', answer: 'B', explanation: 'Sara grows tomatoes and carrots.' },
      { id: 6, text: 'Who reads stories to a child?', answer: 'C', explanation: 'Omar reads his brother stories before his bath.' },
      { id: 7, text: 'Who uses a recipe book?', answer: 'A', explanation: 'Ben follows recipes from a book.' }
    ]
  },
  {
    id: 'part3',
    number: 3,
    title: 'Longer text',
    skill: 'Reading',
    description: 'Read an article and answer five detailed questions.',
    instructions: 'Read the text and choose the best answer, A, B or C, for each question.',
    recommendedMinutes: 10,
    type: 'reading-mc',
    passage: `At our school, students used to bring their phones to lunchtime and sit quietly in groups. Last year, two students started a radio station with one old microphone and a computer in the library.

Every Friday at lunchtime, they now broadcast for thirty minutes. A different class prepares the programme each week. There is news about school trips, interviews with teachers and a section where students recommend books or music.

Not everything worked at first. The microphone did not work well, and the first programme could only be heard in one classroom. A local radio engineer came to help. He showed the students how to move the equipment and record their voices more clearly.

The station has changed lunchtimes. “People talk to students from other classes now,” says one of the founders. “Before, we only spoke to our friends.”

Next term the station will have a website, so students can listen again at home. The head teacher says the project has taught the whole school that radio is not just about playing music — it is about giving people a voice.`,
    questions: [
      { id: 1, text: 'What did students do at lunchtime before the radio station?', options: ['They played music.', 'They used their phones in groups.', 'They listened to the radio.'], answer: 'B', explanation: 'They brought their phones and sat quietly in groups.' },
      { id: 2, text: 'How long is each Friday programme?', options: ['Thirty minutes.', 'One hour.', 'Two hours.'], answer: 'A', explanation: 'They broadcast for thirty minutes every Friday at lunchtime.' },
      { id: 3, text: 'What is NOT part of the programme?', options: ['News about trips.', 'Book recommendations.', 'Cooking instructions.'], answer: 'C', explanation: 'There is news, interviews and book or music recommendations, but no cooking.' },
      { id: 4, text: 'Who helped improve the sound?', options: ['A teacher.', 'A radio engineer.', 'A parent.'], answer: 'B', explanation: 'A local radio engineer showed them how to move the equipment and record more clearly.' },
      { id: 5, text: 'What will happen next term?', options: ['The station will close.', 'The station will get a website.', 'The school will buy new phones.'], answer: 'B', explanation: 'The station will have a website so students can listen again at home.' }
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
      { text: 'My sister taught me ' },
      { gap: 1 },
      { text: ' to make a kite. We ' },
      { gap: 2 },
      { text: ' paper, thin sticks and string. At first the kite did not ' },
      { gap: 3 },
      { text: ' very high. My sister told me not to ' },
      { gap: 4 },
      { text: '. ' },
      { gap: 5 },
      { text: ' the fifth try, it stayed in the air for ten minutes. I was very ' },
      { gap: 6 },
      { text: ' of myself.' }
    ],
    gaps: {
      1: { options: ['how', 'what', 'which', 'where'], answer: 'A', explanation: '“Taught me how to make” introduces the method.' },
      2: { options: ['used', 'made', 'did', 'took'], answer: 'A', explanation: 'They “used” these materials to make the kite.' },
      3: { options: ['fly', 'flew', 'flying', 'flies'], answer: 'A', explanation: 'After “did not” we use the infinitive without “to”.' },
      4: { options: ['give up', 'give in', 'give out', 'give back'], answer: 'A', explanation: '“Give up” means stop trying.' },
      5: { options: ['In', 'On', 'At', 'By'], answer: 'B', explanation: 'We say “on the fifth try”.' },
      6: { options: ['pride', 'proud', 'proudly', 'prize'], answer: 'B', explanation: 'After “was very” we need the adjective “proud”.' }
    }
  },
  {
    id: 'part5',
    number: 5,
    title: 'Open cloze',
    skill: 'Use of English',
    description: 'Write one word in each of six gaps in a thank-you email.',
    instructions: 'For questions 1–6, read the email and think of the word which best fits each gap. Use only one word in each gap.',
    recommendedMinutes: 6,
    type: 'gap-open',
    segments: [
      { text: 'Dear Mrs Green,\n\nI am writing to say thank you ' },
      { gap: 1 },
      { text: ' helping me with my science project. Last week I could not ' },
      { gap: 2 },
      { text: ' out why my plant was dying. You told me to give it ' },
      { gap: 3 },
      { text: ' water and more light. Now it is growing ' },
      { gap: 4 },
      { text: '. I have ' },
      { gap: 5 },
      { text: ' a photo of it. I will bring the photo ' },
      { gap: 6 },
      { text: ' school on Monday. I hope I can return your kindness one day.\n\nYours,\nDaniel' }
    ],
    gaps: {
      1: { answer: 'for', alternatives: [], explanation: 'We thank someone “for” doing something.' },
      2: { answer: 'work', alternatives: [], explanation: '“Work out” means understand or solve a problem.' },
      3: { answer: 'less', alternatives: [], explanation: 'The contrast with “more light” needs “less water”.' },
      4: { answer: 'well', alternatives: [], explanation: '“Growing well” means growing in a healthy way.' },
      5: { answer: 'taken', alternatives: [], explanation: 'After “have” we use the past participle: “taken a photo”.' },
      6: { answer: 'to', alternatives: [], explanation: 'He will bring the photo “to school”.' }
    }
  }
];

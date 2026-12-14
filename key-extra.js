/* A2 Key papers — versions 2 and 3. */

KEY_TESTS.test2 = [
  {
    id: 'part1',
    number: 1,
    title: 'Short messages',
    skill: 'Reading',
    description: 'Six real-world notices and messages with multiple-choice questions.',
    instructions: 'Read each text and choose the best answer, A, B or C.',
    recommendedMinutes: 6,
    type: 'reading-mc',
    passage: `1. TRAIN STATION — The 8:15 train to Leeds will leave from platform 4, not platform 2.

2. Mum, I have gone to Sam’s house. I will be home before dinner, so please do not wait for me. Dan

3. BOOKSHOP — Buy two books and get one free. This offer ends on Sunday.

4. PARK — Dogs must be on a lead. Please take your rubbish home with you.

5. Hi Alex, the swimming lesson is on Tuesday, not Wednesday. Sorry about the mistake! Maria

6. SCHOOL CAFETERIA — Hot meals are served from 12:15 to 1:15. Sandwiches are available all day.`,
    questions: [
      { id: 1, text: 'Notice 1 — Where does the train leave from?', options: ['Platform 2.', 'Platform 4.', 'The bus station.'], answer: 'B', explanation: 'The notice says platform 4, not platform 2.' },
      { id: 2, text: 'Message 2 — What does Dan say?', options: ['He will come home before dinner.', 'He will eat dinner at Sam’s house.', 'His mother should wait for him.'], answer: 'A', explanation: 'Dan says he will be home before dinner and asks his mum not to wait.' },
      { id: 3, text: 'Notice 3 — What is the offer?', options: ['All books are free.', 'One book is free when you buy two.', 'Books cost half price on Sunday.'], answer: 'B', explanation: 'Customers can buy two books and take a third one free until Sunday.' },
      { id: 4, text: 'Notice 4 — What must dog owners do?', options: ['Leave the park before six.', 'Keep their dogs on a lead.', 'Bring a second dog.'], answer: 'B', explanation: 'The sign says dogs must be on a lead.' },
      { id: 5, text: 'Message 5 — What has changed?', options: ['The swimming pool has closed.', 'The lesson is on a different day.', 'Alex has a new teacher.'], answer: 'B', explanation: 'Maria says the lesson is on Tuesday instead of Wednesday.' },
      { id: 6, text: 'Notice 6 — When can students get a hot meal?', options: ['All day.', 'Only after 1:15.', 'Between 12:15 and 1:15.'], answer: 'C', explanation: 'Hot meals are served from 12:15 to 1:15; sandwiches are available all day.' }
    ]
  },
  {
    id: 'part2',
    number: 2,
    title: 'Multiple matching',
    skill: 'Reading',
    description: 'Match seven statements with three short texts about where people live.',
    instructions: 'Read the three texts. For questions 1–7, choose the person, A, B or C, who matches each statement.',
    recommendedMinutes: 8,
    type: 'matching',
    texts: [
      { label: 'A', title: 'Nick', body: 'I live in a small village by the sea. Every morning I ride my bicycle to school. At weekends I go fishing with my grandfather, and I would like to learn to cook the fish we catch.' },
      { label: 'B', title: 'Priya', body: 'I live in a big city, so I take the bus to school. After lessons I often visit a museum with my friends or go shopping. At home I have a cat called Mimi, who sleeps on my bed.' },
      { label: 'C', title: 'Tom', body: 'My family lives on a farm. I get up early to help with the animals before school. I love horses, and after school I play football with friends from the next village.' }
    ],
    questions: [
      { id: 1, text: 'Who lives near the sea?', answer: 'A', explanation: 'Nick lives in a village by the sea.' },
      { id: 2, text: 'Who travels to school by bus?', answer: 'B', explanation: 'Priya takes the bus to school because she lives in a city.' },
      { id: 3, text: 'Who gets up early to help at home?', answer: 'C', explanation: 'Tom gets up early to help with the animals on the farm.' },
      { id: 4, text: 'Who has a cat?', answer: 'B', explanation: 'Priya has a cat called Mimi.' },
      { id: 5, text: 'Who would like to learn to cook?', answer: 'A', explanation: 'Nick wants to learn to cook the fish he catches with his grandfather.' },
      { id: 6, text: 'Who rides a bicycle to school?', answer: 'A', explanation: 'Nick rides his bicycle to school every morning.' },
      { id: 7, text: 'Who plays a team sport?', answer: 'C', explanation: 'Tom plays football with friends after school.' }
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
    passage: `When Mrs Ali opened the community book café, she had only twenty books and two tables. She wanted a warm place where people could read together and share stories.

At first, very few people came. Then a group of students from the nearby school started visiting after classes. They helped Mrs Ali paint the walls and put up shelves. One student, Karim, made a small website so people could see which books were available.

The café became popular quickly. On Saturdays, a grandfather reads stories to children, and on Wednesdays there is a writing club. People can borrow books for free, but they must bring them back within two weeks.

Mrs Ali says the best thing is watching people talk. “Before the café, many neighbours did not know each other,” she says. “Now they meet here and ask, ‘What are you reading?’” She is planning to open a second room next year for young children and their parents.`,
    questions: [
      { id: 1, text: 'Why did Mrs Ali open the book café?', options: ['To sell coffee and books.', 'To give people a place to read and share stories.', 'To find a job for her family.'], answer: 'B', explanation: 'She wanted a warm place where people could read together and share stories.' },
      { id: 2, text: 'What did the students do?', options: ['They bought all the books.', 'They painted the walls and made shelves.', 'They closed the café on Saturdays.'], answer: 'B', explanation: 'The students helped paint the walls and put up shelves; Karim also made a website.' },
      { id: 3, text: 'How long can people keep a book?', options: ['Two days.', 'Two weeks.', 'One month.'], answer: 'B', explanation: 'Books must be brought back within two weeks.' },
      { id: 4, text: 'What happens on Wednesdays?', options: ['A writing club meets.', 'A grandfather reads to children.', 'The café closes early.'], answer: 'A', explanation: 'There is a writing club on Wednesdays; the storytelling is on Saturdays.' },
      { id: 5, text: 'What is Mrs Ali’s plan for next year?', options: ['To close the café.', 'To open a room for young children and parents.', 'To move to another town.'], answer: 'B', explanation: 'She is planning a second room for young children and their parents.' }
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
      { text: 'On my first day at the new school I was ' },
      { gap: 1 },
      { text: '. The teacher asked me to ' },
      { gap: 2 },
      { text: ' next to Sara. During break, Sara showed me ' },
      { gap: 3 },
      { text: ' the library worked. At lunch we ate ' },
      { gap: 4 },
      { text: ' in the school garden. I felt much better ' },
      { gap: 5 },
      { text: ' the end of the day. I really ' },
      { gap: 6 },
      { text: ' my first week.' }
    ],
    gaps: {
      1: { options: ['nervous', 'nervously', 'nerve', 'nerves'], answer: 'A', explanation: 'After “was” we need the adjective “nervous”.' },
      2: { options: ['sit', 'seat', 'sitting', 'sat'], answer: 'A', explanation: '“Asked me to sit” uses the infinitive after “to”.' },
      3: { options: ['what', 'how', 'which', 'where'], answer: 'B', explanation: 'She showed how the library worked, meaning the way it worked.' },
      4: { options: ['together', 'along', 'near', 'close'], answer: 'A', explanation: '“Ate together” means they ate with each other.' },
      5: { options: ['on', 'in', 'by', 'at'], answer: 'D', explanation: 'The fixed phrase is “at the end of the day”.' },
      6: { options: ['enjoyed', 'enjoy', 'enjoying', 'enjoyable'], answer: 'A', explanation: 'The story is in the past, so the past simple “enjoyed” is needed.' }
    }
  },
  {
    id: 'part5',
    number: 5,
    title: 'Open cloze',
    skill: 'Use of English',
    description: 'Write one word in each of six gaps in an invitation.',
    instructions: 'For questions 1–6, read the email and think of the word which best fits each gap. Use only one word in each gap.',
    recommendedMinutes: 6,
    type: 'gap-open',
    segments: [
      { text: 'Dear Sam,\n\nI am having a party ' },
      { gap: 1 },
      { text: ' Saturday to celebrate my birthday. Would you like to come? It starts ' },
      { gap: 2 },
      { text: ' three o’clock and finishes at six. We will play games ' },
      { gap: 3 },
      { text: ' the garden if the weather is good. Please bring ' },
      { gap: 4 },
      { text: ' swimming things because there is a small pool. My parents can pick you up ' },
      { gap: 5 },
      { text: ' you cannot find our house. I hope you can ' },
      { gap: 6 },
      { text: '!\n\nYours,\nEmily' }
    ],
    gaps: {
      1: { answer: 'on', alternatives: [], explanation: 'We use “on” with a day: “on Saturday”.' },
      2: { answer: 'at', alternatives: [], explanation: 'We use “at” with a clock time: “at three o’clock”.' },
      3: { answer: 'in', alternatives: [], explanation: 'Games happen “in the garden”, an enclosed space.' },
      4: { answer: 'your', alternatives: [], explanation: 'A possessive is needed: “your swimming things”.' },
      5: { answer: 'if', alternatives: [], explanation: '“If” introduces the condition: if he cannot find the house.' },
      6: { answer: 'come', alternatives: [], explanation: 'After “can” we use the infinitive without “to”: “you can come”.' }
    }
  }
];

KEY_TESTS.test3 = [
  {
    id: 'part1',
    number: 1,
    title: 'Short messages',
    skill: 'Reading',
    description: 'Six real-world notices and messages with multiple-choice questions.',
    instructions: 'Read each text and choose the best answer, A, B or C.',
    recommendedMinutes: 6,
    type: 'reading-mc',
    passage: `1. CITY MUSEUM — Open Tuesday to Sunday, 10 am–5 pm. Closed on Mondays.

2. Dad, dinner is at 7 tonight. I will be late, so start without me. See you later! Mum

3. FOOTBALL CLUB — Saturday’s match has moved to Sunday because of rain. Same time, same place.

4. PHONE SHOP — Get a free screen cover with every new phone this month.

5. LIBRARY — You can borrow two books at a time and keep them for three weeks.

6. BEACH — Do not swim alone. A lifeguard is on duty until 6 pm.`,
    questions: [
      { id: 1, text: 'Notice 1 — When is the museum closed?', options: ['On Sunday.', 'On Monday.', 'Every afternoon.'], answer: 'B', explanation: 'The notice says “Closed on Mondays”.' },
      { id: 2, text: 'Message 2 — What should the family do?', options: ['Wait for Mum before eating.', 'Start dinner without Mum.', 'Cook dinner at eight.'], answer: 'B', explanation: 'Mum says she will be late, so they should start without her.' },
      { id: 3, text: 'Notice 3 — When is the match now?', options: ['Saturday.', 'Sunday.', 'Next weekend.'], answer: 'B', explanation: 'It has moved from Saturday to Sunday because of rain.' },
      { id: 4, text: 'Notice 4 — What is free?', options: ['A phone.', 'A phone call.', 'A screen cover.'], answer: 'C', explanation: 'Customers get a free screen cover with a new phone.' },
      { id: 5, text: 'Notice 5 — How long can books be kept?', options: ['Two weeks.', 'Three weeks.', 'One month.'], answer: 'B', explanation: 'The library allows books to be kept for three weeks.' },
      { id: 6, text: 'Notice 6 — What must swimmers do?', options: ['Leave before 6 pm.', 'Swim with someone else.', 'Ask the lifeguard for a ticket.'], answer: 'B', explanation: 'The sign says “Do not swim alone”.' }
    ]
  },
  {
    id: 'part2',
    number: 2,
    title: 'Multiple matching',
    skill: 'Reading',
    description: 'Match seven statements with three school club descriptions.',
    instructions: 'Read the three texts. For questions 1–7, choose the club, A, B or C, which matches each statement.',
    recommendedMinutes: 8,
    type: 'matching',
    texts: [
      { label: 'A', title: 'Art Club', body: 'Every Tuesday after school we paint, draw and make cards. Bring a notebook for your ideas. At the end of term we show all our work in the school hall. You do not need to be good at art to join.' },
      { label: 'B', title: 'Robotics Club', body: 'On Wednesdays we build small robots with computers and work in teams. There is a competition in March, and last year our team won a prize. No experience is necessary — we will teach you.' },
      { label: 'C', title: 'Drama Club', body: 'We meet on Thursdays and practise a play each term. Wear comfortable clothes because we move around a lot. You can act, help with the costumes or work the lights.' }
    ],
    questions: [
      { id: 1, text: 'Which club makes things with computers?', answer: 'B', explanation: 'The Robotics Club builds small robots with computers.' },
      { id: 2, text: 'Which club asks you to bring a notebook?', answer: 'A', explanation: 'Art Club members should bring a notebook for their ideas.' },
      { id: 3, text: 'Which club meets on Thursday?', answer: 'C', explanation: 'Drama Club meets on Thursdays.' },
      { id: 4, text: 'Which club shows its work at the end of term?', answer: 'A', explanation: 'Art Club displays all the work in the school hall at the end of term.' },
      { id: 5, text: 'Which club works in teams?', answer: 'B', explanation: 'Robotics Club members work in teams to build robots.' },
      { id: 6, text: 'Which club needs comfortable clothes?', answer: 'C', explanation: 'Drama Club asks members to wear comfortable clothes because they move around.' },
      { id: 7, text: 'Which club has a competition in March?', answer: 'B', explanation: 'The Robotics Club competition is in March.' }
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
    passage: `Most children like birthday parties, but not many know what happens before one. Every year, a group of volunteers in Bristol organizes parties for children who cannot afford them.

The idea began when a teacher noticed that one of her students had never had a birthday cake. She asked friends to help, and the first party was held in a community centre with fifteen children.

Now the group organizes more than sixty parties a year. Volunteers buy presents, make cakes and decorate rooms. Some bring games or music. The parents of the birthday children often help too, because they want to say thank you.

The children do not pay anything. “We want them to feel special,” says one volunteer. “For one afternoon, it is their day and nobody worries about money.”

Last year the group received a prize for its work. They used the money to buy a small van, so they can carry cakes and chairs to parties more easily. The teacher who started everything says the best part is still the same: seeing a child walk in and smile.`,
    questions: [
      { id: 1, text: 'Where did the idea for the parties begin?', options: ['At a school.', 'In a shop.', 'At a football club.'], answer: 'A', explanation: 'A teacher noticed a student had never had a birthday cake, so the idea began at school.' },
      { id: 2, text: 'How many children went to the first party?', options: ['Six.', 'Fifteen.', 'Sixty.'], answer: 'B', explanation: 'The first party was held with fifteen children.' },
      { id: 3, text: 'What do volunteers NOT do?', options: ['Make cakes.', 'Bring music.', 'Pay the parents.'], answer: 'C', explanation: 'Volunteers buy presents, make cakes, decorate and bring games or music; they do not pay parents.' },
      { id: 4, text: 'How did the group use its prize money?', options: ['It bought a van.', 'It built a community centre.', 'It bought sixty cakes.'], answer: 'A', explanation: 'They used the money to buy a small van for carrying cakes and chairs.' },
      { id: 5, text: 'What is the best part for the teacher?', options: ['Winning the prize.', 'Seeing a child smile.', 'Getting a new van.'], answer: 'B', explanation: 'She says the best part is still seeing a child walk in and smile.' }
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
      { text: 'Last weekend our class went camping. We ' },
      { gap: 1 },
      { text: ' our tents near a small river. It was cold in the evening, so we wore ' },
      { gap: 2 },
      { text: ' clothes. My friend forgot ' },
      { gap: 3 },
      { text: ' any food, so I shared mine with him. ' },
      { gap: 4 },
      { text: ' the evening we sat around the fire and sang songs. Later we heard a strange noise and felt a bit ' },
      { gap: 5 },
      { text: '. It was only a bird! I will never ' },
      { gap: 6 },
      { text: ' that weekend.' }
    ],
    gaps: {
      1: { options: ['put up', 'put on', 'put off', 'put in'], answer: 'A', explanation: '“Put up a tent” means assemble it.' },
      2: { options: ['warm', 'warmly', 'warmth', 'warmer'], answer: 'A', explanation: 'We need the adjective “warm” before the noun “clothes”.' },
      3: { options: ['bring', 'to bring', 'bringing', 'brought'], answer: 'B', explanation: '“Forgot to bring” means did not remember to take the food.' },
      4: { options: ['In', 'At', 'On', 'By'], answer: 'A', explanation: 'The usual phrase is “in the evening”.' },
      5: { options: ['frighten', 'frightened', 'frightening', 'fright'], answer: 'B', explanation: 'We felt “frightened”, the adjective for a person’s feeling.' },
      6: { options: ['forget', 'miss', 'leave', 'lose'], answer: 'A', explanation: '“Never forget” means always remember.' }
    }
  },
  {
    id: 'part5',
    number: 5,
    title: 'Open cloze',
    skill: 'Use of English',
    description: 'Write one word in each of six gaps in a postcard.',
    instructions: 'For questions 1–6, read the postcard and think of the word which best fits each gap. Use only one word in each gap.',
    recommendedMinutes: 6,
    type: 'gap-open',
    segments: [
      { text: 'Dear Oliver,\n\nI am writing ' },
      { gap: 1 },
      { text: ' the beach. The weather ' },
      { gap: 2 },
      { text: ' sunny and the water is warm. Yesterday we ' },
      { gap: 3 },
      { text: ' swimming with some friends. Tomorrow we are going to ' },
      { gap: 4 },
      { text: ' a boat trip. I have taken lots of photos ' },
      { gap: 5 },
      { text: ' I will show you when I get home. See you ' },
      { gap: 6 },
      { text: ' Monday!\n\nLove,\nJack' }
    ],
    gaps: {
      1: { answer: 'from', alternatives: [], explanation: '“Writing from the beach” says where the writer is.' },
      2: { answer: 'is', alternatives: [], explanation: 'The present simple “is” describes the weather now.' },
      3: { answer: 'went', alternatives: [], explanation: '“Went swimming” is the past simple of “go swimming”.' },
      4: { answer: 'take', alternatives: ['have'], explanation: 'After “going to” we use the infinitive: “take a boat trip”.' },
      5: { answer: 'that', alternatives: ['which'], explanation: '“That” links the photos to the description that follows.' },
      6: { answer: 'on', alternatives: [], explanation: 'We use “on” with a day: “on Monday”.' }
    }
  }
];

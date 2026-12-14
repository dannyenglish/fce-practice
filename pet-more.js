/* PET Reading papers — versions 4 and 5. */

PET_TESTS.test4 = [
  PP(1, {
    passage: `1. HOSTEL — Check-in after 3 pm. Please leave your room key at reception when you go out.

2. CINEMA — Tickets bought online are £2 cheaper. Show your booking email at the door.

3. LIBRARY — Computers must be booked in advance. Maximum session: one hour.

4. FOOTBALL MATCH — Saturday's game starts at 3 pm, not 2 pm. Gates open at 1:30.

5. To: Team — Practice moves to the sports centre on Thursday. Bring water and a ball. Coach Ali`,
    questions: [
      { id: 1, text: 'Notice 1 — What should guests do when they leave?', options: ['Pay at reception.', 'Leave their key at reception.', 'Clean their room.'], answer: 'B', explanation: 'The notice asks guests to leave their room key at reception when going out.' },
      { id: 2, text: 'Notice 2 — How can you save money?', options: ['Buy tickets online.', 'Go on Saturday.', 'Show a student card.'], answer: 'A', explanation: 'Online tickets are £2 cheaper; customers show the booking email at the door.' },
      { id: 3, text: 'Notice 3 — What must computer users do?', options: ['Bring their own laptop.', 'Book before they use a computer.', 'Pay after one hour.'], answer: 'B', explanation: 'Computers must be booked in advance; one hour is the maximum session.' },
      { id: 4, text: 'Notice 4 — When does the match begin?', options: ['At 1:30.', 'At 2 pm.', 'At 3 pm.'], answer: 'C', explanation: 'The game starts at 3 pm instead of 2; gates open at 1:30.' },
      { id: 5, text: 'Notice 5 — Where is practice on Thursday?', options: ['At the sports centre.', 'At the old field.', 'At the library.'], answer: 'A', explanation: 'Coach Ali says practice moves to the sports centre on Thursday.' }
    ]
  }),
  PP(2, {
    texts: [
      { label: 'A', title: 'Music room', body: 'Piano practice after school. Book a thirty-minute slot at the office.' },
      { label: 'B', title: 'News team', body: 'Write short articles for the school website. Meetings on Mondays.' },
      { label: 'C', title: 'Cooking club', body: 'Learn a new recipe every Wednesday. Bring an apron.' },
      { label: 'D', title: 'Cycling group', body: 'Saturday rides along the river. Bring a helmet and a water bottle.' },
      { label: 'E', title: 'Debate club', body: 'Discuss real-world topics in English every Tuesday after school.' },
      { label: 'F', title: 'Photography walk', body: 'Take photos around town on Sunday mornings. Phones are welcome.' },
      { label: 'G', title: 'First aid course', body: 'Learn basic help for injuries. One afternoon course, certificate given.' },
      { label: 'H', title: 'Board games club', body: 'Play games in the library on Friday lunchtimes. New members welcome.' }
    ],
    questions: [
      { id: 1, text: 'Nadia wants to speak more confidently in English.', answer: 'E', explanation: 'The debate club discusses topics in English every Tuesday.' },
      { id: 2, text: 'Jack has a phone and enjoys taking pictures.', answer: 'F', explanation: 'The photography walk explicitly welcomes phone cameras.' },
      { id: 3, text: 'Aisha wants to write about school events.', answer: 'B', explanation: 'The news team writes short articles for the school website.' },
      { id: 4, text: 'Harry owns a bike and is free on Saturday.', answer: 'D', explanation: 'The cycling group rides along the river on Saturdays.' },
      { id: 5, text: 'Zoe would like to learn something useful in one afternoon.', answer: 'G', explanation: 'The first aid course lasts one afternoon and gives a certificate.' }
    ]
  }),
  PP(3, {
    passage: `In a small town in the north, a restaurant has started giving food to people who cannot pay. The owner, Mustafa, says the idea came from his own childhood. “My family was poor,” he explains. “Sometimes a kind person gave us a meal. I remember that kindness.”

Every evening, the restaurant prepares about thirty extra portions. People can come in and ask for a “community meal” without explaining their situation. Volunteers serve the food at a separate table, so nobody feels embarrassed.

At first, some neighbours were worried. They thought the restaurant would lose money. Mustafa shows them the accounts every month: the extra food costs about £200, but regular customers have increased. “When people see what we do, they come here,” he says.

The restaurant also collects food that shops cannot sell. A local bakery gives bread at the end of each day, and a farm supplies vegetables that are too small for the supermarket. Nothing is wasted.

Mustafa now works with three other restaurants in the area. He hopes that one day every town will have somewhere where a person can eat with dignity, whatever their circumstances.`,
    questions: [
      { id: 1, text: 'Where did Mustafa get the idea?', options: ['From his own experience as a child.', 'From a television programme.', 'From a customer’s letter.'], answer: 'A', explanation: 'He says the idea came from his poor childhood and the kindness of others.' },
      { id: 2, text: 'How does the restaurant protect people’s privacy?', options: ['It closes early.', 'It serves meals at a separate table.', 'It asks for ID.'], answer: 'B', explanation: 'Volunteers serve the meals at a separate table so nobody feels embarrassed.' },
      { id: 3, text: 'What happened to the restaurant’s business?', options: ['It lost money and closed.', 'It became more popular.', 'It stopped serving normal meals.'], answer: 'B', explanation: 'Regular customers increased because people wanted to support what the restaurant does.' },
      { id: 4, text: 'Where does some of the food come from?', options: ['A school and a library.', 'A bakery and a farm.', 'A hospital and a market.'], answer: 'B', explanation: 'A local bakery gives bread and a farm supplies small vegetables.' },
      { id: 5, text: 'What does Mustafa hope for the future?', options: ['More restaurants in other towns.', 'Higher prices.', 'Fewer volunteers.'], answer: 'A', explanation: 'He works with three other restaurants and hopes every town will have somewhere like this.' }
    ]
  }),
  PP(4, {
    sentences: [
      { label: 'A', text: 'At the airport, she realised her passport was at home.' },
      { label: 'B', text: 'This meant she could not travel that day.' },
      { label: 'C', text: 'Her mother drove back to get it.' },
      { label: 'D', text: 'She had planned the trip for months.' },
      { label: 'E', text: 'They arrived just before the last flight.' },
      { label: 'F', text: 'The driver offered to wait for them.' }
    ],
    segments: [
      { text: 'Elena was going to visit her cousin in Spain. ' },
      { gap: 1 },
      { text: ' She woke up early and took a taxi to the airport.\n\n' },
      { gap: 2 },
      { text: ' She searched her bag twice, but it was not there.\n\n' },
      { gap: 3 },
      { text: ' Luckily, the taxi driver offered to wait while she went back.\n\n' },
      { gap: 4 },
      { text: ' Two hours later, they were at the airport again. The airline staff were very helpful and put her on the next plane.\n\n' },
      { gap: 5 },
      { text: ' Elena says she will never forget that day — or the kindness of the taxi driver.' }
    ],
    gaps: {
      1: { answer: 'D', explanation: 'This background sentence explains why the trip mattered to her.' },
      2: { answer: 'A', explanation: 'At the airport she discovers the passport is missing.' },
      3: { answer: 'C', explanation: 'Her mother fetches the passport, which explains why the taxi driver could wait.' },
      4: { answer: 'E', explanation: 'They got back just before the last flight, before the airline rebooked her.' },
      5: { answer: 'F', explanation: 'The driver’s kindness is recalled at the end; B is the extra sentence because she did travel that day.' }
    }
  }),
  PP(5, {
    segments: [
      { text: 'Public transport in our city has ' },
      { gap: 1 },
      { text: ' a lot recently. Last year the council ' },
      { gap: 2 },
      { text: ' new buses and made the timetable simpler. ' },
      { gap: 3 },
      { text: ' people used the buses last month than in the previous year.\n\nThere is still room to ' },
      { gap: 4 },
      { text: ' improvements. Some bus stops do not have seats, ' },
      { gap: 5 },
      { text: ' can be uncomfortable in bad weather. The council says it will ' },
      { gap: 6 },
      { text: ' these problems next year.' }
    ],
    gaps: {
      1: { options: ['improve', 'improved', 'improves', 'improving'], answer: 'B', explanation: '“Has improved” requires the past participle after the auxiliary “has”.' },
      2: { options: ['buy', 'bought', 'buys', 'buying'], answer: 'B', explanation: '“Last year” signals the past simple “bought”.' },
      3: { options: ['More', 'Much', 'Many', 'Most'], answer: 'A', explanation: 'The comparative “More people … than” is needed.' },
      4: { options: ['do', 'make', 'take', 'give'], answer: 'B', explanation: '“Make improvements” is the correct collocation.' },
      5: { options: ['which', 'who', 'what', 'that'], answer: 'A', explanation: 'A non-defining relative clause uses “which” to refer to the bus stops.' },
      6: { options: ['solve', 'answer', 'do', 'close'], answer: 'A', explanation: '“Solve problems” is the natural verb–noun partnership.' }
    }
  }),
  PP(6, {
    segments: [
      { text: 'Last weekend I visited my grandmother ' },
      { gap: 1 },
      { text: ' the countryside. She lives in a small village ' },
      { gap: 2 },
      { text: ' about two hundred people. On Saturday we ' },
      { gap: 3 },
      { text: ' a walk along the river. The weather was ' },
      { gap: 4 },
      { text: ' than we expected, so we stopped for tea.\n\nI asked her ' },
      { gap: 5 },
      { text: ' she had always lived there. “No,” she said. “I moved here when I was twenty.” I ' },
      { gap: 6 },
      { text: ' never heard that story before.' }
    ],
    gaps: {
      1: { answer: 'in', alternatives: [], explanation: 'A location in the countryside takes the preposition “in”.' },
      2: { answer: 'with', alternatives: ['of'], explanation: '“A village with about two hundred people” describes what it has.' },
      3: { answer: 'took', alternatives: ['had'], explanation: '“Take a walk” is the fixed expression; past tense is required.' },
      4: { answer: 'colder', alternatives: ['worse', 'nicer'], explanation: 'The comparative is needed before “than”; “colder” fits the context of stopping for tea.' },
      5: { answer: 'if', alternatives: ['whether'], explanation: '“Asked her if/whether …” introduces an indirect question.' },
      6: { answer: 'had', alternatives: [], explanation: '“Had never heard” is the past perfect for an earlier experience.' }
    }
  })
];

PET_TESTS.test5 = [
  PP(1, {
    passage: `1. ZOO — The elephant house is closed today. All other areas are open as usual.

2. SWIMMING — Children under eight must be accompanied by an adult at all times.

3. LOST PROPERTY — Found: black umbrella and blue scarf. Ask at the main office.

4. BAKERY — Fresh bread at 8 am. On Sundays we close at 2 pm.

5. To: Sam — Your train is at 6:20 from platform 7. I can't drive you, so take a bus. Mum`,
    questions: [
      { id: 1, text: 'Notice 1 — What is closed?', options: ['The whole zoo.', 'The elephant house.', 'The café.'], answer: 'B', explanation: 'Only the elephant house is closed; other areas are open.' },
      { id: 2, text: 'Notice 2 — Who must be with young children?', options: ['A teacher.', 'An adult.', 'A doctor.'], answer: 'B', explanation: 'Children under eight must be accompanied by an adult at all times.' },
      { id: 3, text: 'Notice 3 — What should you do to get your scarf back?', options: ['Ask at the main office.', 'Call the zoo.', 'Wait at the entrance.'], answer: 'A', explanation: 'Lost property items can be collected by asking at the main office.' },
      { id: 4, text: 'Notice 4 — When does the bakery close on Sunday?', options: ['At 8 am.', 'At 2 pm.', 'At 6 pm.'], answer: 'B', explanation: 'On Sundays the bakery closes at 2 pm; 8 am is when fresh bread arrives.' },
      { id: 5, text: 'Notice 5 — How will Sam travel?', options: ['By car.', 'By train and bus.', 'By bike.'], answer: 'B', explanation: 'His mother says he has a train and cannot drive him, so he should take a bus to the station.' }
    ]
  }),
  PP(2, {
    texts: [
      { label: 'A', title: 'Pottery class', body: 'Make cups and bowls from clay. Friday evenings, all materials included.' },
      { label: 'B', title: 'Walking group', body: 'Easy walks in the hills every Sunday morning. Transport from the station.' },
      { label: 'C', title: 'Computer club', body: 'Learn to design a simple website. Thursdays, beginners welcome.' },
      { label: 'D', title: 'Spanish lessons', body: 'Small classes on Tuesday and Friday. Practice conversations with a teacher.' },
      { label: 'E', title: 'Gardening group', body: 'Help look after the community garden on Wednesday afternoons.' },
      { label: 'F', title: 'Chess club', body: 'Free to join. Games and tournaments every Monday after school.' },
      { label: 'G', title: 'Volunteer team', body: 'Deliver books to elderly people in town on Saturday mornings.' },
      { label: 'H', title: 'Kayaking', body: 'Lessons at the lake in summer. Safety equipment provided.' }
    ],
    questions: [
      { id: 1, text: 'Marta would like to make something with her hands.', answer: 'A', explanation: 'The pottery class makes cups and bowls from clay.' },
      { id: 2, text: 'David wants to help other people on Saturday mornings.', answer: 'G', explanation: 'The volunteer team delivers books to elderly people on Saturday mornings.' },
      { id: 3, text: 'Emily wants to build a website for a school project.', answer: 'C', explanation: 'The computer club teaches website design and welcomes beginners.' },
      { id: 4, text: 'Rafael needs to practise speaking a foreign language.', answer: 'D', explanation: 'Spanish lessons include conversation practice with a teacher.' },
      { id: 5, text: 'Grace is looking for an outdoor activity with equipment provided.', answer: 'H', explanation: 'Kayaking lessons at the lake include safety equipment.' }
    ]
  }),
  PP(3, {
    passage: `Every morning, hundreds of pupils in our town walk to school. A recent survey found that children who walk to school are more alert in class than those who travel by car. The head teacher of Park School, Sarah Green, decided to find out why.

Her results were surprising. The walk itself was not the only reason. Children who walked usually left home earlier and arrived with time to talk to friends before lessons. Those who came by car often arrived stressed, because the roads were busy.

Ms Green introduced “Walking Wednesdays”. On that day, parents and children walk together in groups along safe routes. Volunteers stand at busy roads to help. After six months, the school recorded fewer late arrivals and fewer disagreements in the playground.

Not everyone was convinced at first. Some parents were worried about safety and about bad weather. The school answered these concerns by organising a meeting with the local police and by providing bright jackets for the walkers.

The scheme has now spread to four other schools. Ms Green says the biggest change is social: “Children know each other better, and they arrive ready to learn. It costs nothing and it works.”`,
    questions: [
      { id: 1, text: 'What did the survey find?', options: ['Walking children were more alert in class.', 'Car travel was faster.', 'Children preferred buses.'], answer: 'A', explanation: 'The survey found that children who walk are more alert in class than those travelling by car.' },
      { id: 2, text: 'What was an unexpected reason for the difference?', options: ['The distance to school.', 'The extra social time before lessons.', 'The price of fuel.'], answer: 'B', explanation: 'Walkers left earlier and had time to talk to friends; car passengers often arrived stressed.' },
      { id: 3, text: 'What happens on Walking Wednesdays?', options: ['Lessons start later.', 'Groups walk with volunteers helping at roads.', 'Parents drive pupils to school.'], answer: 'B', explanation: 'Parents and children walk in groups, with volunteers at busy roads.' },
      { id: 4, text: 'How did the school address parents’ worries?', options: ['It cancelled the scheme.', 'It met the police and gave out bright jackets.', 'It bought more cars.'], answer: 'B', explanation: 'A meeting with local police and bright jackets answered safety and weather concerns.' },
      { id: 5, text: 'What does Ms Green see as the biggest benefit?', options: ['Saving money on buses.', 'Better weight and health.', 'Social contact and readiness to learn.'], answer: 'C', explanation: 'She says children know each other better and arrive ready to learn.' }
    ]
  }),
  PP(4, {
    sentences: [
      { label: 'A', text: 'She decided to enter a photography competition.' },
      { label: 'B', text: 'The theme was “my neighbourhood”.' },
      { label: 'C', text: 'At first, she photographed only famous buildings.' },
      { label: 'D', text: 'Then she noticed the people who used the streets every day.' },
      { label: 'E', text: 'Her winning photo shows a street cleaner at sunrise.' },
      { label: 'F', text: 'She had never won anything before.' }
    ],
    segments: [
      { text: 'Amira got a camera for her thirteenth birthday. ' },
      { gap: 1 },
      { text: ' She spent every weekend taking pictures in the city centre.\n\n' },
      { gap: 2 },
      { text: ' The results were good, but they looked like everyone else’s photos.\n\n' },
      { gap: 3 },
      { text: ' She began to photograph shopkeepers, bus drivers and children playing.\n\n' },
      { gap: 4 },
      { text: ' It was taken on a cold morning in November, before most people were awake.\n\nWhen the judges announced the winner, Amira was speechless. ' },
      { gap: 5 },
      { text: ' Now she says that the best photos tell you something about a place — and the people in it.' }
    ],
    gaps: {
      1: { answer: 'A', explanation: 'Owning a camera leads to the decision to enter a competition.' },
      2: { answer: 'C', explanation: 'Her early photos were of famous buildings; the next sentence says they looked ordinary.' },
      3: { answer: 'D', explanation: 'A shift from buildings to people; “then” signals the change.' },
      4: { answer: 'E', explanation: 'The winning photo is described; the following sentence gives its time and setting.' },
      5: { answer: 'F', explanation: 'Her surprise at winning; B is the extra sentence because the theme is not discussed.' }
    }
  }),
  PP(5, {
    segments: [
      { text: 'Last summer I had a Saturday job ' },
      { gap: 1 },
      { text: ' a small bookshop. The owner, Mr Reed, asked me ' },
      { gap: 2 },
      { text: ' the shelves tidy and help customers. I was ' },
      { gap: 3 },
      { text: ' nervous ' },
      { gap: 4 },
      { text: ' I first started, but he was very patient.\n\nBy the end of the summer, I could recommend books ' },
      { gap: 5 },
      { text: ' customers and use the till. I earned £40 ' },
      { gap: 6 },
      { text: ' week, which I spent on a new bicycle.' }
    ],
    gaps: {
      1: { options: ['in', 'at', 'on', 'to'], answer: 'A', explanation: 'A job “in” a shop is the usual expression.' },
      2: { options: ['keep', 'kept', 'to keep', 'keeping'], answer: 'C', explanation: '“Asked me to keep” uses the infinitive after “asked”.' },
      3: { options: ['a little', 'a few', 'many', 'few'], answer: 'A', explanation: '“A little nervous” uses the uncountable expression before an adjective.' },
      4: { options: ['when', 'while', 'where', 'which'], answer: 'A', explanation: '“When I first started” refers to a point in time.' },
      5: { options: ['to', 'for', 'with', 'about'], answer: 'A', explanation: 'You recommend something “to” someone.' },
      6: { options: ['in', 'on', 'each', 'at'], answer: 'C', explanation: '“Each week” expresses the rate of pay. The other prepositions do not describe how often he was paid.' }
    }
  }),
  PP(6, {
    segments: [
      { text: 'Our new neighbour, Mrs Ali, is over seventy but she still works ' },
      { gap: 1 },
      { text: ' a volunteer at the local hospital. Every Tuesday she visits patients ' },
      { gap: 2 },
      { text: ' no family nearby. She says ' },
      { gap: 3 },
      { text: ' is important to feel useful.\n\nLast month she taught me ' },
      { gap: 4 },
      { text: ' to make her special rice dish. I had never cooked rice ' },
      { gap: 5 },
      { text: ' then. Now I make it every week. She laughs and says I am ' },
      { gap: 6 },
      { text: ' best student.' }
    ],
    gaps: {
      1: { answer: 'as', alternatives: [], explanation: '“Works as a volunteer” states her role.' },
      2: { answer: 'with', alternatives: ['who have'], explanation: 'Patients “with no family nearby” are described by the prepositional phrase.' },
      3: { answer: 'it', alternatives: [], explanation: '“It is important to …” uses the dummy subject “it”.' },
      4: { answer: 'how', alternatives: [], explanation: '“Taught me how to make” introduces the method.' },
      5: { answer: 'before', alternatives: [], explanation: '“Never … before” is the standard pairing with the past perfect.' },
      6: { answer: 'her', alternatives: [], explanation: 'A possessive is needed: “her best student”.' }
    }
  })
];

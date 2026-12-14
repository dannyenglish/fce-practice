/* PET Reading papers — versions 2 and 3. */

PET_TESTS.test2 = [
  PP(1, {
    passage: `1. CITY MUSEUM — Open Tuesday to Sunday, 10 am–5 pm. Closed Mondays. Adults £8, students £4.

2. TRAIN — The 9:15 service to Leeds will leave from platform 4, not platform 2.

3. PARK — Dogs must be kept on a lead. Please take your rubbish home with you.

4. SWIMMING POOL — The pool will close at 6 pm today for cleaning. It reopens tomorrow at 7 am.

5. SALE — All jackets half price until Saturday. No refunds on sale items.`,
    questions: [
      { id: 1, text: 'Notice 1 — When is the museum open?', options: ['Every day.', 'Tuesday to Sunday.', 'Only on Monday.'], answer: 'B', explanation: 'It is open Tuesday to Sunday and closed on Mondays.' },
      { id: 2, text: 'Notice 2 — What has changed?', options: ['The departure time.', 'The platform.', 'The destination.'], answer: 'B', explanation: 'The train still leaves at 9:15 for Leeds, but from platform 4 instead of platform 2.' },
      { id: 3, text: 'Notice 3 — What must dog owners do?', options: ['Keep their dogs on a lead.', 'Take their dogs home.', 'Pay a fine.'], answer: 'A', explanation: 'The notice says dogs must be kept on a lead; the rubbish rule is separate.' },
      { id: 4, text: 'Notice 4 — Why does the pool close early today?', options: ['For a swimming competition.', 'For cleaning.', 'For repairs.'], answer: 'B', explanation: 'It closes at 6 pm “for cleaning” and reopens the next morning.' },
      { id: 5, text: 'Notice 5 — What is true about the sale?', options: ['Jackets are cheaper.', 'Delivery is free.', 'You can return jackets.'], answer: 'A', explanation: 'Jackets are half price; the notice also says there are no refunds on sale items.' }
    ]
  }),
  PP(2, {
    texts: [
      { label: 'A', title: 'City gym', body: 'Weights and exercise classes. Open from 6 am to 10 pm. Monthly membership required.' },
      { label: 'B', title: 'Riverside cinema', body: 'New films every Friday. Student tickets cost just £5 with a valid card.' },
      { label: 'C', title: 'City museum', body: 'Free entry for everyone. Guided tours available at weekends.' },
      { label: 'D', title: 'Beach café', body: 'By the sea, open during the summer months. Fresh fish and cold drinks.' },
      { label: 'E', title: 'Farm shop', body: 'Sells fruit and vegetables grown nearby. Open Thursday to Sunday.' },
      { label: 'F', title: 'Language school', body: 'Four-week English courses in small groups. Students can stay with a local family.' },
      { label: 'G', title: 'Bike hire', body: 'Rent a bike by the hour or by the day. Helmets are free. Next to the station.' },
      { label: 'H', title: 'Concert hall', body: 'Classical concerts on Saturday evenings. Tickets from £10.' }
    ],
    questions: [
      { id: 1, text: 'Omar wants to learn English while living with a family.', answer: 'F', explanation: 'The language school offers homestay with a local family.' },
      { id: 2, text: 'Priya would like a cheap cinema ticket.', answer: 'B', explanation: 'Student tickets at the Riverside cinema cost £5.' },
      { id: 3, text: 'Lucy wants to visit somewhere free at the weekend.', answer: 'C', explanation: 'The city museum has free entry and weekend guided tours.' },
      { id: 4, text: 'James wants to cycle but has no helmet.', answer: 'G', explanation: 'The bike hire shop provides helmets free of charge.' },
      { id: 5, text: 'Emma wants to buy local food on Sunday.', answer: 'E', explanation: 'The farm shop sells locally grown produce and is open Thursday to Sunday.' }
    ]
  }),
  PP(3, {
    passage: `Three years ago, Aisha put a wooden box outside her front door. Inside were about twenty books, and a sign that said: “Take a book, leave a book.” She hoped that her neighbours would use it. She never expected the idea to travel so far.

The first week was slow. A few children took the picture books, and someone left a cookery book. Then a local newspaper wrote a short article about the box. Within a month, there were little free libraries in six streets nearby.

Aisha says the best part is watching people stop and look. “Some readers take two books and leave three,” she says. “They leave notes inside as well. One child wrote that the box was her favourite place in the street.”

Not everything has been easy. In the first winter, the box was damaged by rain, so Aisha's husband built a new one with a better roof. Some people worried that books would be stolen, but that has rarely happened. “If someone takes a book and never returns it, that is fine,” Aisha says. “Reading is more important than the book.”

There are now more than forty small libraries in the town. Aisha still fills her own box every weekend, and she knows many of the people who visit it by name.`,
    questions: [
      { id: 1, text: 'What did Aisha put outside her door?', options: ['A box of books.', 'A newspaper article.', 'A wooden sign.'], answer: 'A', explanation: 'She put a wooden box containing about twenty books outside her front door.' },
      { id: 2, text: 'What happened after the newspaper article?', options: ['People stopped using the box.', 'More boxes appeared nearby.', 'The box was damaged.'], answer: 'B', explanation: 'Within a month there were little free libraries in six nearby streets.' },
      { id: 3, text: 'What does Aisha enjoy most?', options: ['Selling books to neighbours.', 'Watching people use the box.', 'Writing notes in books.'], answer: 'B', explanation: 'She says the best part is watching people stop and look.' },
      { id: 4, text: 'Why was a new box built?', options: ['It was stolen.', 'It was too small.', 'Rain had damaged it.'], answer: 'C', explanation: 'In the first winter the box was damaged by rain, so her husband built a better one.' },
      { id: 5, text: 'What is Aisha’s attitude to missing books?', options: ['She is relaxed about it.', 'She is angry about it.', 'She wants them returned at once.'], answer: 'A', explanation: 'She says that if someone takes a book and never returns it, that is fine because reading matters more.' }
    ]
  }),
  PP(4, {
    sentences: [
      { label: 'A', text: 'He had never cooked anything more difficult than pasta.' },
      { label: 'B', text: 'So he decided to learn one dish properly.' },
      { label: 'C', text: 'The first attempt was not a success.' },
      { label: 'D', text: 'Now he cooks dinner for his family every Sunday.' },
      { label: 'E', text: 'His sister offered to help him in the kitchen.' },
      { label: 'F', text: 'This gave him confidence to try other recipes.' }
    ],
    segments: [
      { text: 'When Leo moved into his own flat, he realised that he needed to cook. ' },
      { gap: 1 },
      { text: ' He watched videos online and bought fresh ingredients.\n\n' },
      { gap: 2 },
      { text: ' The sauce was too salty and the vegetables were still hard. Leo was disappointed, but he did not give up.\n\n' },
      { gap: 3 },
      { text: ' She showed him how to cut vegetables safely and how to check the timing. By the third attempt, the meal looked and tasted much better.\n\n' },
      { gap: 4 },
      { text: ' His favourite is a simple chicken dish with rice.\n\nLeo says cooking is not difficult if you practise. ' },
      { gap: 5 },
      { text: ' “Start with one recipe and repeat it,” he advises.' }
    ],
    gaps: {
      1: { answer: 'B', explanation: 'The decision to learn one dish follows the statement that he needed to cook.' },
      2: { answer: 'C', explanation: 'The next sentence describes a failed first attempt — too salty, vegetables hard.' },
      3: { answer: 'E', explanation: '“She” refers to his sister, who then shows him what to do.' },
      4: { answer: 'D', explanation: 'This shows the result of his practice before his favourite dish is named.' },
      5: { answer: 'F', explanation: 'Success gave him confidence; A is the extra sentence because he had already moved beyond pasta.' }
    }
  }),
  PP(5, {
    segments: [
      { text: 'Our sports day takes place ' },
      { gap: 1 },
      { text: ' the last Friday of June. Everyone in the school takes part, ' },
      { gap: 2 },
      { text: ' they are good at sport or not.\n\nThe most popular event is the relay race. Each team has four students and ' },
      { gap: 3 },
      { text: ' must pass a baton to the next runner. Teachers usually win the egg-and-spoon race, ' },
      { gap: 4 },
      { text: ' makes the students laugh.\n\nAfter the races, there is a picnic ' },
      { gap: 5 },
      { text: ' the school field. Parents bring food and ' },
      { gap: 6 },
      { text: ' the afternoon together.' }
    ],
    gaps: {
      1: { options: ['in', 'on', 'at', 'by'], answer: 'B', explanation: 'Use “on” before a day or date: “on the last Friday of June”.' },
      2: { options: ['if', 'although', 'whether', 'unless'], answer: 'C', explanation: '“Whether … or not” is the fixed structure here.' },
      3: { options: ['they', 'we', 'he', 'it'], answer: 'D', explanation: '“It” refers to each team: “it must pass a baton”.' },
      4: { options: ['which', 'who', 'what', 'that'], answer: 'A', explanation: 'A non-defining relative clause referring back to the whole race uses “which”.' },
      5: { options: ['in', 'at', 'on', 'under'], answer: 'C', explanation: 'A picnic happens “on” the field.' },
      6: { options: ['spend', 'take', 'make', 'give'], answer: 'A', explanation: '“Spend the afternoon” is the correct verb for time.' }
    }
  }),
  PP(6, {
    segments: [
      { text: 'The rainforests are home to ' },
      { gap: 1 },
      { text: ' of the world’s animals and plants. However, large areas are cut down every year ' },
      { gap: 2 },
      { text: ' farmers need more land.\n\nMany people think ' },
      { gap: 3 },
      { text: ' we should protect these forests. One way is to buy products made from wood that comes ' },
      { gap: 4 },
      { text: ' managed forests. Small actions help too: using ' },
      { gap: 5 },
      { text: ' paper and recycling cans can ' },
      { gap: 6 },
      { text: ' a real difference.' }
    ],
    gaps: {
      1: { answer: 'millions', alternatives: ['millions'], explanation: 'The phrase “millions of” is used before a plural noun.' },
      2: { answer: 'because', alternatives: ['as', 'since'], explanation: 'A reason is needed: forests are cut down because farmers need land.' },
      3: { answer: 'that', alternatives: [], explanation: '“Think that …” introduces the reported clause.' },
      4: { answer: 'from', alternatives: [], explanation: '“Comes from” states the origin of the wood.' },
      5: { answer: 'less', alternatives: ['recycled'], explanation: 'Using less paper reduces demand for new trees.' },
      6: { answer: 'make', alternatives: [], explanation: '“Make a difference” is the fixed expression.' }
    }
  })
];

PET_TESTS.test3 = [
  PP(1, {
    passage: `1. AIRPORT — Passengers for flight BA412 must go to gate 18 immediately. Boarding closes in ten minutes.

2. BOOKSHOP — Buy two books, get one free. Offer ends Sunday. Students get 10% off all year.

3. GYM — From Monday, the gym opens at 6 am instead of 7 am. Evening classes are unchanged.

4. RESTAURANT — We are closed for lunch today. Dinner is served from 6 pm. Book a table online.

5. To: Nick — The meeting is at 4, not 3. Room 12, same building. Bring your notes. Leila`,
    questions: [
      { id: 1, text: 'Notice 1 — What should passengers do?', options: ['Wait at gate 10.', 'Go to gate 18 now.', 'Change their flight.'], answer: 'B', explanation: 'They “must go to gate 18 immediately”; boarding closes in ten minutes.' },
      { id: 2, text: 'Notice 2 — How can a student save money?', options: ['Get 10% off.', 'Buy one book and get one free.', 'Wait until Sunday.'], answer: 'A', explanation: 'Students receive a 10% discount all year; the two-for-one offer ends Sunday.' },
      { id: 3, text: 'Notice 3 — What is changing at the gym?', options: ['It closes earlier.', 'It opens earlier.', 'Evening classes move.'], answer: 'B', explanation: 'It will open at 6 am instead of 7; evening classes are unchanged.' },
      { id: 4, text: 'Notice 4 — When can you eat at the restaurant today?', options: ['At lunchtime.', 'Only in the evening.', 'All day.'], answer: 'B', explanation: 'It is closed for lunch, with dinner served from 6 pm.' },
      { id: 5, text: 'Notice 5 — What has Leila changed?', options: ['The room.', 'The building.', 'The meeting time.'], answer: 'C', explanation: 'The meeting is at 4, not 3; the room and building stay the same.' }
    ]
  }),
  PP(2, {
    texts: [
      { label: 'A', title: 'School radio', body: 'Students record short programmes after school on Tuesdays. No experience needed.' },
      { label: 'B', title: 'Running club', body: 'Meet in the park at 7 am on Wednesdays. All speeds welcome.' },
      { label: 'C', title: 'Art room', body: 'Open at lunchtime for painting and drawing. Bring your own ideas.' },
      { label: 'D', title: 'Homework club', body: 'Teachers help with difficult questions in the library after school.' },
      { label: 'E', title: 'Dance group', body: 'Friday afternoon practice in the main hall. Beginners should come early.' },
      { label: 'F', title: 'Science club', body: 'Saturday experiments in the lab. Wear old clothes.' },
      { label: 'G', title: 'School garden', body: 'Water the plants on Monday and Thursday after school.' },
      { label: 'H', title: 'Film society', body: 'Watch and discuss a film every Thursday evening in Room 5.' }
    ],
    questions: [
      { id: 1, text: 'Ravi wants help with difficult school work.', answer: 'D', explanation: 'The homework club offers teacher support after school.' },
      { id: 2, text: 'Sophie enjoys talking about films with friends.', answer: 'H', explanation: 'The film society watches and discusses a film every Thursday.' },
      { id: 3, text: 'Ben is free early on Wednesday mornings.', answer: 'B', explanation: 'The running club meets at 7 am on Wednesdays.' },
      { id: 4, text: 'Mina likes making things but has no equipment.', answer: 'C', explanation: 'The art room is open at lunchtime and only asks students to bring ideas.' },
      { id: 5, text: 'Tom is free on Saturday and does not mind getting dirty.', answer: 'F', explanation: 'Science club experiments happen on Saturday and old clothes are advised.' }
    ]
  }),
  PP(3, {
    passage: `Fifteen-year-old Noor has made three short films, all on her phone. Her first film was made for a school project and lasted only two minutes. “I thought filmmaking needed expensive cameras,” she says. “Then I realised that a good story matters more.”

Noor writes her scripts in a notebook. She starts with a question: what does the main character want? Everything else comes from that. Her latest film is about a boy who loses his dog in a busy market. She filmed it over two weekends in the streets near her home.

Her friends appear in the films, and sometimes her younger brother plays an important part. “He is a natural actor,” Noor laughs. The biggest problem was sound. Traffic made the dialogue difficult to hear, so she asked her neighbours to keep their windows closed while she filmed.

The film was entered in a local competition and won first prize. Noor received a camera as the award, but she still uses her phone for most scenes. “It is always with me,” she explains. “And nobody feels nervous when you point a phone at them.”

She now helps other students make their own films at a weekend club. Her advice is simple: write something you care about, keep it short, and do not wait for perfect equipment.`,
    questions: [
      { id: 1, text: 'What did Noor learn from her first film?', options: ['Cameras are too expensive.', 'A good story is more important than equipment.', 'Films must be short.'], answer: 'B', explanation: 'She says she realised that “a good story matters more” than expensive cameras.' },
      { id: 2, text: 'How does Noor begin a script?', options: ['With a question about the character.', 'With a list of locations.', 'With the final scene.'], answer: 'A', explanation: 'She starts with the question of what the main character wants.' },
      { id: 3, text: 'What was the main difficulty while filming?', options: ['The weather.', 'Noise from traffic.', 'Her brother was busy.'], answer: 'B', explanation: 'Traffic made the dialogue hard to hear.' },
      { id: 4, text: 'Why does she still use her phone?', options: ['The camera was broken.', 'It is always available and people relax.', 'Her teacher told her to.'], answer: 'B', explanation: 'She says it is always with her and people do not feel nervous.' },
      { id: 5, text: 'What does Noor advise young filmmakers to do?', options: ['Wait for better equipment.', 'Make films about things they care about.', 'Ask neighbours to act.'], answer: 'B', explanation: 'Her advice is to write about something you care about, keep it short and not wait for perfect equipment.' }
    ]
  }),
  PP(4, {
    sentences: [
      { label: 'A', text: 'Everyone in the family kept the secret.' },
      { label: 'B', text: 'She thought they had forgotten her birthday.' },
      { label: 'C', text: 'This was the first surprise of the evening.' },
      { label: 'D', text: 'In the end, she said it was the best birthday ever.' },
      { label: 'E', text: 'Nobody had remembered to buy a cake.' },
      { label: 'F', text: 'Then the lights went on and twenty people shouted.' }
    ],
    segments: [
      { text: 'When Sara came home on Friday, the house was completely dark. ' },
      { gap: 1 },
      { text: ' She opened the front door slowly and walked into the hallway.\n\n' },
      { gap: 2 },
      { text: ' Her cousins, her grandparents and her oldest friend were all standing there.\n\n' },
      { gap: 3 },
      { text: ' Her brother had organised the party for weeks. He had told her they were going to a quiet restaurant instead.\n\n' },
      { gap: 4 },
      { text: ' They ate, danced and played games until late.\n\nThe next morning, Sara said she had suspected nothing at all. ' },
      { gap: 5 },
      { text: ' She has already started planning a surprise for her brother’s birthday.' }
    ],
    gaps: {
      1: { answer: 'B', explanation: 'Seeing the dark house makes her think nobody remembered her birthday.' },
      2: { answer: 'F', explanation: 'The lights go on and people shout — this reveals the party.' },
      3: { answer: 'C', explanation: '“This” refers to the shouted surprise; more details follow afterwards.' },
      4: { answer: 'A', explanation: 'The family keeping the secret explains how the surprise succeeded.' },
      5: { answer: 'D', explanation: 'Her final judgement about the birthday; E is the extra sentence.' }
    }
  }),
  PP(5, {
    segments: [
      { text: 'My favourite place is a small park ' },
      { gap: 1 },
      { text: ' the centre of town. It is not as big ' },
      { gap: 2 },
      { text: ' the city park, but it is much quieter.\n\nThere are benches ' },
      { gap: 3 },
      { text: ' the trees, and a fountain in the middle. People sit there ' },
      { gap: 4 },
      { text: ' lunch or read a book. Last year the council ' },
      { gap: 5 },
      { text: ' new trees and repaired the paths. Since then, more families ' },
      { gap: 6 },
      { text: ' started to visit.' }
    ],
    gaps: {
      1: { options: ['in', 'on', 'at', 'to'], answer: 'A', explanation: 'A park is “in” the centre of town.' },
      2: { options: ['as', 'than', 'then', 'like'], answer: 'A', explanation: 'The structure “as big as” is used for equal comparison.' },
      3: { options: ['between', 'among', 'under', 'across'], answer: 'C', explanation: 'Benches are typically “under” the trees in a park.' },
      4: { options: ['at', 'in', 'on', 'during'], answer: 'A', explanation: '“At lunch” is the fixed expression for the meal time.' },
      5: { options: ['plant', 'planted', 'plants', 'planting'], answer: 'B', explanation: 'The past tense is needed after “Last year”.' },
      6: { options: ['have', 'has', 'had', 'are'], answer: 'A', explanation: '“Since then” signals the present perfect: “more families have started”.' }
    }
  }),
  PP(6, {
    segments: [
      { text: 'Many teenagers today spend too much time ' },
      { gap: 1 },
      { text: ' inside. Doctors say that we ' },
      { gap: 2 },
      { text: ' all do some exercise every day. You do not ' },
      { gap: 3 },
      { text: ' to go to a gym. Walking ' },
      { gap: 4 },
      { text: ' school is enough for many people.\n\nIt is also important ' },
      { gap: 5 },
      { text: ' sleep well. If you use a phone late at night, you ' },
      { gap: 6 },
      { text: ' find it difficult to get up in the morning.' }
    ],
    gaps: {
      1: { answer: 'sitting', alternatives: ['staying'], explanation: 'After “spend time”, the -ing form is used: “spend time sitting inside”.' },
      2: { answer: 'should', alternatives: ['must'], explanation: '“Should” gives advice; “must” is also possible but stronger.' },
      3: { answer: 'have', alternatives: [], explanation: '“Do not have to” means it is not necessary.' },
      4: { answer: 'to', alternatives: [], explanation: '“Walking to school” states the destination.' },
      5: { answer: 'to', alternatives: [], explanation: 'The structure is “it is important to do something”.' },
      6: { answer: 'will', alternatives: ['may'], explanation: 'A first conditional result uses “will” after the if-clause.' }
    }
  })
];

/* Additional full papers for Tests 4–5. */

TESTS.test4 = [
  P(1, {
    segments: [
      { text: 'Sleep is not simply a period of rest. During the night, the brain continues to work, sorting information and ' }, { gap: 1 },
      { text: ' connections between ideas. This may explain why a good night’s sleep often leads to a ' }, { gap: 2 },
      { text: ' solution in the morning.\n\nCreativity depends on being able to combine ideas in new ways. When we are awake, we tend to think ' }, { gap: 3 },
      { text: ', following familiar paths. Sleep allows the mind to make more ' }, { gap: 4 },
      { text: ' links.\n\nHowever, not all sleep is equally useful. Deep sleep appears to be especially important for ' }, { gap: 5 },
      { text: ' memory, while lighter sleep may help with emotional problems. People who sleep badly often report feeling less ' }, { gap: 6 },
      { text: '.\n\nThe practical message is simple: if you are stuck on a problem, don’t work late into the night. Go to bed, and let your brain ' }, { gap: 7 },
      { text: ' on it. You may wake up with a clearer ' }, { gap: 8 },
      { text: '.' }
    ],
    gaps: {
      1: { options: ['forming', 'taking', 'making', 'building'], answer: 'C', explanation: '“Make connections” is the standard collocation.' },
      2: { options: ['worse', 'better', 'slower', 'smaller'], answer: 'B', explanation: 'A good night’s sleep is linked to a better solution.' },
      3: { options: ['slowly', 'hardly', 'nearly', 'logically'], answer: 'D', explanation: 'When awake we tend to think logically, following familiar paths.' },
      4: { options: ['creative', 'literal', 'careful', 'analytical'], answer: 'A', explanation: 'Sleep allows more creative links, in contrast to logical waking thought.' },
      5: { options: ['keeping', 'holding', 'saving', 'storing'], answer: 'D', explanation: '“Store memory” is the natural verb + noun pair here.' },
      6: { options: ['confident', 'careful', 'curious', 'certain'], answer: 'A', explanation: 'Poor sleep often reduces confidence in one’s work.' },
      7: { options: ['rely', 'depend', 'work', 'reflect'], answer: 'C', explanation: '“Work on something” means to keep thinking about it.' },
      8: { options: ['head', 'mind', 'brain', 'thought'], answer: 'B', explanation: '“A clearer mind” is the fixed expression.' }
    }
  }),

  P(2, {
    segments: [
      { text: 'Public transport works best ' }, { gap: 1 },
      { text: ' it is reliable. If a bus arrives at the same time every day, people plan their journeys around it. ' }, { gap: 2 },
      { text: ' services are irregular, commuters lose trust.\n\nMany cities have introduced smart cards, ' }, { gap: 3 },
      { text: ' allow passengers to pay quickly. Others have made buses free ' }, { gap: 4 },
      { text: ' short distances. These measures can increase the number of people ' }, { gap: 5 },
      { text: ' use public transport.\n\nThere is also an environmental argument. A full bus produces far less pollution per person ' }, { gap: 6 },
      { text: ' a car. ' }, { gap: 7 },
      { text: ' this reason, local governments often invest in better networks.\n\nOf course, transport must be safe as well ' }, { gap: 8 },
      { text: ' convenient. Without both, people will continue to drive.' }
    ],
    gaps: {
      1: { answer: 'when', alternatives: ['if'], explanation: 'A time conjunction introduces the condition “it is reliable”.' },
      2: { answer: 'if', alternatives: ['when'], explanation: '“If services are irregular” introduces the contrasting condition.' },
      3: { answer: 'which', alternatives: [], explanation: 'A relative pronoun is needed after the comma to refer to “smart cards”.' },
      4: { answer: 'for', alternatives: ['over'], explanation: '“Free for short distances” indicates the distances covered.' },
      5: { answer: 'who', alternatives: ['that'], explanation: 'The relative pronoun refers to “people”.' },
      6: { answer: 'than', alternatives: [], explanation: 'A comparative (“less”) must be followed by “than”.' },
      7: { answer: 'for', alternatives: [], explanation: '“For this reason” introduces the consequence.' },
      8: { answer: 'as', alternatives: [], explanation: '“As well as” means “in addition to”.' }
    }
  }),

  P(3, {
    segments: [
      { text: 'Volunteering gives many people a sense of ' }, { gap: 1 },
      { text: '. It also allows them to show ' }, { gap: 2 },
      { text: ' to a cause they believe in. The work can be ' }, { gap: 3 },
      { text: ' at first, but it helps to build ' }, { gap: 4 },
      { text: ' in the community.\n\nOrganisations depend on reliable ' }, { gap: 5 },
      { text: ', and in return they offer training. Many participants gain ' }, { gap: 6 },
      { text: ' from helping others. For some, the experience is truly life-' }, { gap: 7 },
      { text: '. Others simply value the ' }, { gap: 8 },
      { text: ' of new skills.' }
    ],
    gaps: {
      1: { prompt: 'SATISFY', answer: 'satisfaction', alternatives: [], explanation: 'A noun is needed after “a sense of”.' },
      2: { prompt: 'COMMIT', answer: 'commitment', alternatives: [], explanation: 'A noun is needed after the verb “show”.' },
      3: { prompt: 'CHALLENGE', answer: 'challenging', alternatives: [], explanation: 'An adjective is needed after “can be”.' },
      4: { prompt: 'TOGETHER', answer: 'togetherness', alternatives: [], explanation: 'A noun is needed after the verb “build”.' },
      5: { prompt: 'VOLUNTEER', answer: 'volunteers', alternatives: [], explanation: 'A plural noun is needed after the adjective “reliable”.' },
      6: { prompt: 'CONFIDENT', answer: 'confidence', alternatives: [], explanation: 'A noun is needed after the verb “gain”.' },
      7: { prompt: 'CHANGE', answer: 'changing', alternatives: [], explanation: '“Life-changing” is a compound adjective formed with -ing.' },
      8: { prompt: 'DEVELOP', answer: 'development', alternatives: [], explanation: 'A noun is needed after “the” and before “of”.' }
    }
  }),

  P(4, {
    questions: [
      { id: 1, text: 'The scheme was ___ after six months.', options: ['given', 'left', 'abandoned', 'stopped'], answer: 'C', explanation: '“Abandoned” means the scheme was given up; the other options need different structures.' },
      { id: 2, text: 'She ___ a great deal of time to helping others.', options: ['spends', 'gives', 'takes', 'devotes'], answer: 'D', explanation: '“Devote time to something” is the fixed pattern.' },
      { id: 3, text: 'The campaign raised ___ of the dangers of fast fashion.', options: ['awareness', 'knowledge', 'understanding', 'recognition'], answer: 'A', explanation: '“Raise awareness” is the standard collocation.' },
      { id: 4, text: 'He is ___ known for his work on sleep.', options: ['broadly', 'largely', 'greatly', 'widely'], answer: 'D', explanation: '“Widely known” is the natural expression.' },
      { id: 5, text: 'The results were ___ with earlier studies.', options: ['constant', 'consistent', 'continuous', 'continual'], answer: 'B', explanation: '“Consistent with” means in agreement with.' },
      { id: 6, text: 'We need to ___ full advantage of the opportunity.', options: ['make', 'get', 'take', 'have'], answer: 'C', explanation: '“Take advantage of” is fixed.' }
    ]
  }),

  P(5, {
    texts: [
      { label: 'A', title: 'Grace', body: 'I collect old postcards. I started as a child and now I have boxes of them.' },
      { label: 'B', title: 'Ivan', body: 'I bake bread every Sunday. It takes hours, but the smell is worth it.' },
      { label: 'C', title: 'Mei', body: 'I play chess online in the evenings. I enjoy the challenge more than winning.' },
      { label: 'D', title: 'Peter', body: 'I repair old bicycles and give them to children who cannot afford one.' }
    ],
    questions: [
      { id: 1, text: 'Who does an activity that involves giving things away?', answer: 'D', explanation: 'Peter gives repaired bicycles to children.' },
      { id: 2, text: 'Who enjoys the process more than the result?', answer: 'C', explanation: 'Mei enjoys the challenge more than winning.' },
      { id: 3, text: 'Who has collected something since childhood?', answer: 'A', explanation: 'Grace started collecting postcards as a child.' },
      { id: 4, text: 'Who spends a long time on a weekly activity?', answer: 'B', explanation: 'Ivan spends hours baking bread every Sunday.' },
      { id: 5, text: 'Who keeps objects from the past?', answer: 'A', explanation: 'Grace collects old postcards.' },
      { id: 6, text: 'Who helps other people through a hobby?', answer: 'D', explanation: 'Peter repairs bicycles for children.' }
    ]
  }),

  P(6, {
    sentences: [
      { label: 'A', text: 'Roads were designed for horses and carriages.' },
      { label: 'B', text: 'The invention of the chain drove a major improvement.' },
      { label: 'C', text: 'Attitudes gradually changed.' },
      { label: 'D', text: 'Mass production changed that in the late nineteenth century.' },
      { label: 'E', text: 'It had no pedals and no steering system.' },
      { label: 'F', text: 'Ownership grew rapidly as a result.' },
      { label: 'G', text: 'It remains one of the simplest forms of transport ever invented.' },
      { label: 'H', text: 'Many people still prefer walking to cycling.' }
    ],
    segments: [
      { text: 'Although the first bicycle appeared in the early nineteenth century, it looked nothing like a modern bike. ' }, { gap: 1 },
      { text: ' Riders had to push it along with their feet.\n\n' }, { gap: 2 },
      { text: ' This made cycling far easier, but the machines were still uncomfortable and expensive.\n\n' }, { gap: 3 },
      { text: ' Prices fell and bicycles became popular with ordinary people. ' }, { gap: 4 },
      { text: '\n\nIn many cities, cyclists were initially unwelcome. ' }, { gap: 5 },
      { text: ' It was only later that cycle lanes were introduced.\n\n' }, { gap: 6 },
      { text: ' Today, bicycles are used for transport, sport and leisure. ' }, { gap: 7 },
      { text: '' }
    ],
    gaps: {
      1: { answer: 'E', explanation: 'No pedals explains why riders pushed it along.' },
      2: { answer: 'B', explanation: 'The chain made cycling easier, as the next sentence says.' },
      3: { answer: 'D', explanation: 'Mass production explains falling prices.' },
      4: { answer: 'F', explanation: 'Growing ownership follows from lower prices.' },
      5: { answer: 'A', explanation: 'Roads designed for horses explain why cyclists were unwelcome.' },
      6: { answer: 'C', explanation: 'Changing attitudes led to cycle lanes.' },
      7: { answer: 'G', explanation: 'The final sentence sums up the bicycle’s importance. Sentence H is the extra one.' }
    }
  }),

  P(7, {
    texts: [
      { label: 'A', title: 'Julia', body: 'I read mostly before bed. A few pages help me forget the day and fall asleep.' },
      { label: 'B', title: 'Omar', body: 'I prefer audiobooks because I listen while commuting. I could not find time to read otherwise.' },
      { label: 'C', title: 'Ines', body: 'I belong to a book club. Discussing a novel with others is half the pleasure for me.' },
      { label: 'D', title: 'Ben', body: 'I reread the same books every year. I notice something different each time.' },
      { label: 'E', title: 'Sara', body: 'I use a library app and borrow ebooks. It is free and I never have to return them late.' }
    ],
    questions: [
      { id: 1, text: 'Who listens rather than reads?', answer: 'B', explanation: 'Omar prefers audiobooks.' },
      { id: 2, text: 'Who reads to relax at night?', answer: 'A', explanation: 'Julia reads a few pages before bed.' },
      { id: 3, text: 'Who enjoys discussing books?', answer: 'C', explanation: 'Ines belongs to a book club.' },
      { id: 4, text: 'Who finds something new in familiar books?', answer: 'D', explanation: 'Ben notices something different each time he rereads.' },
      { id: 5, text: 'Who uses a digital borrowing service?', answer: 'E', explanation: 'Sara borrows ebooks through a library app.' },
      { id: 6, text: 'Who says reading fits into travel time?', answer: 'B', explanation: 'Omar listens while commuting.' },
      { id: 7, text: 'Who has a regular bedtime habit?', answer: 'A', explanation: 'Julia reads mostly before bed.' },
      { id: 8, text: 'Who shares opinions with a group?', answer: 'C', explanation: 'Ines discusses novels with her book club.' },
      { id: 9, text: 'Who never pays late fees?', answer: 'E', explanation: 'Sara never has to return ebooks late.' },
      { id: 10, text: 'Who revisits old favourites?', answer: 'D', explanation: 'Ben rereads the same books every year.' }
    ]
  }),

  P(8, {
    passage: `Procrastination is often described as laziness, but psychologists see it differently. It is usually a way of managing uncomfortable feelings, such as fear of failure or boredom.

When a task seems unpleasant, the brain looks for a quick reward. Checking a phone or making a cup of tea offers relief in the short term. The problem is that the task does not disappear, and the relief is followed by guilt.

A useful strategy is to make the first step very small. Instead of writing a whole essay, write one sentence. Starting is often the hardest part, and once we begin, we are more likely to continue.

Another approach is to change the environment. Putting a phone in another room reduces temptation. Some people also work better at a particular time of day, so it helps to notice when they feel most alert.

Importantly, procrastination is not fixed. With practice, people can learn to act before they feel ready. Waiting for motivation is less effective than simply beginning.`,
    questions: [
      { id: 1, text: 'How do psychologists view procrastination?', options: ['As laziness', 'As a mental illness', 'As a way of handling feelings', 'As good time management'], answer: 'C', explanation: 'It is described as a way of managing uncomfortable feelings.' },
      { id: 2, text: 'What provides short-term relief?', options: ['Small distractions', 'Finishing the task', 'Planning carefully', 'Asking for help'], answer: 'A', explanation: 'Checking a phone or making tea offers quick relief.' },
      { id: 3, text: 'What follows the relief?', options: ['Pride', 'Excitement', 'Satisfaction', 'Guilt'], answer: 'D', explanation: 'The text says the relief is followed by guilt.' },
      { id: 4, text: 'What does the writer recommend doing first?', options: ['Make a plan for the whole day', 'Write one sentence', 'Turn off the phone', 'Ask a friend'], answer: 'B', explanation: 'Making the first step small, such as one sentence, is recommended.' },
      { id: 5, text: 'Why move a phone to another room?', options: ['To reduce temptation', 'To save battery', 'To make calls less often', 'To follow a rule'], answer: 'A', explanation: 'The text says this reduces temptation.' },
      { id: 6, text: 'What is the main point of the last sentence?', options: ['Motivation always comes first.', 'Action often creates motivation.', 'Waiting is more effective than starting.', 'Procrastination is impossible to change.'], answer: 'B', explanation: 'Acting before feeling ready is more effective than waiting for motivation.' }
    ]
  })
];

TESTS.test5 = [
  P(1, {
    segments: [
      { text: 'Music has a powerful effect on memory. Many people can ' }, { gap: 1 },
      { text: ' a song from their childhood even when they cannot remember recent events. This is because music is processed in several parts of the brain at once.\n\nResearchers have found that songs can help patients with memory problems to ' }, { gap: 2 },
      { text: ' old information. In one study, listening to familiar music improved the ability to recall names and dates.\n\nMusic also affects mood. A slow piece can help someone feel ' }, { gap: 3 },
      { text: ' after a difficult day, while an energetic one can increase motivation. This is why many people listen to music while ' }, { gap: 4 },
      { text: '.\n\nHowever, the effect depends on the listener. A song linked to a happy memory may be ' }, { gap: 5 },
      { text: ', while the same song can bring back sadness for someone else. Experts therefore advise choosing music ' }, { gap: 6 },
      { text: '.\n\nFor students, the practical advice is simple: if you need to ' }, { gap: 7 },
      { text: ' information, try putting it into a song. The rhythm makes it easier to ' }, { gap: 8 },
      { text: '.' }
    ],
    gaps: {
      1: { options: ['realise', 'notice', 'recognise', 'discover'], answer: 'C', explanation: 'You “recognise” a familiar song; “realise” means to become aware of a fact.' },
      2: { options: ['bring up', 'bring about', 'bring in', 'bring back'], answer: 'D', explanation: '“Bring back old information” means to recall it.' },
      3: { options: ['quiet', 'calm', 'silent', 'still'], answer: 'B', explanation: '“Feel calm” is the natural expression after a difficult day.' },
      4: { options: ['sleeping', 'studying', 'travelling', 'exercising'], answer: 'D', explanation: 'Energetic music raises motivation during exercise.' },
      5: { options: ['comforting', 'comfortable', 'relieved', 'relaxing'], answer: 'A', explanation: 'A song can be “comforting” because it reminds you of happy times.' },
      6: { options: ['quickly', 'rarely', 'carefully', 'randomly'], answer: 'C', explanation: 'Since effects differ, experts advise choosing carefully.' },
      7: { options: ['remember', 'memorise', 'recall', 'revise'], answer: 'B', explanation: '“Memorise information” means to learn it by heart.' },
      8: { options: ['keep', 'hold', 'save', 'retain'], answer: 'D', explanation: '“Retain information” means to keep it in memory.' }
    }
  }),

  P(2, {
    segments: [
      { text: 'Water is essential, yet millions of people use more than they need. In many homes, taps are left running ' }, { gap: 1 },
      { text: ' someone brushes their teeth. Simple changes can save a surprising amount.\n\nInstalling a water-efficient shower head is one option, ' }, { gap: 2 },
      { text: ' collects less water without reducing comfort. Another is to collect rainwater ' }, { gap: 3 },
      { text: ' watering plants.\n\nFarmers also have a role. Some use sensors to measure exactly ' }, { gap: 4 },
      { text: ' much water crops need. This prevents waste and can ' }, { gap: 5 },
      { text: ' costs at the same time.\n\nGovernments can help ' }, { gap: 6 },
      { text: ' encouraging better habits in schools and public buildings. However, individuals must also accept responsibility ' }, { gap: 7 },
      { text: ' their own consumption.\n\nIf everyone made small changes, demand would fall and supplies would last ' }, { gap: 8 },
      { text: '.' }
    ],
    gaps: {
      1: { answer: 'while', alternatives: ['when'], explanation: 'A time conjunction links the two simultaneous actions.' },
      2: { answer: 'which', alternatives: [], explanation: 'A relative pronoun refers back to “one option” after a comma.' },
      3: { answer: 'for', alternatives: [], explanation: 'Collecting rainwater is done “for” a purpose.' },
      4: { answer: 'how', alternatives: [], explanation: '“How much water” is the correct question form inside the clause.' },
      5: { answer: 'reduce', alternatives: ['cut', 'lower'], explanation: 'A verb is needed after “can” with “costs” as the object.' },
      6: { answer: 'by', alternatives: [], explanation: '“By” introduces the method of helping.' },
      7: { answer: 'for', alternatives: [], explanation: '“Responsibility for” is the fixed preposition.' },
      8: { answer: 'longer', alternatives: [], explanation: 'A comparative is needed: supplies would last longer.' }
    }
  }),

  P(3, {
    segments: [
      { text: 'Artificial intelligence is changing the way people work, but its ' }, { gap: 1 },
      { text: ' depends on how it is used. It can automate ' }, { gap: 2 },
      { text: ' tasks, leaving more time for creative work.\n\nMany employees worry about ' }, { gap: 3 },
      { text: ' by machines. Experts say this fear is often ' }, { gap: 4 },
      { text: ', because technology usually changes jobs rather than removing them.\n\nThe main challenge is ' }, { gap: 5 },
      { text: '. Workers need opportunities to develop new skills throughout their ' }, { gap: 6 },
      { text: '. Companies must also show ' }, { gap: 7 },
      { text: ' about how the technology is introduced.\n\nFinally, the ' }, { gap: 8 },
      { text: ' about how AI is used should involve ordinary workers, not only managers.' }
    ],
    gaps: {
      1: { prompt: 'SIGNIFICANT', answer: 'significance', alternatives: [], explanation: 'A noun is needed after the possessive “its”.' },
      2: { prompt: 'REPEAT', answer: 'repetitive', alternatives: [], explanation: 'An adjective is needed before the noun “tasks”.' },
      3: { prompt: 'REPLACE', answer: 'replacement', alternatives: [], explanation: 'A noun is needed after the preposition “about”.' },
      4: { prompt: 'JUSTIFY', answer: 'unjustified', alternatives: [], explanation: 'The negative prefix is needed: the fear is often without justification.' },
      5: { prompt: 'ADAPT', answer: 'adaptation', alternatives: [], explanation: 'A noun is needed after “the main challenge is”.' },
      6: { prompt: 'EMPLOY', answer: 'employment', alternatives: [], explanation: 'A noun is needed after the possessive “their”.' },
      7: { prompt: 'HONEST', answer: 'honesty', alternatives: [], explanation: 'A noun is needed after the verb “show”.' },
      8: { prompt: 'DECIDE', answer: 'decision', alternatives: [], explanation: 'A noun is needed after “the” and before “about”.' }
    }
  }),

  P(4, {
    questions: [
      { id: 1, text: 'The new system has improved ___ between departments.', options: ['connection', 'relation', 'contact', 'communication'], answer: 'D', explanation: '“Improved communication between” is the natural collocation.' },
      { id: 2, text: 'She ___ to check her emails every morning.', options: ['has a point', 'makes a point', 'keeps a point', 'takes a point'], answer: 'B', explanation: '“Make a point of doing something” means to do it regularly and deliberately.' },
      { id: 3, text: 'The price includes breakfast and a ___ airport transfer.', options: ['spare', 'extra', 'free', 'additional'], answer: 'C', explanation: '“A free airport transfer” means one that costs nothing.' },
      { id: 4, text: 'He spoke in a very ___ way, so everyone understood.', options: ['clean', 'plain', 'simple', 'clear'], answer: 'D', explanation: '“Speak in a clear way” means to be easily understood.' },
      { id: 5, text: 'The project was completed ___ schedule.', options: ['ahead of', 'in front of', 'before of', 'prior'], answer: 'A', explanation: '“Ahead of schedule” is the fixed expression.' },
      { id: 6, text: 'We need to ___ the risks before investing.', options: ['measure', 'assess', 'weigh', 'value'], answer: 'B', explanation: '“Assess the risks” is the standard verb + noun pair.' }
    ]
  }),

  P(5, {
    texts: [
      { label: 'A', title: 'Lucas', body: 'I always travel with a small backpack. I have learned that carrying less makes journeys much easier.' },
      { label: 'B', title: 'Nadia', body: 'I plan every trip in detail. I book hotels months in advance and keep a spreadsheet.' },
      { label: 'C', title: 'Felix', body: 'I prefer to arrive somewhere with no plan. The best experiences happen by accident.' },
      { label: 'D', title: 'Amara', body: 'I travel to visit family rather than for sightseeing. The journey is long but worth it.' }
    ],
    questions: [
      { id: 1, text: 'Who packs lightly?', answer: 'A', explanation: 'Lucas always travels with a small backpack.' },
      { id: 2, text: 'Who organises everything in advance?', answer: 'B', explanation: 'Nadia books hotels months ahead and keeps a spreadsheet.' },
      { id: 3, text: 'Who likes unexpected experiences?', answer: 'C', explanation: 'Felix prefers to arrive with no plan.' },
      { id: 4, text: 'Who travels mainly to see relatives?', answer: 'D', explanation: 'Amara visits family rather than going sightseeing.' },
      { id: 5, text: 'Who uses a detailed plan?', answer: 'B', explanation: 'Nadia plans every trip in detail.' },
      { id: 6, text: 'Who believes less luggage helps?', answer: 'A', explanation: 'Lucas says carrying less makes journeys easier.' }
    ]
  }),

  P(6, {
    sentences: [
      { label: 'A', text: 'The invention of scale changed everything.' },
      { label: 'B', text: 'Modern versions offer features that paper cannot match.' },
      { label: 'C', text: 'A map of the world was once a rare and precious object.' },
      { label: 'D', text: 'The arrival of the smartphone changed map use again.' },
      { label: 'E', text: 'They remain popular with outdoor enthusiasts.' },
      { label: 'F', text: 'This transformed the way journeys were planned.' },
      { label: 'G', text: 'Others still enjoy the challenge of reading a paper map.' },
      { label: 'H', text: 'Cartography became a respected profession.' }
    ],
    segments: [
      { text: 'Maps are so familiar that it is easy to forget how revolutionary they were. ' }, { gap: 1 },
      { text: ' Early maps were more like pictures, showing mountains and rivers in a way that reflected what people valued.\n\n' }, { gap: 2 },
      { text: ' This made it possible to represent distance accurately for the first time. As a result, maps became useful for trade and travel rather than just for decoration.\n\nBy the nineteenth century, detailed maps existed for most of the world. ' }, { gap: 3 },
      { text: ' Explorers could plan routes with far greater confidence.\n\n' }, { gap: 4 },
      { text: ' Today, most people use digital maps on a phone. ' }, { gap: 5 },
      { text: ' They can show traffic and suggest alternative routes in real time.\n\nYet paper maps have not disappeared. ' }, { gap: 6 },
      { text: ' Many walkers prefer them because they never run out of battery. ' }, { gap: 7 },
      { text: '' }
    ],
    gaps: {
      1: { answer: 'C', explanation: 'A rare and precious object contrasts with today’s familiar maps.' },
      2: { answer: 'A', explanation: 'The invention of scale made accurate distance possible.' },
      3: { answer: 'F', explanation: 'Better maps transformed journey planning.' },
      4: { answer: 'D', explanation: 'The smartphone changed map use again, leading into digital maps.' },
      5: { answer: 'B', explanation: 'Modern versions have features paper maps cannot match.' },
      6: { answer: 'E', explanation: 'Paper maps remain popular with outdoor enthusiasts.' },
      7: { answer: 'G', explanation: 'The final point adds that some people still enjoy paper maps. Sentence H is the extra one.' }
    }
  }),

  P(7, {
    texts: [
      { label: 'A', title: 'Luis', body: 'I cook pasta almost every evening. It is quick, and I can add whatever vegetables I have.' },
      { label: 'B', title: 'Nina', body: 'I avoid cooking during the week, so I prepare meals on Sunday and freeze them.' },
      { label: 'C', title: 'Omar', body: 'My favourite meal is breakfast. I like starting the day with something warm.' },
      { label: 'D', title: 'Mei', body: 'I used to eat out a lot, but I have learned to make simple dishes at home.' },
      { label: 'E', title: 'Hannah', body: 'I grow a few herbs on my balcony. Adding fresh leaves makes ordinary food taste better.' }
    ],
    questions: [
      { id: 1, text: 'Who cooks the same basic food often?', answer: 'A', explanation: 'Luis cooks pasta almost every evening.' },
      { id: 2, text: 'Who prepares food in advance?', answer: 'B', explanation: 'Nina prepares and freezes meals on Sunday.' },
      { id: 3, text: 'Who prefers the first meal of the day?', answer: 'C', explanation: 'Omar’s favourite meal is breakfast.' },
      { id: 4, text: 'Who changed a habit for practical reasons?', answer: 'D', explanation: 'Mei now makes simple dishes at home instead of eating out.' },
      { id: 5, text: 'Who grows ingredients at home?', answer: 'E', explanation: 'Hannah grows herbs on her balcony.' },
      { id: 6, text: 'Who uses whatever is available?', answer: 'A', explanation: 'Luis adds whatever vegetables he has.' },
      { id: 7, text: 'Who freezes meals?', answer: 'B', explanation: 'Nina freezes the meals she prepares on Sunday.' },
      { id: 8, text: 'Who enjoys a warm start to the day?', answer: 'C', explanation: 'Omar likes something warm for breakfast.' },
      { id: 9, text: 'Who eats out less now?', answer: 'D', explanation: 'Mei used to eat out a lot but now cooks at home.' },
      { id: 10, text: 'Who improves dishes with home-grown plants?', answer: 'E', explanation: 'Hannah adds fresh herbs from her balcony.' }
    ]
  }),

  P(8, {
    passage: `Many people believe they are good at doing several things at once. Psychologists, however, have shown that the brain usually switches between tasks rather than performing them simultaneously.

Each switch has a cost. Even a brief interruption can make it harder to return to the original task, because part of our attention remains on what we just did. Studies suggest that frequent switching can reduce the quality of work.

This is especially true for demanding activities. Reading a complex text while checking messages is far less effective than reading it alone. The illusion of productivity is strong, though: people often feel they have achieved more.

Some tasks can be combined safely. Walking and listening to music rarely causes problems because one activity is automatic. But when both tasks require attention, performance suffers.

The practical lesson is to group similar tasks together. Checking email twice a day instead of twenty times may feel less busy, but it usually leaves more time for work that matters.`,
    questions: [
      { id: 1, text: 'What do psychologists say about multitasking?', options: ['The brain does tasks simultaneously.', 'It improves memory.', 'The brain switches between tasks.', 'It is only possible with practice.'], answer: 'C', explanation: 'The brain switches between tasks rather than doing them at the same time.' },
      { id: 2, text: 'What is the cost of switching?', options: ['More energy', 'Reduced quality of work', 'Better focus', 'Lost information'], answer: 'B', explanation: 'Studies suggest frequent switching reduces work quality.' },
      { id: 3, text: 'Why is reading with messages less effective?', options: ['The text is too long.', 'People read too quickly.', 'Messages are always urgent.', 'Attention is divided.'], answer: 'D', explanation: 'Part of our attention stays on the previous task.' },
      { id: 4, text: 'What makes a task safe to combine?', options: ['It is automatic', 'It is interesting', 'It is short', 'It is difficult'], answer: 'A', explanation: 'Walking and listening work because one activity is automatic.' },
      { id: 5, text: 'What example of grouping tasks is given?', options: ['Reading and walking', 'Listening to music', 'Writing messages', 'Emailing twice a day'], answer: 'D', explanation: 'Checking email twice a day instead of twenty times is the example.' },
      { id: 6, text: 'What is the main idea?', options: ['Focused work is usually more effective.', 'Busy people achieve more.', 'Multitasking is a useful skill.', 'Technology causes distractions.'], answer: 'A', explanation: 'The text argues that grouping similar tasks leaves more time for important work.' }
    ]
  })
];

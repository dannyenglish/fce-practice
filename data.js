/* FCE Practice — Reading & Use of English question bank.
   One full-length exercise per part. Answers and explanations are included
   in the file on purpose: this is a self-study tool, not an exam proctor. */

const FCE_PARTS_V1 = [
  {
    id: 'part1',
    number: 1,
    title: 'Multiple-choice cloze',
    skill: 'Use of English',
    description: 'Choose the word that best fits each gap in the text.',
    instructions: 'For questions 1–8, read the text below and decide which answer (A, B, C or D) best fits each gap.',
    recommendedMinutes: 8,
    type: 'gap-mc',
    segments: [
      { text: 'For centuries, walking has been ' },
      { gap: 1 },
      { text: ' as a simple way to get from A to B, but research suggests it may be one of the most effective things we can do for our brains. A study published last year found that people who walked regularly were less likely to ' },
      { gap: 2 },
      { text: ' from memory problems as they aged.\n\nThe benefits are not limited to physical health. Walking ' },
      { gap: 3 },
      { text: ' the flow of blood to the brain, which helps to keep the mind sharp. It also gives people time to think ' },
      { gap: 4 },
      { text: ', away from the constant interruptions of modern life.\n\nExperts say that even a short walk can make a ' },
      { gap: 5 },
      { text: ' difference to mood. “You don’t need to ' },
      { gap: 6 },
      { text: ' a marathon,” says one researcher. “Just twenty minutes a day can ' },
      { gap: 7 },
      { text: ' stress and improve sleep.” Perhaps the best thing about walking is that it requires no special ' },
      { gap: 8 },
      { text: ' and can be done almost anywhere.' }
    ],
    gaps: {
      1: { options: ['regarded', 'thought', 'believed', 'said'], answer: 'A', explanation: '“Regarded as” is the fixed collocation here. “Thought” and “believed” need a different structure (e.g. “thought to be”).' },
      2: { options: ['suffer', 'endure', 'bear', 'experience'], answer: 'A', explanation: 'Only “suffer” is followed by “from”. “Suffer from memory problems” is the standard phrase.' },
      3: { options: ['increases', 'lifts', 'rises', 'puts'], answer: 'A', explanation: '“Increases” is transitive and takes the object “the flow”. “Rises” is intransitive, so it cannot be used here.' },
      4: { options: ['clearly', 'hardly', 'nearly', 'merely'], answer: 'A', explanation: '“Think clearly” means to think without confusion. The other adverbs change the meaning or make no sense.' },
      5: { options: ['significant', 'broad', 'heavy', 'deep'], answer: 'A', explanation: '“Make a significant difference” is a common collocation. We do not say a “heavy” or “deep” difference.' },
      6: { options: ['run', 'make', 'do', 'take'], answer: 'A', explanation: '“Run a marathon” is the correct verb–noun combination.' },
      7: { options: ['reduce', 'shrink', 'shorten', 'narrow'], answer: 'A', explanation: '“Reduce stress” is the natural collocation. “Shrink”, “shorten” and “narrow” refer to physical size or length.' },
      8: { options: ['equipment', 'tool', 'device', 'instrument'], answer: 'A', explanation: '“Equipment” is uncountable and refers to the items needed for an activity. The other nouns are countable and would need an article.' }
    }
  },

  {
    id: 'part2',
    number: 2,
    title: 'Open cloze',
    skill: 'Use of English',
    description: 'Write one word in each gap. No options are given.',
    instructions: 'For questions 1–8, read the text below and think of the word which best fits each gap. Use only one word in each gap.',
    recommendedMinutes: 8,
    type: 'gap-open',
    segments: [
      { text: 'Libraries have changed enormously ' },
      { gap: 1 },
      { text: ' the days of the first public reading rooms. ' },
      { gap: 2 },
      { text: ' people once visited a library mainly to borrow books, today they go there to use computers, attend events and meet other people.\n\nIn many cities, libraries have become ' },
      { gap: 3 },
      { text: ' important than they were twenty years ago, because they offer free internet access ' },
      { gap: 4 },
      { text: ' those who cannot afford it at home. Studies have shown ' },
      { gap: 5 },
      { text: ' children who visit libraries regularly tend to read more.\n\nA good library is not just a building full of books. It is ' },
      { gap: 6 },
      { text: ' place where anyone can learn something new, ' },
      { gap: 7 },
      { text: ' of their age or background. That is ' },
      { gap: 8 },
      { text: ' librarians often describe their work as a public service.' }
    ],
    gaps: {
      1: { answer: 'since', alternatives: ['from'], explanation: 'The present perfect “have changed” signals a point in the past: “since the days of…”.' },
      2: { answer: 'while', alternatives: ['although', 'whilst'], explanation: 'A contrasting linking word is needed. “While people once…, today they…” sets up the contrast.' },
      3: { answer: 'more', alternatives: [], explanation: 'The comparative is required because it is followed by “than”.' },
      4: { answer: 'to', alternatives: [], explanation: '“Access to something” is the standard preposition.' },
      5: { answer: 'that', alternatives: [], explanation: '“Shown that…” introduces the reported clause.' },
      6: { answer: 'a', alternatives: [], explanation: 'A singular countable noun (“place”) needs an article.' },
      7: { answer: 'regardless', alternatives: [], explanation: '“Regardless of” means “without being affected by”. It is followed by “of” in the text.' },
      8: { answer: 'why', alternatives: [], explanation: '“That is why…” introduces a result or explanation.' }
    }
  },

  {
    id: 'part3',
    number: 3,
    title: 'Word formation',
    skill: 'Use of English',
    description: 'Use the word in capitals to form a word that fits the gap.',
    instructions: 'For questions 1–8, read the text below. Use the word given in capitals at the end of each line to form a word that fits in the gap.',
    recommendedMinutes: 8,
    type: 'gap-word',
    segments: [
      { text: 'Early rising is often recommended as a way to improve ' },
      { gap: 1 },
      { text: '. However, experts warn that it only works if you also go to bed at a ' },
      { gap: 2 },
      { text: ' hour. Many people try to compensate for a late night by sleeping at weekends, but this can be ' },
      { gap: 3 },
      { text: ' to your health.\n\nThe key is ' },
      { gap: 4 },
      { text: '. Going to bed and getting up at the same time every day helps the body clock to function ' },
      { gap: 5 },
      { text: '. For those who find early mornings difficult, gradual ' },
      { gap: 6 },
      { text: ' is better than a sudden change.\n\nIt is also worth ' },
      { gap: 7 },
      { text: ' light exposure: daylight in the morning signals to the brain that it is time to be awake. Small changes can have a surprisingly positive ' },
      { gap: 8 },
      { text: ' on daily energy levels.' }
    ],
    gaps: {
      1: { prompt: 'PRODUCT', answer: 'productivity', alternatives: [], explanation: 'A noun is needed after the verb “improve”: “productivity”.' },
      2: { prompt: 'REASON', answer: 'reasonable', alternatives: [], explanation: 'An adjective is needed before the noun “hour”.' },
      3: { prompt: 'HARM', answer: 'harmful', alternatives: [], explanation: 'After “be” we need an adjective, and “harmful to” is the fixed pattern.' },
      4: { prompt: 'CONSISTENT', answer: 'consistency', alternatives: [], explanation: 'A noun is needed after “The key is”.' },
      5: { prompt: 'EFFICIENT', answer: 'efficiently', alternatives: [], explanation: 'The adverb modifies the verb “function”.' },
      6: { prompt: 'ADJUST', answer: 'adjustment', alternatives: ['adjustments'], explanation: 'A noun is needed after the adjective “gradual”.' },
      7: { prompt: 'CONSIDER', answer: 'considering', alternatives: [], explanation: '“Worth” is followed by an -ing form: “worth considering”.' },
      8: { prompt: 'EFFECT', answer: 'effect', alternatives: [], explanation: '“Effect” is the noun meaning result. “Affect” is normally a verb — a common trap in this part.' }
    }
  },

  {
    id: 'part4',
    number: 4,
    title: 'Multiple-choice vocabulary',
    skill: 'Use of English',
    description: 'Choose the correct word or phrase for each sentence.',
    instructions: 'For questions 1–6, choose the answer (A, B, C or D) which fits best according to the meaning of the sentence.',
    recommendedMinutes: 6,
    type: 'question-mc',
    questions: [
      {
        id: 1,
        text: 'The new policy has been widely ___ by environmental groups.',
        options: ['welcomed', 'received', 'accepted', 'admitted'],
        answer: 'A',
        explanation: '“Widely welcomed” is the natural collocation. “Received” would need a different structure, such as “well received”.'
      },
      {
        id: 2,
        text: 'We need to ___ the possibility of delays before we book the flights.',
        options: ['look into', 'look after', 'look up', 'look out'],
        answer: 'A',
        explanation: '“Look into” means to investigate. “Look after” means to take care of someone or something.'
      },
      {
        id: 3,
        text: 'The report was critical of the way the data had been ___.',
        options: ['carried out', 'collected', 'brought about', 'put off'],
        answer: 'B',
        explanation: 'Data is “collected”. “Carried out” is used for research or experiments, not for data itself.'
      },
      {
        id: 4,
        text: 'Despite the rain, the festival went ahead and was a great ___.',
        options: ['chance', 'success', 'result', 'opportunity'],
        answer: 'B',
        explanation: '“A great success” is the fixed expression for something that went very well.'
      },
      {
        id: 5,
        text: 'He has a talent for ___ up excuses when he doesn’t want to do something.',
        options: ['making', 'doing', 'putting', 'setting'],
        answer: 'A',
        explanation: '“Make up an excuse” is the phrasal verb meaning to invent an excuse.'
      },
      {
        id: 6,
        text: 'The witnesses gave ___ accounts of what happened, so the police were confused.',
        options: ['conflicting', 'confusing', 'contrary', 'opposite'],
        answer: 'A',
        explanation: '“Conflicting accounts” means statements that disagree with each other. “Confusing” would describe the effect on a person.'
      }
    ]
  },

  {
    id: 'part5',
    number: 5,
    title: 'Multiple matching (short texts)',
    skill: 'Reading',
    description: 'Match each statement with one of the four short texts.',
    instructions: 'For questions 1–6, choose from the texts (A–D). The texts may be chosen more than once.',
    recommendedMinutes: 10,
    type: 'matching',
    texts: [
      {
        label: 'A',
        title: 'Marta',
        body: 'I started learning English because I wanted to understand the songs I was listening to. At first I couldn’t believe how difficult it was, but after a year I could follow the lyrics without a dictionary. What helped most was watching films with subtitles.'
      },
      {
        label: 'B',
        title: 'James',
        body: 'My reason was practical: I needed Spanish for work. I took an evening class, but progress was slow until I spent a month in Madrid. Being surrounded by the language every day changed everything.'
      },
      {
        label: 'C',
        title: 'Yuki',
        body: 'I taught myself French using apps on my phone. The problem was that I never spoke it. I only gained confidence when I joined a conversation group at the local library.'
      },
      {
        label: 'D',
        title: 'Ahmed',
        body: 'I learned German at school and hated it. Years later, I started again because I wanted to read a particular novel in the original. This time I enjoyed every minute of it.'
      }
    ],
    questions: [
      { id: 1, text: 'Who was motivated by a desire to understand something they enjoyed?', answer: 'A', explanation: 'Marta says she wanted to understand the songs she was listening to.' },
      { id: 2, text: 'Whose attitude changed when they returned to the language later?', answer: 'D', explanation: 'Ahmed hated German at school but enjoyed it when he started again years later.' },
      { id: 3, text: 'Who found that being immersed in the language was the key to progress?', answer: 'B', explanation: 'James says progress was slow until he spent a month in Madrid surrounded by Spanish.' },
      { id: 4, text: 'Who used technology but lacked speaking practice?', answer: 'C', explanation: 'Yuki used apps but “never spoke it” until joining a conversation group.' },
      { id: 5, text: 'Who recommends watching films with subtitles?', answer: 'A', explanation: 'Marta says “what helped most was watching films with subtitles”.' },
      { id: 6, text: 'Who had a practical reason for learning?', answer: 'B', explanation: 'James needed Spanish for work.' }
    ]
  },

  {
    id: 'part6',
    number: 6,
    title: 'Gapped text',
    skill: 'Reading',
    description: 'Put seven sentences back into the article in the correct order.',
    instructions: 'For questions 1–7, read the article and choose from the sentences A–H the one which fits each gap. There is one extra sentence which you do not need.',
    recommendedMinutes: 12,
    type: 'gapped-text',
    sentences: [
      { label: 'A', text: 'As a result, more people are willing to give cycling a try.' },
      { label: 'B', text: 'The schemes are especially popular with tourists and commuters.' },
      { label: 'C', text: 'This is partly because local governments have made it easier to cycle.' },
      { label: 'D', text: 'Dedicated lanes, separated from traffic, have been built in many city centres.' },
      { label: 'E', text: 'However, changing attitudes takes longer than building new roads.' },
      { label: 'F', text: 'Cycling also has environmental benefits that are hard to ignore.' },
      { label: 'G', text: 'This is why some cities have introduced stricter speed limits for drivers.' },
      { label: 'H', text: 'The cost of a new bicycle has fallen significantly in recent years.' }
    ],
    segments: [
      { text: 'Cities around the world are trying to make cycling safer and more attractive. ' },
      { gap: 1 },
      { text: ' In Amsterdam, for example, the number of people who cycle to work has risen steadily over the past decade. ' },
      { gap: 2 },
      { text: '\n\nOne important reason for this change is better infrastructure. ' },
      { gap: 3 },
      { text: ' This has made cycling feel less dangerous, particularly for children and older people. In some cities, the council has even removed car parking spaces to create room.\n\n' },
      { gap: 4 },
      { text: ' Many cities have introduced bike-sharing schemes, which allow people to rent a bicycle for a short journey without owning one. ' },
      { gap: 5 },
      { text: '\n\nDespite this progress, there are still obstacles. ' },
      { gap: 6 },
      { text: ' In many places, drivers are not used to sharing the road with cyclists, and accidents remain common. ' },
      { gap: 7 },
      { text: '' }
    ],
    gaps: {
      1: { answer: 'C', explanation: '“This” refers back to the previous sentence, and “partly because” introduces the reason for the change mentioned there. The Amsterdam example then illustrates it.' },
      2: { answer: 'A', explanation: '“As a result” follows the Amsterdam example and gives the consequence: more people try cycling.' },
      3: { answer: 'D', explanation: 'The paragraph is about infrastructure, and dedicated lanes are a concrete example. “This” in the next sentence refers to the lanes.' },
      4: { answer: 'F', explanation: 'A new paragraph introduces a different advantage — environmental benefits — before the bike-sharing example.' },
      5: { answer: 'B', explanation: '“The schemes” refers directly to the bike-sharing schemes in the previous sentence.' },
      6: { answer: 'E', explanation: '“However” signals a contrast with the progress described earlier. “Attitudes” links to the drivers mentioned next.' },
      7: { answer: 'G', explanation: '“This is why” refers to the problem of accidents and gives the response: stricter speed limits. Sentence H is the extra one.' }
    }
  },

  {
    id: 'part7',
    number: 7,
    title: 'Multiple matching (longer texts)',
    skill: 'Reading',
    description: 'Match ten statements with one of five short accounts.',
    instructions: 'For questions 1–10, choose from the texts (A–E). The texts may be chosen more than once.',
    recommendedMinutes: 15,
    type: 'matching',
    texts: [
      {
        label: 'A',
        title: 'Laura',
        body: 'I travelled across Canada by train with my sister. The best part was watching the landscape change from forests to mountains. We even saw a bear near the track.'
      },
      {
        label: 'B',
        title: 'Tom',
        body: 'I went to Japan on my own and stayed with a host family. What I remember most is the kindness of strangers — someone helped me when I got lost in Tokyo.'
      },
      {
        label: 'C',
        title: 'Priya',
        body: 'Our family trip to the coast was ruined by the weather, but we ended up having fun anyway. We spent most days playing cards in the hotel.'
      },
      {
        label: 'D',
        title: 'Marco',
        body: 'I did a walking holiday in the Alps with a group of friends. It was exhausting, but reaching the top of the mountain was worth every step.'
      },
      {
        label: 'E',
        title: 'Sarah',
        body: 'I volunteered at an animal refuge in Spain for two weeks. I loved working with the dogs, and I made friends from all over the world.'
      }
    ],
    questions: [
      { id: 1, text: 'Who travelled with a member of their family?', answer: 'A', explanation: 'Laura travelled across Canada with her sister.' },
      { id: 2, text: 'Who received help from a stranger?', answer: 'B', explanation: 'Tom says someone helped him when he got lost in Tokyo.' },
      { id: 3, text: 'Who enjoyed the trip despite poor weather?', answer: 'C', explanation: 'Priya says the weather ruined the trip, but they had fun anyway.' },
      { id: 4, text: 'Who found the activity physically demanding?', answer: 'D', explanation: 'Marco describes the walking holiday as “exhausting”.' },
      { id: 5, text: 'Who made friends from different countries?', answer: 'E', explanation: 'Sarah made friends from all over the world at the refuge.' },
      { id: 6, text: 'Who saw wildlife during the journey?', answer: 'A', explanation: 'Laura and her sister saw a bear near the track.' },
      { id: 7, text: 'Who stayed in someone’s home?', answer: 'B', explanation: 'Tom stayed with a host family in Japan.' },
      { id: 8, text: 'Who spent a lot of time playing games indoors?', answer: 'C', explanation: 'Priya spent most days playing cards in the hotel.' },
      { id: 9, text: 'Who describes reaching a destination as rewarding?', answer: 'D', explanation: 'Marco says reaching the top “was worth every step”.' },
      { id: 10, text: 'Who did unpaid work with animals?', answer: 'E', explanation: 'Sarah volunteered at an animal refuge.' }
    ]
  },

  {
    id: 'part8',
    number: 8,
    title: 'Multiple-choice comprehension',
    skill: 'Reading',
    description: 'Read the article and answer six questions.',
    instructions: 'For questions 1–6, read the text and choose the answer (A, B, C or D) which you think fits best.',
    recommendedMinutes: 12,
    type: 'reading-mc',
    passage: 'Forgetting is usually seen as a failure of the memory, but psychologists argue that it is actually a vital function. Our brains are constantly bombarded with information, and remembering everything would make it impossible to think clearly.\n\nOne of the most famous studies of forgetting was carried out by Hermann Ebbinghaus in the 1880s. He tested his own memory using lists of nonsense syllables and found that most forgetting happens in the first hour after learning. After a day, the rate of forgetting slows down considerably.\n\nThis discovery has practical implications. Students who review new material shortly after learning it can retain far more than those who wait until the night before an exam. The key is to revisit the information just as it begins to fade.\n\nSleep also plays a crucial role. During deep sleep, the brain replays the day’s experiences and strengthens the connections between related ideas. This is why a good night’s sleep before an exam is more useful than hours of last-minute reading.\n\nInterestingly, forgetting can also be creative. When we forget the details of a problem, we are sometimes better able to see the bigger picture. Artists and scientists often report that stepping away from a difficult task helps them find a solution.',
    questions: [
      {
        id: 1,
        text: 'What is the main point of the first paragraph?',
        options: [
          'Forgetting is a sign of a weak memory.',
          'Forgetting helps the brain function effectively.',
          'We remember too much information.',
          'Psychologists have misunderstood memory.'
        ],
        answer: 'B',
        explanation: 'The writer says forgetting is “a vital function”, not a failure — it helps us think clearly.'
      },
      {
        id: 2,
        text: 'Why did Ebbinghaus use nonsense syllables?',
        options: [
          'They were easy to remember.',
          'They were part of a school curriculum.',
          'He wanted to test memory without prior knowledge.',
          'He was studying the effects of sleep.'
        ],
        answer: 'C',
        explanation: 'Nonsense syllables have no prior meaning, so they allow memory to be tested from a neutral starting point.'
      },
      {
        id: 3,
        text: 'According to the passage, most forgetting occurs…',
        options: ['within the first hour', 'immediately after sleep', 'after a day', 'after a week'],
        answer: 'A',
        explanation: 'The text says “most forgetting happens in the first hour after learning”.'
      },
      {
        id: 4,
        text: 'What advice does the writer give to students?',
        options: [
          'Study only the night before an exam.',
          'Avoid sleeping before an exam.',
          'Learn in one long session.',
          'Review material soon after learning it.'
        ],
        answer: 'D',
        explanation: 'The writer recommends revisiting information “just as it begins to fade”, shortly after learning.'
      },
      {
        id: 5,
        text: 'What happens during deep sleep?',
        options: [
          'The brain stops processing information.',
          'Connections between ideas are strengthened.',
          'We forget less than when we are awake.',
          'New information is first introduced.'
        ],
        answer: 'B',
        explanation: 'The text says the brain “replays the day’s experiences and strengthens the connections between related ideas”.'
      },
      {
        id: 6,
        text: 'Why can forgetting be creative?',
        options: [
          'It makes us forget the problem completely.',
          'It allows artists to sleep for longer.',
          'It helps us focus on the main issue rather than the details.',
          'It stops us from solving problems too quickly.'
        ],
        answer: 'C',
        explanation: 'Forgetting the details makes it easier to “see the bigger picture”.'
      }
    ]
  }
];

const FCE_STORAGE_KEY = 'fce-practice-progress-v1';

/* Grammar and language notes shown on the results page. `questions` lists the
   question numbers each note helps with, so mistakes can be prioritised. */
let GRAMMAR_NOTES = {
  part1: [
    { title: 'Collocations are learned as chunks', questions: [1, 2, 5, 6, 7], body: 'FCE tests which words naturally go together: “regarded as”, “suffer from”, “make a significant difference”, “run a marathon”, “reduce stress”. A dictionary example sentence is more useful than a direct translation.' },
    { title: 'Transitive or intransitive?', questions: [3], body: '“Increase” is transitive and takes an object (“increases the flow”). “Rise” is intransitive (“the flow rises”) and cannot take an object.' },
    { title: 'Adverbs describe how something is done', questions: [4], body: 'An adverb modifies a verb: “think clearly”. The other options change the meaning or do not collocate with “think”.' },
    { title: 'Countable vs uncountable nouns', questions: [8], body: '“Equipment” is uncountable, so it cannot take “a” or a plural ending. Compare “a tool”, “a device”, “an instrument”.' }
  ],
  part2: [
    { title: 'Linking words carry the logic', questions: [1, 2, 5, 8], body: '“Since” links a present perfect to a starting point; “while” sets up a contrast; “that” introduces a reported clause; “that is why” introduces a result.' },
    { title: 'Comparatives need their partner', questions: [3], body: 'When you see “than”, the word before it must be comparative: “more important than”, not “important than”.' },
    { title: 'Prepositions after nouns and adjectives', questions: [4, 7], body: '“Access to” and “regardless of” are fixed combinations. Learn the preposition together with the word it follows.' },
    { title: 'Articles before singular countable nouns', questions: [6], body: 'A singular countable noun such as “place” needs a determiner: “a place where…”.' }
  ],
  part3: [
    { title: 'Work out the word class first', questions: [1, 2, 4, 5, 6], body: 'Look at the position of the gap. After “improve” or “is” you need a noun; before a noun you need an adjective; before a verb you usually need an adverb.' },
    { title: '“Worth” takes an -ing form', questions: [7], body: 'Use “worth considering”, “worth visiting”, etc. The -ing form follows “worth” even though the meaning is passive.' },
    { title: 'Effect or affect?', questions: [8], body: '“Effect” is the noun meaning result; “affect” is normally the verb meaning to influence. “Have a positive effect on” is the phrase used here.' },
    { title: 'Derivation changes meaning', questions: [3], body: '“Harm” plus the suffix “-ful” gives the adjective “harmful”, which is followed by “to”.' }
  ],
  part4: [
    { title: 'Phrasal verbs: the particle matters', questions: [2, 5], body: '“Look into” means investigate, while “look after” means take care of. “Make up an excuse” is fixed — you cannot “do up” an excuse.' },
    { title: 'Verb + noun partnerships', questions: [1, 3, 4], body: 'Learn common pairs as units: “widely welcomed”, “collect data”, “a great success”. A wrong option often makes grammatical sense but is not idiomatic.' },
    { title: 'Adjectives that look similar', questions: [6], body: '“Conflicting” describes statements that disagree with each other; “confusing” describes something that makes a person confused.' }
  ],
  part5: [
    { title: 'Match meaning, not identical words', questions: [1, 2, 3, 4, 5, 6], body: 'Questions use paraphrase: “motivated by” matches “wanted to”, and “practical reason” matches “needed … for work”. Look for synonyms, not word-for-word repeats.' },
    { title: 'Notice time and cause markers', questions: [2, 3, 4], body: 'Words such as “until”, “only when”, “because” and “after” often signal the exact point the question is testing.' },
    { title: 'Track reference words', questions: [5], body: '“This helped most” refers back to a method mentioned earlier in the same text. Follow “this”, “it” and “they” back to their source.' }
  ],
  part6: [
    { title: 'Reference words look backwards', questions: [1, 2, 3, 5], body: '“This”, “these” and “the schemes” must refer to something in the previous sentence. Check that the reference has a clear target.' },
    { title: 'Linkers show direction', questions: [2, 6, 7], body: '“As a result” gives a consequence, “however” signals contrast, and “this is why” gives a response to a problem.' },
    { title: 'One sentence opens each new topic', questions: [4], body: 'A new paragraph usually starts with a general statement before the example. Here the environmental-benefits sentence comes before the bike-sharing example.' }
  ],
  part7: [
    { title: 'Underline the exact match in the text', questions: [1, 3, 5, 7, 8, 10], body: 'Questions paraphrase a single phrase: “with my sister” means a family member, and “exhausting” means physically demanding. Find the phrase before choosing.' },
    { title: 'Watch for near misses', questions: [2, 4, 6, 9], body: 'Several texts may mention similar topics. Check the detail: who helped whom, who found what rewarding, and who saw what.' },
    { title: 'Each text can be used twice', questions: [1, 10], body: 'Do not eliminate a text after one match. In Part 7 each text usually matches two statements.' }
  ],
  part8: [
    { title: 'Separate fact from the writer’s view', questions: [1, 4], body: 'Main-idea questions ask for the writer’s argument, not a detail. Look for evaluative words such as “vital” or “crucial”.' },
    { title: 'Use the exact wording for detail questions', questions: [2, 3, 5], body: 'Find the sentence that states the fact (“most forgetting happens in the first hour”) and match it directly to the option.' },
    { title: 'Infer from contrast markers', questions: [6], body: '“Interestingly” and “but” introduce a shift. The final paragraph turns forgetting from a problem into a possible creative advantage.' }
  ]
};

/* Shared metadata for every version of a part. P(n, content) builds a part
   object from metadata plus that version's exercise content. */
const PART_META = FCE_PARTS_V1.map((part) => ({
  id: part.id,
  number: part.number,
  title: part.title,
  skill: part.skill,
  description: part.description,
  instructions: part.instructions,
  recommendedMinutes: part.recommendedMinutes,
  type: part.type
}));

function P(number, content) {
  return Object.assign({}, PART_META[number - 1], content);
}

const TESTS = { test1: FCE_PARTS_V1 };

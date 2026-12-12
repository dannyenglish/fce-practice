/* Additional full papers for Tests 2–5, plus version-neutral grammar notes. */

GRAMMAR_NOTES = {
  part1: [
    { title: 'Collocations are learned as chunks', questions: [1, 2, 5, 6, 7], body: 'Choose the word that naturally goes with the words around it — verb + preposition, adjective + noun and so on. Check an example sentence rather than translating directly.' },
    { title: 'Transitive or intransitive?', questions: [3], body: 'Some verbs take a direct object; others do not. Look carefully at what follows the gap before choosing the verb.' },
    { title: 'Adverbs describe how something is done', questions: [4], body: 'An adverb modifies a verb. If the word after the gap is a verb, check that your answer is an adverb that makes sense in context.' },
    { title: 'Countable vs uncountable nouns', questions: [8], body: 'Uncountable nouns cannot take “a/an” or a plural ending. Decide whether the noun can be counted before choosing.' }
  ],
  part2: [
    { title: 'Linking words carry the logic', questions: [1, 2, 5, 8], body: 'Choose linkers by meaning: cause, contrast, result or reported speech. Read the whole sentence before deciding.' },
    { title: 'Comparatives need their partner', questions: [3], body: 'If you see “than”, the word before it must be comparative. Check the form of the adjective or adverb.' },
    { title: 'Prepositions after nouns and adjectives', questions: [4, 7], body: 'Learn which preposition follows a noun or adjective as a single unit, rather than choosing it in isolation.' },
    { title: 'Articles before singular countable nouns', questions: [6], body: 'A singular countable noun normally needs a determiner such as “a” or “the”.' }
  ],
  part3: [
    { title: 'Work out the word class first', questions: [1, 2, 4, 5, 6], body: 'Look at the position of the gap: a noun often follows an article or a verb like “improve”; an adjective comes before a noun; an adverb usually comes before a verb.' },
    { title: '“Worth” takes an -ing form', questions: [7], body: 'After “worth”, use the -ing form even when the meaning is passive.' },
    { title: 'Check suffixes carefully', questions: [3], body: 'A single letter can change the word class or meaning. Check endings such as -ful, -ous, -tion and -ly.' },
    { title: 'Derivation can change meaning', questions: [8], body: 'Prefixes and suffixes may reverse or alter meaning. Always check that the formed word fits the sense of the sentence.' }
  ],
  part4: [
    { title: 'Phrasal verbs: the particle matters', questions: [2, 5], body: 'A different particle gives a completely different meaning. Check the whole phrasal verb in context.' },
    { title: 'Verb + noun partnerships', questions: [1, 3, 4], body: 'Learn common pairs as units. A wrong option may make grammatical sense but sound unnatural to a native speaker.' },
    { title: 'Adjectives that look similar', questions: [6], body: 'Check the precise meaning of near-synonyms; the context usually makes only one of them correct.' }
  ],
  part5: [
    { title: 'Match meaning, not identical words', questions: [1, 2, 3, 4, 5, 6], body: 'Questions paraphrase the text. Look for synonyms and similar expressions rather than word-for-word repeats.' },
    { title: 'Notice time and cause markers', questions: [2, 3, 4], body: 'Words such as “until”, “only when”, “because” and “after” often signal the exact detail being tested.' },
    { title: 'Track reference words', questions: [5], body: 'Follow “this”, “it” and “they” back to what they refer to earlier in the text.' }
  ],
  part6: [
    { title: 'Reference words look backwards', questions: [1, 2, 3, 5], body: '“This”, “these” and “the …” must refer to something already mentioned. Check that the reference has a clear target.' },
    { title: 'Linkers show direction', questions: [2, 6, 7], body: '“As a result” gives a consequence, “however” signals contrast, and “this is why” gives a reason or response.' },
    { title: 'One sentence opens each new topic', questions: [4], body: 'A new paragraph usually begins with a general statement before specific examples.' }
  ],
  part7: [
    { title: 'Underline the exact match in the text', questions: [1, 3, 5, 7, 8, 10], body: 'Find the phrase that matches the statement, even when it is expressed in different words.' },
    { title: 'Watch for near misses', questions: [2, 4, 6, 9], body: 'Several texts may share a topic. Check the specific detail the question asks about.' },
    { title: 'Each text can be used twice', questions: [1, 10], body: 'Do not eliminate a text after one match; in Part 7 each text usually matches two statements.' }
  ],
  part8: [
    { title: 'Separate fact from the writer’s view', questions: [1, 4], body: 'Main-idea questions ask for the writer’s argument, not a detail. Look for evaluative language.' },
    { title: 'Use exact wording for detail questions', questions: [2, 3, 5], body: 'Locate the sentence that states the fact and match it directly to the option.' },
    { title: 'Infer from contrast markers', questions: [6], body: '“But”, “however” and “interestingly” signal a shift in the writer’s point.' }
  ]
};

TESTS.test2 = [
  P(1, {
    segments: [
      { text: 'Boredom has a bad reputation, but it may be ' }, { gap: 1 },
      { text: ' to our brains. When we are not ' }, { gap: 2 },
      { text: ' by screens or tasks, the mind is free to wander. This daydreaming can help us ' }, { gap: 3 },
      { text: ' problems creatively.\n\nResearchers define boredom as a state in which we want to be ' }, { gap: 4 },
      { text: ' but cannot. Far from being a waste of time, it can ' }, { gap: 5 },
      { text: ' us to set new goals. A study found that people who reported frequent boredom were more likely to ' }, { gap: 6 },
      { text: ' up new hobbies.\n\nOf course, boredom can be ' }, { gap: 7 },
      { text: ' if it lasts too long. The trick is to allow short periods of it without ' }, { gap: 8 },
      { text: ' for a phone.' }
    ],
    gaps: {
      1: { options: ['capable', 'doubtful', 'beneficial', 'familiar'], answer: 'C', explanation: '“Beneficial to” is the correct collocation; the other adjectives do not fit the meaning.' },
      2: { options: ['attracted', 'distracted', 'contracted', 'extracted'], answer: 'B', explanation: '“Distracted by” means your attention is taken away by something.' },
      3: { options: ['soften', 'loosen', 'weaken', 'solve'], answer: 'D', explanation: 'You “solve” a problem; the other verbs change the meaning.' },
      4: { options: ['entertained', 'educated', 'employed', 'equipped'], answer: 'A', explanation: 'Boredom is the wish to be entertained but inability to be.' },
      5: { options: ['make', 'let', 'encourage', 'have'], answer: 'C', explanation: 'Only “encourage” fits the pattern “encourage somebody to do something”.' },
      6: { options: ['make', 'take', 'do', 'get'], answer: 'B', explanation: '“Take up a hobby” is the fixed phrasal verb meaning to start an activity.' },
      7: { options: ['helpful', 'useful', 'careful', 'harmful'], answer: 'D', explanation: 'The contrast “of course” signals a negative side: boredom can be harmful.' },
      8: { options: ['reaching', 'arriving', 'aiming', 'pointing'], answer: 'A', explanation: '“Reach for a phone” means to stretch out your hand to take it.' }
    }
  }),

  P(2, {
    segments: [
      { text: 'Many people claim they have a poor memory for names, but this can be improved. The first step is to pay ' }, { gap: 1 },
      { text: ' when you are introduced. Repeat the name immediately: “Nice to meet you, Anna.” This simple act makes it easier to ' }, { gap: 2 },
      { text: ' it later.\n\nIt also helps to connect the name ' }, { gap: 3 },
      { text: ' something you already know. If you meet a person called Baker, picture a baker. The stranger the image, the ' }, { gap: 4 },
      { text: ' likely you are to forget it.\n\nIf you fail to catch a name, ask the person to repeat it rather than ' }, { gap: 5 },
      { text: ' embarrassed. Most people are happy to say it again. Finally, use the name in conversation a few minutes ' }, { gap: 6 },
      { text: '. By the end of the day, the name will feel ' }, { gap: 7 },
      { text: ' to you — and you will no longer need to ' }, { gap: 8 },
      { text: ' at your notes.' }
    ],
    gaps: {
      1: { answer: 'attention', alternatives: [], explanation: '“Pay attention” is the fixed expression.' },
      2: { answer: 'remember', alternatives: ['recall'], explanation: 'An infinitive verb is needed after “makes it easier to”.' },
      3: { answer: 'with', alternatives: ['to'], explanation: '“Connect A with B” is the standard preposition pattern.' },
      4: { answer: 'less', alternatives: [], explanation: 'The comparative structure “the … the …” needs “less likely” here.' },
      5: { answer: 'feeling', alternatives: ['feel'], explanation: 'After “rather than” an -ing form is natural: “rather than feeling embarrassed”.' },
      6: { answer: 'later', alternatives: [], explanation: '“A few minutes later” refers to a short time afterwards.' },
      7: { answer: 'familiar', alternatives: [], explanation: 'After “feel” we need an adjective; “familiar” means well known.' },
      8: { answer: 'look', alternatives: [], explanation: '“Look at your notes” is the verb + preposition combination.' }
    }
  }),

  P(3, {
    segments: [
      { text: 'Fast fashion has made clothes cheaper, but the environmental ' }, { gap: 1 },
      { text: ' are serious. Producing a single cotton shirt requires a surprisingly ' }, { gap: 2 },
      { text: ' amount of water. Many factories operate with poor ' }, { gap: 3 },
      { text: ', and workers are often ' }, { gap: 4 },
      { text: ' very little. Brands must become more ' }, { gap: 5 },
      { text: ' about where their clothes are made. This is a ' }, { gap: 6 },
      { text: ' problem, but consumers can make a ' }, { gap: 7 },
      { text: ' by buying less and keeping clothes longer. Repairing a favourite item is a practical ' }, { gap: 8 },
      { text: '.' }
    ],
    gaps: {
      1: { prompt: 'CONSEQUENT', answer: 'consequences', alternatives: [], explanation: 'A plural noun is needed after “the environmental” and before “are”.' },
      2: { prompt: 'MASS', answer: 'massive', alternatives: [], explanation: 'An adjective is needed before the noun “amount”.' },
      3: { prompt: 'SAFE', answer: 'safety', alternatives: [], explanation: 'A noun is needed after the preposition “with”.' },
      4: { prompt: 'PAY', answer: 'paid', alternatives: [], explanation: 'A past participle is needed after “are” in the passive.' },
      5: { prompt: 'TRANSPARENCY', answer: 'transparent', alternatives: [], explanation: 'An adjective is needed after “become”.' },
      6: { prompt: 'CHALLENGE', answer: 'challenging', alternatives: [], explanation: 'An adjective is needed before the noun “problem”.' },
      7: { prompt: 'DIFFERENT', answer: 'difference', alternatives: [], explanation: '“Make a difference” is a fixed phrase; a noun is needed after “a”.' },
      8: { prompt: 'SOLVE', answer: 'solution', alternatives: [], explanation: 'A noun is needed after “a practical”.' }
    }
  }),

  P(4, {
    questions: [
      { id: 1, text: 'The plan was ___ because of a lack of funding.', options: ['called up', 'called in', 'called off', 'called on'], answer: 'C', explanation: '“Call off” means to cancel an event or plan.' },
      { id: 2, text: 'She has a ___ memory for faces.', options: ['noticeable', 'remarkable', 'apparent', 'evident'], answer: 'B', explanation: '“A remarkable memory” is the natural collocation for an unusually good memory.' },
      { id: 3, text: 'The new law will come into ___ next month.', options: ['result', 'outcome', 'consequence', 'effect'], answer: 'D', explanation: '“Come into effect” is the fixed phrase meaning to start operating.' },
      { id: 4, text: 'He apologised ___ interrupting the meeting.', options: ['for', 'about', 'of', 'with'], answer: 'A', explanation: '“Apologise for” is followed by the action you are sorry for.' },
      { id: 5, text: 'We must ___ advantage of the good weather.', options: ['make', 'get', 'take', 'put'], answer: 'C', explanation: '“Take advantage of” is fixed; “make advantage” is incorrect.' },
      { id: 6, text: 'The new policy has been ___ by many employees.', options: ['blamed', 'criticised', 'accused', 'charged'], answer: 'B', explanation: '“Criticised by” is correct here; “accused” and “charged” need different structures.' }
    ]
  }),

  P(5, {
    texts: [
      { label: 'A', title: 'Nina', body: 'I cycle to work because it is faster than the bus and I arrive feeling awake. The only problem is rain.' },
      { label: 'B', title: 'Oliver', body: 'I take the train and use the journey to read. It is the only quiet time I have all day.' },
      { label: 'C', title: 'Fatima', body: 'I work from home, so I do not commute at all. I miss the walk to the office sometimes.' },
      { label: 'D', title: 'Leo', body: 'I drive, but I am trying to use the car less. Traffic jams make me stressed.' }
    ],
    questions: [
      { id: 1, text: 'Who uses travel time for reading?', answer: 'B', explanation: 'Oliver reads during his train journey.' },
      { id: 2, text: 'Who says cycling is quicker than the bus?', answer: 'A', explanation: 'Nina says cycling is faster than the bus.' },
      { id: 3, text: 'Who misses part of a former routine?', answer: 'C', explanation: 'Fatima misses the walk to the office.' },
      { id: 4, text: 'Who wants to use the car less?', answer: 'D', explanation: 'Leo is trying to reduce his driving.' },
      { id: 5, text: 'Who finds the weather frustrating?', answer: 'A', explanation: 'Nina says the only problem with cycling is rain.' },
      { id: 6, text: 'Who describes the journey as peaceful?', answer: 'B', explanation: 'Oliver calls the train the only quiet time of his day.' }
    ]
  }),

  P(6, {
    sentences: [
      { label: 'A', text: 'This changed when faster ships were introduced.' },
      { label: 'B', text: 'Only rich people could afford it at that time.' },
      { label: 'C', text: 'It was first cultivated in China, where it was valued for its taste.' },
      { label: 'D', text: 'Families gathered around it to talk and relax.' },
      { label: 'E', text: 'The new drink quickly became fashionable among the wealthy.' },
      { label: 'F', text: 'Many people prefer coffee to tea today.' },
      { label: 'G', text: 'Production therefore spread to other parts of the world.' },
      { label: 'H', text: 'Tea also played an important role in social life.' }
    ],
    segments: [
      { text: 'Tea is now the most popular drink in the world after water, but its history is surprisingly narrow. ' }, { gap: 1 },
      { text: ' It was drunk there for centuries before it reached Europe in the seventeenth century. ' }, { gap: 2 },
      { text: '\n\nAt first, tea was expensive because it had to be shipped a long way. ' }, { gap: 3 },
      { text: ' ' }, { gap: 4 },
      { text: ' By the nineteenth century, tea had become affordable for ordinary people.\n\n' }, { gap: 5 },
      { text: ' In Britain, it was originally seen as a luxury, but it soon became a daily habit. ' }, { gap: 6 },
      { text: '\n\nToday, tea is grown in many countries, not just in China and India. ' }, { gap: 7 },
      { text: ' However, the way it is served differs greatly from place to place.' }
    ],
    gaps: {
      1: { answer: 'C', explanation: '“It was first cultivated in China” is picked up by “drunk there” in the next sentence.' },
      2: { answer: 'E', explanation: 'The fashion among wealthy people leads into the paragraph about expense.' },
      3: { answer: 'B', explanation: 'This follows naturally from the statement that tea was expensive.' },
      4: { answer: 'A', explanation: '“This changed” contrasts with the earlier situation; faster ships made tea cheaper.' },
      5: { answer: 'H', explanation: 'A new paragraph starts with the general idea of tea’s social role.' },
      6: { answer: 'D', explanation: '“Families gathered around it” develops the social-life idea.' },
      7: { answer: 'G', explanation: '“Therefore” links worldwide production to the fact that tea is grown in many countries. Sentence F is the extra one.' }
    }
  }),

  P(7, {
    texts: [
      { label: 'A', title: 'Clara', body: 'I go to a music festival every summer with friends. The best part is discovering new bands; the worst is sleeping in a tent.' },
      { label: 'B', title: 'Dragan', body: 'Our village festival involves a race with barrels of wine. It sounds strange, but the whole town takes part.' },
      { label: 'C', title: 'Mei', body: 'I help organise a lantern festival. Watching hundreds of lights rise into the sky never gets boring.' },
      { label: 'D', title: 'Samuel', body: 'I do not like crowds, so I prefer small local fairs where you can talk to the stallholders.' },
      { label: 'E', title: 'Aisha', body: 'At our festival, everyone cooks a dish from their family. I always look forward to the shared meal.' }
    ],
    questions: [
      { id: 1, text: 'Who enjoys an unusual local tradition?', answer: 'B', explanation: 'Dragan describes a race with barrels of wine.' },
      { id: 2, text: 'Who dislikes the accommodation?', answer: 'A', explanation: 'Clara says the worst part is sleeping in a tent.' },
      { id: 3, text: 'Who describes a visual spectacle?', answer: 'C', explanation: 'Mei watches hundreds of lanterns rise into the sky.' },
      { id: 4, text: 'Who prefers an event where people can chat?', answer: 'D', explanation: 'Samuel likes small fairs where you can talk to stallholders.' },
      { id: 5, text: 'Who looks forward to eating together?', answer: 'E', explanation: 'Aisha looks forward to the shared meal.' },
      { id: 6, text: 'Who goes with a group of friends?', answer: 'A', explanation: 'Clara goes to the festival with friends.' },
      { id: 7, text: 'Who helps to run the event?', answer: 'C', explanation: 'Mei helps organise the lantern festival.' },
      { id: 8, text: 'Who says the whole community takes part?', answer: 'B', explanation: 'Dragan says the whole town takes part.' },
      { id: 9, text: 'Who avoids large crowds?', answer: 'D', explanation: 'Samuel does not like crowds.' },
      { id: 10, text: 'Who discovers new music?', answer: 'A', explanation: 'Clara enjoys discovering new bands.' }
    ]
  }),

  P(8, {
    passage: `Laughter is one of the most mysterious human behaviours. We laugh at jokes, but we also laugh when we are nervous, relieved or even in pain. Scientists believe it began as a signal between our ancestors long before language developed.

One theory is that laughter originally warned others of danger. A sudden laugh could tell the group that a threat was not serious after all. Over time, it may have become a way of strengthening social bonds. When people laugh together, their brains release chemicals associated with trust.

This explains why laughing alone is rare. Most laughter happens in conversation, often after something quite ordinary rather than a formal joke. Studies show that people are far more likely to laugh when they are with others than when they are by themselves.

Laughter also has physical effects. It increases breathing and relaxes muscles, and some researchers claim it can reduce stress. However, it is not a cure for illness, and experts warn against treating it as one.

Whatever its origins, laughter remains a powerful social tool. It can turn an awkward moment into a shared one — and that may be its most useful function.`,
    questions: [
      { id: 1, text: 'What does the first paragraph suggest about laughter?', options: ['It is only a response to jokes.', 'It is a sign of weakness.', 'It developed before speech.', 'It is unique to humans.'], answer: 'C', explanation: 'The text says it began “long before language developed”.' },
      { id: 2, text: 'According to one theory, early laughter…', options: ['frightened enemies', 'signalled that danger was not real', 'replaced language completely', 'was used while hunting'], answer: 'B', explanation: 'A laugh could tell the group that a threat was not serious.' },
      { id: 3, text: 'What happens when people laugh together?', options: ['They become more competitive.', 'Their breathing slows down.', 'They usually stop talking.', 'Chemicals linked to trust are released.'], answer: 'D', explanation: 'The text mentions chemicals associated with trust.' },
      { id: 4, text: 'The writer says most laughter occurs…', options: ['with other people', 'in formal jokes', 'alone', 'during exercise'], answer: 'A', explanation: 'Most laughter happens in conversation with others.' },
      { id: 5, text: 'What is the writer’s attitude to claims that laughter cures illness?', options: ['Supportive', 'Curious', 'Indifferent', 'Doubtful'], answer: 'D', explanation: 'The writer says it is not a cure and warns against treating it as one.' },
      { id: 6, text: 'What is the main idea of the last paragraph?', options: ['Laughter is difficult to study.', 'Laughter helps people connect.', 'Laughter should be used less.', 'Laughter has physical benefits.'], answer: 'B', explanation: 'The final paragraph stresses laughter as a social tool that creates shared moments.' }
    ]
  })
];

TESTS.test3 = [
  P(1, {
    segments: [
      { text: 'Cities are finding space for nature in surprising places. Rooftops, empty corners and even old car parks are being turned into gardens, and the results are ' }, { gap: 1 },
      { text: '.\n\nThese small green spaces can ' }, { gap: 2 },
      { text: ' the temperature of a neighbourhood and provide a home for insects. They also give residents a chance to ' }, { gap: 3 },
      { text: ' with their neighbours, which is important in crowded cities.\n\nHowever, urban gardening is not always ' }, { gap: 4 },
      { text: '. Soil can be contaminated, and plants may need more ' }, { gap: 5 },
      { text: ' than expected. Experts advise starting with a few ' }, { gap: 6 },
      { text: ' plants rather than trying to grow everything at once.\n\nPerhaps the greatest benefit is ' }, { gap: 7 },
      { text: ': watching something grow can make city life feel less rushed. For many people, a small plot is a reminder that nature is never far ' }, { gap: 8 },
      { text: '.' }
    ],
    gaps: {
      1: { options: ['depressingly', 'doubtfully', 'carefully', 'impressive'], answer: 'D', explanation: 'A positive adjective is needed after “the results are”.' },
      2: { options: ['lower', 'narrow', 'shorten', 'loosen'], answer: 'A', explanation: '“Lower the temperature” is the correct verb + object combination.' },
      3: { options: ['link', 'join', 'connect', 'combine'], answer: 'C', explanation: '“Connect with somebody” means to form a relationship.' },
      4: { options: ['straightforward', 'forward', 'upward', 'outward'], answer: 'A', explanation: '“Not always straightforward” means not always simple or easy.' },
      5: { options: ['attention', 'care', 'notice', 'regard'], answer: 'B', explanation: 'Plants need “care”; the other nouns do not fit here.' },
      6: { options: ['simple', 'complex', 'delicate', 'rare'], answer: 'A', explanation: 'Beginners are advised to start with simple plants.' },
      7: { options: ['physical', 'psychological', 'chemical', 'technical'], answer: 'B', explanation: 'The benefit described is mental well-being, so “psychological” fits.' },
      8: { options: ['off', 'out', 'away', 'beyond'], answer: 'C', explanation: '“Far away” is the fixed phrase.' }
    }
  }),

  P(2, {
    segments: [
      { text: 'Yawning is something everybody does, yet scientists still disagree about ' }, { gap: 1 },
      { text: ' it happens. One old idea was that yawning brings more oxygen into the lungs, ' }, { gap: 2 },
      { text: ' experiments have not supported this.\n\nA more recent theory links yawning ' }, { gap: 3 },
      { text: ' brain temperature. When we yawn, the flow of cool air may help the brain stay ' }, { gap: 4 },
      { text: '. This could explain why we yawn more when we are tired.\n\nYawning is also contagious: seeing someone else yawn often makes us do ' }, { gap: 5 },
      { text: ' too. Researchers believe this is connected ' }, { gap: 6 },
      { text: ' the way humans copy each other’s behaviour. Interestingly, children under four rarely ' }, { gap: 7 },
      { text: ' infected by yawning, which suggests the response develops with age.\n\nSo the next time you yawn in a meeting, remember that you are taking part ' }, { gap: 8 },
      { text: ' a very old human tradition.' }
    ],
    gaps: {
      1: { answer: 'why', alternatives: [], explanation: '“Disagree about why it happens” introduces a reason.' },
      2: { answer: 'but', alternatives: ['however'], explanation: 'A contrast is needed between the old idea and the experiments.' },
      3: { answer: 'to', alternatives: ['with'], explanation: '“Link A to B” is the standard pattern.' },
      4: { answer: 'cool', alternatives: [], explanation: '“Stay cool” fits the reference to cool air.' },
      5: { answer: 'so', alternatives: ['it'], explanation: '“Do so” avoids repeating the verb “yawn”.' },
      6: { answer: 'with', alternatives: ['to'], explanation: '“Connected with/to” introduces what the behaviour is related to.' },
      7: { answer: 'get', alternatives: ['become'], explanation: '“Get infected” is the natural informal passive.' },
      8: { answer: 'in', alternatives: [], explanation: '“Take part in” is the fixed phrase.' }
    }
  }),

  P(3, {
    segments: [
      { text: 'Working from home has become common, but it requires a high level of ' }, { gap: 1 },
      { text: '. Without clear boundaries, it is easy to lose ' }, { gap: 2 },
      { text: '. Noise and family members can create constant ' }, { gap: 3 },
      { text: ', so many people use headphones.\n\nGood ' }, { gap: 4 },
      { text: ' with colleagues is essential. Employers also need to offer ' }, { gap: 5 },
      { text: ' about working hours. The biggest challenge for some workers is ' }, { gap: 6 },
      { text: ', especially if they live alone.\n\nThose who are most ' }, { gap: 7 },
      { text: ' usually keep regular hours and take short breaks. Over time, a ' }, { gap: 8 },
      { text: ' of habits makes working from home much easier.' }
    ],
    gaps: {
      1: { prompt: 'ORGANISE', answer: 'organisation', alternatives: [], explanation: 'A noun is needed after “a high level of”.' },
      2: { prompt: 'EFFICIENT', answer: 'efficiency', alternatives: [], explanation: 'A noun is needed after the verb “lose”.' },
      3: { prompt: 'DISTRACT', answer: 'distractions', alternatives: [], explanation: 'A plural noun follows “constant” and the verb “create”.' },
      4: { prompt: 'COMMUNICATE', answer: 'communication', alternatives: [], explanation: 'A noun is needed after the adjective “Good”.' },
      5: { prompt: 'FLEXIBLE', answer: 'flexibility', alternatives: [], explanation: 'A noun is needed after the verb “offer”.' },
      6: { prompt: 'ISOLATE', answer: 'isolation', alternatives: [], explanation: 'A noun is needed after “the biggest challenge … is”.' },
      7: { prompt: 'PRODUCT', answer: 'productive', alternatives: [], explanation: 'An adjective is needed after “most”.' },
      8: { prompt: 'CONSISTENT', answer: 'consistency', alternatives: [], explanation: 'A noun is needed after “a”.' }
    }
  }),

  P(4, {
    questions: [
      { id: 1, text: 'She ___ her glasses and looked at the map.', options: ['put off', 'put on', 'put up', 'put away'], answer: 'B', explanation: '“Put on glasses” means to start wearing them.' },
      { id: 2, text: 'The museum is ___ to visitors on Mondays.', options: ['shut', 'locked', 'barred', 'closed'], answer: 'D', explanation: '“Closed to visitors” is the natural expression.' },
      { id: 3, text: 'The hotel offers a ___ view of the sea.', options: ['wide', 'broad', 'panoramic', 'extensive'], answer: 'C', explanation: '“A panoramic view” is the fixed collocation.' },
      { id: 4, text: 'We need to ___ a decision by Friday.', options: ['do', 'give', 'take', 'make'], answer: 'D', explanation: '“Make a decision” is the standard phrase.' },
      { id: 5, text: 'He ___ smoking last year.', options: ['gave in', 'gave up', 'gave out', 'gave away'], answer: 'B', explanation: '“Give up smoking” means to stop.' },
      { id: 6, text: 'The report is ___ of any serious errors.', options: ['free', 'clear', 'empty', 'lacking'], answer: 'A', explanation: '“Free of” means without something unwanted.' }
    ]
  }),

  P(5, {
    texts: [
      { label: 'A', title: 'Hanna', body: 'I study best in the library because it is silent. I use headphones only when the air conditioning is loud.' },
      { label: 'B', title: 'Ravi', body: 'I work at the kitchen table. It is noisy, but I can stop easily when my family needs me.' },
      { label: 'C', title: 'Elsa', body: 'I go to a café with strong coffee and background music. The noise actually helps me concentrate.' },
      { label: 'D', title: 'Tom', body: 'I rent a small room near campus because my home is too crowded. I only go there for exams.' }
    ],
    questions: [
      { id: 1, text: 'Who deliberately chooses a noisy place?', answer: 'C', explanation: 'Elsa says noise helps her concentrate.' },
      { id: 2, text: 'Who studies where there is complete quiet?', answer: 'A', explanation: 'Hanna chooses the library because it is silent.' },
      { id: 3, text: 'Who is often interrupted by others?', answer: 'B', explanation: 'Ravi stops when his family needs him.' },
      { id: 4, text: 'Who has a separate place for intensive study?', answer: 'D', explanation: 'Tom only goes to his rented room for exams.' },
      { id: 5, text: 'Who uses headphones for a specific reason?', answer: 'A', explanation: 'Hanna uses them when the air conditioning is loud.' },
      { id: 6, text: 'Who says music helps them focus?', answer: 'C', explanation: 'Elsa goes to a café with background music.' }
    ]
  }),

  P(6, {
    sentences: [
      { label: 'A', text: 'For the first time, information could travel widely.' },
      { label: 'B', text: 'This process took weeks for a single book.' },
      { label: 'C', text: 'It was a slow and carefully controlled craft.' },
      { label: 'D', text: 'Books became cheaper and more available.' },
      { label: 'E', text: 'The technology spread across Europe within decades.' },
      { label: 'F', text: 'Some printers were accused of spreading dangerous ideas.' },
      { label: 'G', text: 'Each letter could be reused in different words.' },
      { label: 'H', text: 'Handmade books were considered more beautiful.' }
    ],
    segments: [
      { text: 'Before the fifteenth century, books in Europe were copied by hand. ' }, { gap: 1 },
      { text: ' As a result, they were expensive and only wealthy people could own them.\n\nAround 1440, Johannes Gutenberg developed a printing press with movable metal letters. ' }, { gap: 2 },
      { text: ' This meant that a page could be produced far more quickly than before.\n\n' }, { gap: 3 },
      { text: ' Printers could now make many copies of the same text. Ideas spread faster than ever. ' }, { gap: 4 },
      { text: '\n\nThe change was not immediate. ' }, { gap: 5 },
      { text: ' Many people continued to value handwritten books. Gradually, however, printed books became common in homes and schools.\n\n' }, { gap: 6 },
      { text: ' Today, printing is taken for granted, but at the time it transformed how people learned. ' }, { gap: 7 },
      { text: '' }
    ],
    gaps: {
      1: { answer: 'B', explanation: 'The slow process explains why books were expensive.' },
      2: { answer: 'G', explanation: 'Reusable letters explain the faster production mentioned next.' },
      3: { answer: 'D', explanation: 'Cheaper books lead into the statement about making many copies.' },
      4: { answer: 'A', explanation: 'Widely travelling information follows from ideas spreading faster.' },
      5: { answer: 'C', explanation: 'The slow craft supports the idea that change was not immediate.' },
      6: { answer: 'E', explanation: 'The technology spreading across Europe leads into its modern status.' },
      7: { answer: 'F', explanation: 'This final point about dangerous ideas closes the paragraph. Sentence H is the extra one.' }
    }
  }),

  P(7, {
    texts: [
      { label: 'A', title: 'Elena', body: 'I swim every morning before work. It is the only hour of the day when nobody can contact me.' },
      { label: 'B', title: 'Marcus', body: 'I joined a basketball team at university. I was not very good, but the training gave me confidence.' },
      { label: 'C', title: 'Aiko', body: 'I prefer walking in the hills to going to a gym. The views make the effort worthwhile.' },
      { label: 'D', title: 'Noah', body: 'I watch football with my dad every weekend. I do not play, but I know every player’s name.' },
      { label: 'E', title: 'Sofia', body: 'I tried yoga once and found it too slow. Now I do running instead, which suits me better.' }
    ],
    questions: [
      { id: 1, text: 'Who values uninterrupted time?', answer: 'A', explanation: 'Elena says nobody can contact her while she swims.' },
      { id: 2, text: 'Who gained self-belief from a team sport?', answer: 'B', explanation: 'Marcus says training gave him confidence.' },
      { id: 3, text: 'Who enjoys a sport for the scenery?', answer: 'C', explanation: 'Aiko walks in the hills for the views.' },
      { id: 4, text: 'Who follows a sport rather than playing it?', answer: 'D', explanation: 'Noah watches football with his dad.' },
      { id: 5, text: 'Who changed activity after trying something else?', answer: 'E', explanation: 'Sofia moved from yoga to running.' },
      { id: 6, text: 'Who exercises before starting work?', answer: 'A', explanation: 'Elena swims every morning before work.' },
      { id: 7, text: 'Who was not naturally talented at their sport?', answer: 'B', explanation: 'Marcus says he was not very good at basketball.' },
      { id: 8, text: 'Who finds gyms unappealing?', answer: 'C', explanation: 'Aiko prefers walking in the hills to going to a gym.' },
      { id: 9, text: 'Who shares a weekly routine with a relative?', answer: 'D', explanation: 'Noah watches football with his dad every weekend.' },
      { id: 10, text: 'Who prefers a faster activity?', answer: 'E', explanation: 'Sofia found yoga too slow and now runs.' }
    ]
  }),

  P(8, {
    passage: `In a world full of noise, silence is often treated as something missing. Yet researchers are finding that quiet time may be essential for attention and creativity.

The brain does not switch off when we are idle. Instead, it begins to make connections between ideas that seem unrelated. This is why solutions to difficult problems sometimes arrive in the shower or during a walk, rather than at a desk.

Modern life leaves little room for such idleness. Many people fill every spare moment with music or their phones. Studies suggest that this habit can make it harder to think deeply, because the brain rarely gets a chance to wander.

Silence is not always comfortable. When external noise disappears, we may become aware of our own thoughts and worries. Some people find this unpleasant and quickly reach for a distraction.

Nevertheless, schools and workplaces are beginning to recognise the value of quiet. A few minutes of silence before a task can improve focus. It seems that doing nothing may, in fact, be one of the most useful things we can do.`,
    questions: [
      { id: 1, text: 'What happens in the brain during idle time?', options: ['It stops working.', 'It becomes tired.', 'It ignores problems.', 'It makes new connections.'], answer: 'D', explanation: 'The text says the brain makes connections between unrelated ideas.' },
      { id: 2, text: 'Why do solutions often arrive in the shower?', options: ['The brain is relaxed and free to wander.', 'Showers are the quietest place.', 'People think harder there.', 'Problems are simpler then.'], answer: 'A', explanation: 'The writer links everyday moments to the brain wandering freely.' },
      { id: 3, text: 'What does the writer say about filling spare moments with phones?', options: ['It improves memory.', 'It reduces deep thinking.', 'It is recommended by researchers.', 'It makes people calmer.'], answer: 'B', explanation: 'Studies suggest it makes deep thinking harder.' },
      { id: 4, text: 'Why can silence be uncomfortable?', options: ['It is too loud.', 'It lasts too long.', 'It forces people to face their thoughts.', 'It is bad for concentration.'], answer: 'C', explanation: 'We become aware of our own thoughts and worries.' },
      { id: 5, text: 'What is happening in schools and workplaces?', options: ['They are recognising quiet’s value.', 'They are adding more noise.', 'They are banning phones.', 'They are reducing breaks.'], answer: 'A', explanation: 'The final paragraph says they are beginning to recognise the value of quiet.' },
      { id: 6, text: 'What is the main message?', options: ['Noise is always harmful.', 'Silence is a valuable thinking tool.', 'People should work longer hours.', 'Creativity cannot be taught.'], answer: 'B', explanation: 'The text argues that quiet time supports attention and creativity.' }
    ]
  })
];

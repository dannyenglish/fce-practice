/* A2 Flyers papers — versions 2 and 3, using the real Reading and Writing task types. */

FLYERS_TESTS.test2 = [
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
    wordBank: ['camera', 'captain', 'cave', 'desert', 'flashlight', 'island', 'jacket', 'key', 'lunchbox', 'mountain', 'ocean', 'pocket', 'robot', 'ticket', 'whale'],
    segments: [
      { text: '1. You use this to take photos: ' }, { gap: 1 },
      { text: '\n\n2. This very big animal lives in the sea: ' }, { gap: 2 },
      { text: '\n\n3. You need this to open a locked door: ' }, { gap: 3 },
      { text: '\n\n4. This is land with water all around it: ' }, { gap: 4 },
      { text: '\n\n5. This is a place under the ground where you can hide: ' }, { gap: 5 },
      { text: '\n\n6. You carry your food in this to school: ' }, { gap: 6 },
      { text: '\n\n7. This machine can move and work by itself: ' }, { gap: 7 },
      { text: '\n\n8. You use this to see in the dark: ' }, { gap: 8 },
      { text: '\n\n9. This is a very high piece of land: ' }, { gap: 9 },
      { text: '\n\n10. This is part of a coat where you put your hands: ' }, { gap: 10 }
    ],
    gaps: {
      1: { answer: 'camera', alternatives: [], explanation: 'You use a camera to take photographs.' },
      2: { answer: 'whale', alternatives: [], explanation: 'A whale is a very large sea animal.' },
      3: { answer: 'key', alternatives: [], explanation: 'A key opens a locked door.' },
      4: { answer: 'island', alternatives: [], explanation: 'An island is land with water all around it.' },
      5: { answer: 'cave', alternatives: [], explanation: 'A cave is a hole or space under the ground.' },
      6: { answer: 'lunchbox', alternatives: [], explanation: 'You carry food to school in a lunchbox.' },
      7: { answer: 'robot', alternatives: [], explanation: 'A robot is a machine that can work by itself.' },
      8: { answer: 'flashlight', alternatives: ['torch'], explanation: 'A flashlight gives you light in the dark.' },
      9: { answer: 'mountain', alternatives: [], explanation: 'A mountain is a very high piece of land.' },
      10: { answer: 'pocket', alternatives: [], explanation: 'A pocket is part of a coat where you put your hands.' }
    }
  },
  {
    id: 'part2',
    number: 2,
    title: 'Complete the conversation',
    skill: 'Reading',
    description: 'Choose the correct missing lines to complete a conversation about a party.',
    instructions: 'Complete the conversation. For each gap, choose the correct line, A–H. There are three lines you do not need.',
    recommendedMinutes: 5,
    type: 'gapped-text',
    sentences: [
      { label: 'A', text: 'At six o’clock.' },
      { label: 'B', text: 'Yes, I bought it yesterday.' },
      { label: 'C', text: 'To the park.' },
      { label: 'D', text: 'No, only my three friends.' },
      { label: 'E', text: 'I would like a chocolate cake.' },
      { label: 'F', text: 'We can play football there.' },
      { label: 'G', text: 'It finishes at half past three.' },
      { label: 'H', text: 'It is on Saturday.' }
    ],
    segments: [
      { text: 'Mum: When is your party?\n\nTheo: ' }, { gap: 1 },
      { text: '\n\nMum: What would you like to eat?\n\nTheo: ' }, { gap: 2 },
      { text: '\n\nMum: Where will you go?\n\nTheo: ' }, { gap: 3 },
      { text: '\n\nMum: What time will it start?\n\nTheo: ' }, { gap: 4 },
      { text: '\n\nMum: Have you got a present for your friend?\n\nTheo: ' }, { gap: 5 }
    ],
    gaps: {
      1: { answer: 'H', explanation: '“When is your party?” asks for a day: “It is on Saturday”.' },
      2: { answer: 'E', explanation: 'The question asks what he would like to eat: “a chocolate cake”.' },
      3: { answer: 'C', explanation: '“Where will you go?” is answered with a place: “To the park”.' },
      4: { answer: 'A', explanation: '“What time” needs a time: “At six o’clock”.' },
      5: { answer: 'B', explanation: '“Have you got…?” is answered by “Yes, I bought it yesterday”.' }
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
    wordBank: ['bright', 'clouds', 'moon', 'sky', 'stars', 'telescope', 'warm'],
    segmentsTitle: 'Text',
    segments: [
      { text: 'Last night we sat outside and looked at the ' }, { gap: 1 },
      { text: '. The ' }, { gap: 2 },
      { text: ' was very big and ' }, { gap: 3 },
      { text: '. We could see hundreds of ' }, { gap: 4 },
      { text: '. Dad took out his ' }, { gap: 5 },
      { text: ' and showed us a planet. It was not cold; the air was ' }, { gap: 6 },
      { text: '.' }
    ],
    gaps: {
      1: { answer: 'sky', alternatives: [], explanation: 'You look at the sky to see the stars.' },
      2: { answer: 'moon', alternatives: [], explanation: 'The moon was big in the night sky.' },
      3: { answer: 'bright', alternatives: [], explanation: '“Bright” is an adjective describing the moon.' },
      4: { answer: 'stars', alternatives: [], explanation: '“Hundreds of” is followed by a plural noun.' },
      5: { answer: 'telescope', alternatives: [], explanation: 'You look through a telescope at planets.' },
      6: { answer: 'warm', alternatives: [], explanation: 'The air was warm, so it was not cold.' }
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
      { text: 'Yesterday, Lisa ' }, { gap: 1 },
      { text: ' a new robot in a toy shop. It ' }, { gap: 2 },
      { text: ' speak and dance. Lisa ' }, { gap: 3 },
      { text: ' it very much, but she ' }, { gap: 4 },
      { text: ' only five pounds. Her mum said, “You can ' }, { gap: 5 },
      { text: ' for it. If you help me every day, I will ' }, { gap: 6 },
      { text: ' you some money.” Lisa ' }, { gap: 7 },
      { text: ' for two weeks. At last, she ' }, { gap: 8 },
      { text: ' the robot home. She was so ' }, { gap: 9 },
      { text: ' that she danced with it in the garden. Now the robot ' }, { gap: 10 },
      { text: ' her clean her room.' }
    ],
    gaps: {
      1: { options: ['see', 'saw', 'sees'], answer: 'B', explanation: '“Yesterday” needs the past form “saw”.' },
      2: { options: ['can', 'could', 'can’t'], answer: 'B', explanation: 'The past of “can” is “could”.' },
      3: { options: ['like', 'liked', 'likes'], answer: 'B', explanation: 'The story is in the past: “she liked it”.' },
      4: { options: ['has', 'had', 'have'], answer: 'B', explanation: '“Had” is the past of “have”.' },
      5: { options: ['save', 'saved', 'saving'], answer: 'A', explanation: 'After “can” we use the infinitive: “can save”.' },
      6: { options: ['give', 'gave', 'given'], answer: 'A', explanation: 'After “will” we use the infinitive: “will give”.' },
      7: { options: ['work', 'worked', 'works'], answer: 'B', explanation: '“For two weeks” in a past story needs “worked”.' },
      8: { options: ['took', 'takes', 'taking'], answer: 'A', explanation: '“Took” is the past of “take”.' },
      9: { options: ['excited', 'exciting', 'excite'], answer: 'A', explanation: 'Lisa felt excited, so we use the adjective “excited”.' },
      10: { options: ['help', 'helps', 'helped'], answer: 'B', explanation: '“Now” needs the present simple, and “the robot” is singular: “helps”.' }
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
    passage: `The night camp

Every year, our family goes camping in the forest. We sleep in a yellow tent. Last year, I forgot my torch, so I could not read at night. My sister had a small lamp, but it was not very bright.

On Saturday evening, we heard a strange noise outside the tent. We were a little afraid. My dad went out and found a small fox. It was looking for food. We took a photo of it and then went back to sleep.`,
    segments: [
      { text: '1. The family goes camping in the ' }, { gap: 1 }, { text: ' every year.' },
      { text: '\n\n2. They sleep in a ' }, { gap: 2 }, { text: ' tent.' },
      { text: '\n\n3. The writer forgot their ' }, { gap: 3 }, { text: ' last year.' },
      { text: '\n\n4. The sister’s lamp was not very ' }, { gap: 4 }, { text: '.' },
      { text: '\n\n5. They heard a strange noise on ' }, { gap: 5 }, { text: ' evening.' },
      { text: '\n\n6. Dad found a small ' }, { gap: 6 }, { text: ' outside the tent.' },
      { text: '\n\n7. The fox was looking for ' }, { gap: 7 }, { text: '.' }
    ],
    gaps: {
      1: { answer: 'forest', alternatives: [], explanation: 'The family goes camping in the forest.' },
      2: { answer: 'yellow', alternatives: [], explanation: 'The tent is yellow.' },
      3: { answer: 'torch', alternatives: ['flashlight'], explanation: 'The writer forgot the torch, so they could not read.' },
      4: { answer: 'bright', alternatives: [], explanation: 'The sister’s lamp was not very bright.' },
      5: { answer: 'Saturday', alternatives: [], explanation: 'They heard the noise on Saturday evening.' },
      6: { answer: 'fox', alternatives: [], explanation: 'Dad found a small fox outside the tent.' },
      7: { answer: 'food', alternatives: [], explanation: 'The fox was looking for food.' }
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
      { text: 'Dear Diary,\n\nToday our class ' }, { gap: 1 },
      { text: ' to a space exhibition. We ' }, { gap: 2 },
      { text: ' a real rocket and watched a film about the moon. I ' }, { gap: 3 },
      { text: ' a question about Mars. The guide said, “Perhaps one day you will ' }, { gap: 4 },
      { text: ' there.” I cannot ' }, { gap: 5 },
      { text: '!\n\nLove,\nTheo' }
    ],
    gaps: {
      1: { answer: 'went', alternatives: [], explanation: '“Went to a space exhibition” is the past of “go”.' },
      2: { answer: 'saw', alternatives: [], explanation: '“Saw” is the past of “see”.' },
      3: { answer: 'asked', alternatives: [], explanation: 'You “ask a question”.' },
      4: { answer: 'travel', alternatives: ['go', 'fly'], explanation: 'After “will” we use the infinitive: “will travel there”.' },
      5: { answer: 'wait', alternatives: [], explanation: '“I cannot wait” means the writer is very excited.' }
    }
  }
];

FLYERS_TESTS.test3 = [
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
    wordBank: ['beach', 'boat', 'crab', 'goggles', 'lifeguard', 'lighthouse', 'map', 'postcard', 'sandcastle', 'seafood', 'shell', 'surfboard', 'towel', 'wave', 'whale'],
    segments: [
      { text: '1. You wear these to see clearly under the water: ' }, { gap: 1 },
      { text: '\n\n2. This person helps swimmers in the sea: ' }, { gap: 2 },
      { text: '\n\n3. You build this with sand at the beach: ' }, { gap: 3 },
      { text: '\n\n4. This small animal has a hard shell and walks on the sand: ' }, { gap: 4 },
      { text: '\n\n5. You dry yourself with this after swimming: ' }, { gap: 5 },
      { text: '\n\n6. You ride on this when you surf: ' }, { gap: 6 },
      { text: '\n\n7. This tall building has a light to help ships: ' }, { gap: 7 },
      { text: '\n\n8. You send this to a friend when you are on holiday: ' }, { gap: 8 },
      { text: '\n\n9. This piece of paper shows you where to go: ' }, { gap: 9 },
      { text: '\n\n10. This is the water that moves towards the beach: ' }, { gap: 10 }
    ],
    gaps: {
      1: { answer: 'goggles', alternatives: [], explanation: 'Goggles protect your eyes when you swim under water.' },
      2: { answer: 'lifeguard', alternatives: [], explanation: 'A lifeguard looks after swimmers.' },
      3: { answer: 'sandcastle', alternatives: [], explanation: 'You build a sandcastle from sand.' },
      4: { answer: 'crab', alternatives: [], explanation: 'A crab has a hard shell and walks on the sand.' },
      5: { answer: 'towel', alternatives: [], explanation: 'You dry yourself with a towel.' },
      6: { answer: 'surfboard', alternatives: [], explanation: 'You ride a surfboard on the water.' },
      7: { answer: 'lighthouse', alternatives: [], explanation: 'A lighthouse has a light that guides ships.' },
      8: { answer: 'postcard', alternatives: [], explanation: 'You send a postcard when you are on holiday.' },
      9: { answer: 'map', alternatives: [], explanation: 'A map shows you where to go.' },
      10: { answer: 'wave', alternatives: [], explanation: 'A wave moves towards the beach.' }
    }
  },
  {
    id: 'part2',
    number: 2,
    title: 'Complete the conversation',
    skill: 'Reading',
    description: 'Choose the correct missing lines to complete a conversation about a beach day.',
    instructions: 'Complete the conversation. For each gap, choose the correct line, A–H. There are three lines you do not need.',
    recommendedMinutes: 5,
    type: 'gapped-text',
    sentences: [
      { label: 'A', text: 'Yes, I put it in my bag.' },
      { label: 'B', text: 'At ten o’clock.' },
      { label: 'C', text: 'To the beach.' },
      { label: 'D', text: 'No, the sea is quite calm today.' },
      { label: 'E', text: 'I would like to swim.' },
      { label: 'F', text: 'We can have lunch at the café.' },
      { label: 'G', text: 'Bring your towel, please.' },
      { label: 'H', text: 'My friend is meeting us there.' }
    ],
    segments: [
      { text: 'Dad: Where are we going?\n\nNina: ' }, { gap: 1 },
      { text: '\n\nDad: What would you like to do first?\n\nNina: ' }, { gap: 2 },
      { text: '\n\nDad: Is it dangerous to swim here?\n\nNina: ' }, { gap: 3 },
      { text: '\n\nDad: Have you got your sun hat?\n\nNina: ' }, { gap: 4 },
      { text: '\n\nDad: What time shall we meet?\n\nNina: ' }, { gap: 5 }
    ],
    gaps: {
      1: { answer: 'C', explanation: '“Where are we going?” is answered with “To the beach”.' },
      2: { answer: 'E', explanation: 'She answers with what she would like to do: swim.' },
      3: { answer: 'D', explanation: 'The question asks if it is dangerous, so she says the sea is calm.' },
      4: { answer: 'A', explanation: '“Have you got…?” takes “Yes, I put it in my bag”.' },
      5: { answer: 'B', explanation: '“What time” needs a time: “At ten o’clock”.' }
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
    wordBank: ['bags', 'beach', 'birds', 'clean', 'picked', 'rubbish', 'shells'],
    segmentsTitle: 'Text',
    segments: [
      { text: 'On Saturday, our club went to the ' }, { gap: 1 },
      { text: '. We walked along the sand and ' }, { gap: 2 },
      { text: ' up all the ' }, { gap: 3 },
      { text: '. My sister put the bottles in black ' }, { gap: 4 },
      { text: '. We also counted the ' }, { gap: 5 },
      { text: ' near the rocks. At the end, the beach was ' }, { gap: 6 },
      { text: ' again.' }
    ],
    gaps: {
      1: { answer: 'beach', alternatives: [], explanation: 'The club went to the beach.' },
      2: { answer: 'picked', alternatives: [], explanation: '“Picked up” is the past of “pick up”.' },
      3: { answer: 'rubbish', alternatives: [], explanation: 'They collected the rubbish on the sand.' },
      4: { answer: 'bags', alternatives: [], explanation: 'The plural “bags” matches “the bottles”.' },
      5: { answer: 'birds', alternatives: [], explanation: 'They counted birds near the rocks.' },
      6: { answer: 'clean', alternatives: [], explanation: 'After “was” we need the adjective “clean”.' }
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
      { text: 'Last summer, Ben and his sister ' }, { gap: 1 },
      { text: ' on the beach. They ' }, { gap: 2 },
      { text: ' a bottle with a note inside. The note was a ' }, { gap: 3 },
      { text: ' with a big X. “Let’s follow it!” Ben ' }, { gap: 4 },
      { text: '. They walked ' }, { gap: 5 },
      { text: ' the rocks and came to a small cave. Inside there was a wooden ' }, { gap: 6 },
      { text: '. They opened it and ' }, { gap: 7 },
      { text: ' some old coins. A man was ' }, { gap: 8 },
      { text: ' near the cave. “Those coins are mine,” he said, but then he ' }, { gap: 9 },
      { text: ' and gave them one coin each. It was the best ' }, { gap: 10 },
      { text: ' of their holiday.' }
    ],
    gaps: {
      1: { options: ['walk', 'were walking', 'walks'], answer: 'B', explanation: 'The past continuous describes what they were doing.' },
      2: { options: ['find', 'found', 'finds'], answer: 'B', explanation: '“Found” is the past of “find”.' },
      3: { options: ['map', 'book', 'letter'], answer: 'A', explanation: 'A note with a big X is a map.' },
      4: { options: ['said', 'say', 'says'], answer: 'A', explanation: '“Said” is the past of “say”.' },
      5: { options: ['over', 'in', 'by'], answer: 'A', explanation: 'They walked over the rocks to reach the cave.' },
      6: { options: ['box', 'bag', 'door'], answer: 'A', explanation: 'They found a wooden box in the cave.' },
      7: { options: ['see', 'saw', 'seen'], answer: 'B', explanation: '“Saw” is the past of “see”.' },
      8: { options: ['stand', 'stood', 'standing'], answer: 'C', explanation: 'After “was” we use the ing-form: “was standing”.' },
      9: { options: ['laugh', 'laughed', 'laughing'], answer: 'B', explanation: '“Laughed” is the past of “laugh”.' },
      10: { options: ['day', 'time', 'story'], answer: 'A', explanation: 'The phrase is “the best day of their holiday”.' }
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
    passage: `At the seaside

Every August, my family visits my grandparents at the seaside. We always stay in their small house near the beach. In the mornings, my grandfather takes us out in his boat.

Last year, I saw a dolphin next to the boat. It jumped out of the water twice. My sister took a photo, but the photo was not very good. In the afternoons we built sandcastles and collected shells. In the evenings we ate fish and chips.`,
    segments: [
      { text: '1. The family visits their grandparents every ' }, { gap: 1 }, { text: '.' },
      { text: '\n\n2. Their house is near the ' }, { gap: 2 }, { text: '.' },
      { text: '\n\n3. Grandfather takes them out in his ' }, { gap: 3 }, { text: ' in the mornings.' },
      { text: '\n\n4. The writer saw a ' }, { gap: 4 }, { text: ' next to the boat.' },
      { text: '\n\n5. It jumped out of the water ' }, { gap: 5 }, { text: '.' },
      { text: '\n\n6. They collected shells in the ' }, { gap: 6 }, { text: '.' },
      { text: '\n\n7. They ate fish and chips in the ' }, { gap: 7 }, { text: '.' }
    ],
    gaps: {
      1: { answer: 'August', alternatives: [], explanation: 'The family visits in August every year.' },
      2: { answer: 'beach', alternatives: ['sea'], explanation: 'The house is near the beach.' },
      3: { answer: 'boat', alternatives: [], explanation: 'Grandfather takes them out in his boat.' },
      4: { answer: 'dolphin', alternatives: [], explanation: 'The writer saw a dolphin next to the boat.' },
      5: { answer: 'twice', alternatives: ['two times'], explanation: 'It jumped out of the water twice.' },
      6: { answer: 'afternoons', alternatives: ['afternoon'], explanation: 'They built sandcastles and collected shells in the afternoons.' },
      7: { answer: 'evenings', alternatives: ['evening'], explanation: 'They ate fish and chips in the evenings.' }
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
      { text: 'Dear Diary,\n\nWe ' }, { gap: 1 },
      { text: ' at the seaside for one week. The weather ' }, { gap: 2 },
      { text: ' sunny every day. I ' }, { gap: 3 },
      { text: ' in the sea with my dad, but the water was cold. Yesterday we ' }, { gap: 4 },
      { text: ' a sandcastle with my sister. It was huge! I hope we can come ' }, { gap: 5 },
      { text: ' next year.\n\nLove,\nAnna' }
    ],
    gaps: {
      1: { answer: 'stayed', alternatives: [], explanation: '“Stayed” is the past of “stay”.' },
      2: { answer: 'was', alternatives: [], explanation: '“The weather was sunny” describes the past weather.' },
      3: { answer: 'swam', alternatives: [], explanation: '“Swam” is the past of “swim”.' },
      4: { answer: 'built', alternatives: ['made'], explanation: '“Built a sandcastle” means made one.' },
      5: { answer: 'back', alternatives: ['again'], explanation: '“Come back next year” means return next year.' }
    }
  }
];

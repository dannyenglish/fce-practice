/* Pre A1 Starters and A1 Movers papers.
   Every question has a picture, a very short sentence and three word choices.
   Five versions are made from shared pools with a fixed step, so no server or
   random seed is needed and a cloud sync never changes the questions. */

const STARTERS_STORAGE_KEY = 'starters-practice-progress-v1';
const MOVERS_STORAGE_KEY = 'movers-practice-progress-v1';

function kidsQuestion(picture, alt, text, options, answerIndex, explanation) {
  return { picture, alt, text, options, answer: 'ABC'[answerIndex], explanation };
}

/* Pick `size` different questions from a pool with a co-prime step. */
function kidsPick(pool, size, offset) {
  const step = pool.length % 7 === 0 ? 5 : 7;
  return Array.from({ length: size }, (_, index) => pool[(offset * 3 + index * step) % pool.length]);
}

function kidsNumbered(pool, size, offset) {
  return kidsPick(pool, size, offset).map((question, index) => {
    const correctWord = question.options['ABC'.indexOf(question.answer)];
    const shift = (offset + index) % question.options.length;
    const options = question.options.slice(shift).concat(question.options.slice(0, shift));
    return Object.assign({}, question, {
      id: index + 1,
      options,
      answer: 'ABC'[options.indexOf(correctWord)]
    });
  });
}

function kidsPart(config, pool, offset) {
  return Object.assign({}, config, { questions: kidsNumbered(pool, config.questionCount, offset) });
}

/* ---------------- Pre A1 Starters ---------------- */

const STARTERS_WORDS = [
  kidsQuestion('cat', 'a cat', 'This is a ____.', ['cat', 'dog', 'bird'], 0, 'This is a cat.'),
  kidsQuestion('dog', 'a dog', 'This is a ____.', ['dog', 'cat', 'fish'], 0, 'This is a dog.'),
  kidsQuestion('bird', 'a bird', 'This is a ____.', ['bird', 'duck', 'cat'], 0, 'This is a bird.'),
  kidsQuestion('fish', 'a fish', 'This is a ____.', ['fish', 'bird', 'dog'], 0, 'This is a fish.'),
  kidsQuestion('cow', 'a cow', 'This is a ____.', ['cow', 'cat', 'dog'], 0, 'This is a cow.'),
  kidsQuestion('duck', 'a duck', 'This is a ____.', ['duck', 'bird', 'fish'], 0, 'This is a duck.'),
  kidsQuestion('apple', 'an apple', 'This is an ____.', ['apple', 'egg', 'hat'], 0, 'This is an apple.'),
  kidsQuestion('banana', 'a banana', 'This is a ____.', ['banana', 'apple', 'egg'], 0, 'This is a banana.'),
  kidsQuestion('egg', 'an egg', 'This is an ____.', ['egg', 'apple', 'bag'], 0, 'This is an egg.'),
  kidsQuestion('bread', 'bread', 'This is ____.', ['bread', 'cake', 'milk'], 0, 'This is bread.'),
  kidsQuestion('bus', 'a bus', 'This is a ____.', ['bus', 'car', 'bike'], 0, 'This is a bus.'),
  kidsQuestion('car', 'a car', 'This is a ____.', ['car', 'bus', 'train'], 0, 'This is a car.'),
  kidsQuestion('bike', 'a bike', 'This is a ____.', ['bike', 'bus', 'car'], 0, 'This is a bike.'),
  kidsQuestion('book', 'a book', 'This is a ____.', ['book', 'bag', 'hat'], 0, 'This is a book.'),
  kidsQuestion('bag', 'a bag', 'This is a ____.', ['bag', 'book', 'cup'], 0, 'This is a bag.'),
  kidsQuestion('hat', 'a hat', 'This is a ____.', ['hat', 'bag', 'shoes'], 0, 'This is a hat.'),
  kidsQuestion('ball', 'a ball', 'This is a ____.', ['ball', 'box', 'kite'], 0, 'This is a ball.'),
  kidsQuestion('sun', 'the sun', 'This is the ____.', ['sun', 'cat', 'tree'], 0, 'This is the sun.'),
  kidsQuestion('tree', 'a tree', 'This is a ____.', ['tree', 'box', 'hat'], 0, 'This is a tree.'),
  kidsQuestion('flower', 'a flower', 'This is a ____.', ['flower', 'tree', 'box'], 0, 'This is a flower.'),
  kidsQuestion('cup', 'a cup', 'This is a ____.', ['cup', 'hat', 'bag'], 0, 'This is a cup.'),
  kidsQuestion('house', 'a house', 'This is a ____.', ['house', 'tree', 'car'], 0, 'This is a house.')
];

const STARTERS_YESNO = [
  kidsQuestion('cat', 'a cat', 'It is a cat.', ['Yes', 'No'], 0, 'Yes. This is a cat.'),
  kidsQuestion('dog', 'a dog', 'It is a cat.', ['Yes', 'No'], 1, 'No. This is a dog.'),
  kidsQuestion('apple', 'an apple', 'It is an apple.', ['Yes', 'No'], 0, 'Yes. This is an apple.'),
  kidsQuestion('banana', 'a banana', 'It is an apple.', ['Yes', 'No'], 1, 'No. This is a banana.'),
  kidsQuestion('bus', 'a bus', 'It is a bus.', ['Yes', 'No'], 0, 'Yes. This is a bus.'),
  kidsQuestion('car', 'a car', 'It is a bus.', ['Yes', 'No'], 1, 'No. This is a car.'),
  kidsQuestion('sun', 'the sun', 'It is the sun.', ['Yes', 'No'], 0, 'Yes. This is the sun.'),
  kidsQuestion('kite', 'a kite', 'It is a kite.', ['Yes', 'No'], 0, 'Yes. This is a kite.'),
  kidsQuestion('boy', 'a boy', 'He is a boy.', ['Yes', 'No'], 0, 'Yes. He is a boy.'),
  kidsQuestion('girl', 'a girl', 'He is a boy.', ['Yes', 'No'], 1, 'No. She is a girl.'),
  kidsQuestion('fish', 'a fish', 'It is a fish.', ['Yes', 'No'], 0, 'Yes. This is a fish.'),
  kidsQuestion('bird', 'a bird', 'It is a fish.', ['Yes', 'No'], 1, 'No. This is a bird.'),
  kidsQuestion('book', 'a book', 'This is a book.', ['Yes', 'No'], 0, 'Yes. This is a book.'),
  kidsQuestion('bag', 'a bag', 'This is a book.', ['Yes', 'No'], 1, 'No. This is a bag.'),
  kidsQuestion('hat', 'a hat', 'It is a hat.', ['Yes', 'No'], 0, 'Yes. This is a hat.'),
  kidsQuestion('shoes', 'shoes', 'It is a hat.', ['Yes', 'No'], 1, 'No. Shoes.'),
  kidsQuestion('milk', 'milk', 'I like milk.', ['Yes', 'No'], 0, 'Yes. I like milk.'),
  kidsQuestion('egg', 'an egg', 'I like milk.', ['Yes', 'No'], 1, 'No. This is an egg.'),
  kidsQuestion('cake', 'a cake', 'I like cake.', ['Yes', 'No'], 0, 'Yes. I like cake.'),
  kidsQuestion('bread', 'bread', 'I like cake.', ['Yes', 'No'], 1, 'No. This is bread.'),
  kidsQuestion('ball', 'a ball', 'I have a ball.', ['Yes', 'No'], 0, 'Yes. I have a ball.'),
  kidsQuestion('bike', 'a bike', 'I have a ball.', ['Yes', 'No'], 1, 'No. This is a bike.')
];

const STARTERS_GAPS = [
  kidsQuestion('eat', 'eat', 'I like ____.', ['apple', 'bus', 'hat'], 0, 'He likes the apple.'),
  kidsQuestion('drink', 'drink', 'I like ____.', ['milk', 'bag', 'car'], 0, 'She likes milk.'),
  kidsQuestion('cat', 'a cat', 'It is a ____.', ['cat', 'dog', 'bird'], 0, 'This is a cat.'),
  kidsQuestion('dog', 'a dog', 'It is a ____.', ['dog', 'cat', 'fish'], 0, 'This is a dog.'),
  kidsQuestion('sun', 'the sun', 'Look at the ____.', ['sun', 'cat', 'tree'], 0, 'Look at the sun.'),
  kidsQuestion('tree', 'a tree', 'Look at the ____.', ['tree', 'box', 'hat'], 0, 'Look at the tree.'),
  kidsQuestion('ball', 'a ball', 'I have a ____.', ['ball', 'book', 'cup'], 0, 'I have a ball.'),
  kidsQuestion('book', 'a book', 'I have a ____.', ['book', 'bag', 'hat'], 0, 'I have a book.'),
  kidsQuestion('chair', 'a chair', 'Sit on the ____.', ['chair', 'box', 'bed'], 0, 'Sit on the chair.'),
  kidsQuestion('bed', 'a bed', 'This is a ____.', ['bed', 'chair', 'cup'], 0, 'This is a bed.'),
  kidsQuestion('egg', 'an egg', 'This is an ____.', ['egg', 'apple', 'hat'], 0, 'This is an egg.'),
  kidsQuestion('banana', 'a banana', 'This is a ____.', ['banana', 'apple', 'egg'], 0, 'This is a banana.'),
  kidsQuestion('bus', 'a bus', 'I go on the ____.', ['bus', 'bag', 'hat'], 0, 'I go on the bus.'),
  kidsQuestion('bike', 'a bike', 'I go on the ____.', ['bike', 'bus', 'bag'], 0, 'I go on the bike.'),
  kidsQuestion('fish', 'a fish', 'I can see a ____.', ['fish', 'bird', 'cat'], 0, 'I can see a fish.'),
  kidsQuestion('bird', 'a bird', 'I can see a ____.', ['bird', 'fish', 'dog'], 0, 'I can see a bird.'),
  kidsQuestion('house', 'a house', 'This is my ____.', ['house', 'tree', 'car'], 0, 'This is my house.'),
  kidsQuestion('flower', 'a flower', 'I like the ____.', ['flower', 'tree', 'sun'], 0, 'I like the flower.'),
  kidsQuestion('cake', 'a cake', 'I like ____.', ['cake', 'bus', 'hat'], 0, 'I like cake.'),
  kidsQuestion('cup', 'a cup', 'This is my ____.', ['cup', 'bag', 'hat'], 0, 'This is my cup.'),
  kidsQuestion('hat', 'a hat', 'I like your ____.', ['hat', 'bag', 'shoes'], 0, 'I like your hat.'),
  kidsQuestion('kite', 'a kite', 'Look at the ____.', ['kite', 'box', 'cup'], 0, 'Look at the kite.')
];

const STARTERS_PART_CONFIG = [
  {
    id: 'part1', number: 1, title: 'Picture word', skill: 'Word', type: 'reading-mc',
    description: 'Look at a picture. Tick a word.',
    instructions: 'Look at the picture. Tick the right word.',
    questionsTitle: 'Look and tick', recommendedMinutes: 4, questionCount: 5
  },
  {
    id: 'part2', number: 2, title: 'Yes or no', skill: 'Reading', type: 'reading-mc',
    description: 'Read a sentence. Tick Yes or No.',
    instructions: 'Look at the picture. Read. Tick Yes or No.',
    questionsTitle: 'Read and tick', recommendedMinutes: 4, questionCount: 5
  },
  {
    id: 'part3', number: 3, title: 'Tick a word', skill: 'Reading', type: 'reading-mc',
    description: 'Look. Read. Tick a word.',
    instructions: 'Look. Read. Tick a word.',
    questionsTitle: 'Look and choose', recommendedMinutes: 5, questionCount: 5
  }
];

function startersTest(version) {
  const offset = version - 1;
  return STARTERS_PART_CONFIG.map((config, index) => {
    const pool = index === 0 ? STARTERS_WORDS : index === 1 ? STARTERS_YESNO : STARTERS_GAPS;
    return kidsPart(config, pool, offset + index);
  });
}

const STARTERS_TESTS = {
  test1: startersTest(1), test2: startersTest(2), test3: startersTest(3),
  test4: startersTest(4), test5: startersTest(5)
};

const STARTERS_GRAMMAR_NOTES = {};

/* ---------------- A1 Movers ---------------- */

const MOVERS_WORDS = [
  kidsQuestion('doctor', 'a doctor', 'A ____ helps you.', ['doctor', 'driver', 'farmer'], 0, 'A doctor helps you.'),
  kidsQuestion('driver', 'a driver', 'A ____ drives a bus.', ['driver', 'doctor', 'farmer'], 0, 'A driver drives a bus.'),
  kidsQuestion('farmer', 'a farmer', 'A ____ works on a farm.', ['farmer', 'doctor', 'driver'], 0, 'A farmer works on a farm.'),
  kidsQuestion('dentist', 'a dentist', 'A ____ looks at your teeth.', ['dentist', 'doctor', 'driver'], 0, 'A dentist looks at your teeth.'),
  kidsQuestion('acrobat', 'an acrobat', 'An ____ can jump.', ['acrobat', 'clown', 'dancer'], 0, 'An acrobat can jump.'),
  kidsQuestion('clown', 'a clown', 'A ____ makes you laugh.', ['clown', 'acrobat', 'dancer'], 0, 'A clown makes you laugh.'),
  kidsQuestion('dancer', 'a dancer', 'A ____ can dance.', ['dancer', 'doctor', 'driver'], 0, 'A dancer can dance.'),
  kidsQuestion('dolphin', 'a dolphin', 'A ____ can swim.', ['dolphin', 'dog', 'fish'], 0, 'A dolphin can swim.'),
  kidsQuestion('dragon', 'a dragon', 'A ____ can fly.', ['dragon', 'dog', 'bird'], 0, 'A dragon can fly.'),
  kidsQuestion('elephant', 'an elephant', 'An ____ is very big.', ['elephant', 'cat', 'dog'], 0, 'An elephant is very big.'),
  kidsQuestion('snake', 'a snake', 'A ____ has no legs.', ['snake', 'dog', 'cat'], 0, 'A snake has no legs.'),
  kidsQuestion('turtle', 'a turtle', 'A ____ is slow.', ['turtle', 'fish', 'bird'], 0, 'A turtle is slow.'),
  kidsQuestion('lion', 'a lion', 'A ____ is brave.', ['lion', 'cat', 'duck'], 0, 'A lion is brave.'),
  kidsQuestion('cloud', 'a cloud', 'You can see a ____ in the sky.', ['cloud', 'tree', 'car'], 0, 'You can see a cloud in the sky.'),
  kidsQuestion('umbrella', 'an umbrella', 'Take your ____.', ['umbrella', 'hat', 'coat'], 0, 'Take your umbrella.'),
  kidsQuestion('cinema', 'a cinema', 'We go to the ____.', ['cinema', 'school', 'park'], 0, 'We go to the cinema.'),
  kidsQuestion('bus-stop', 'a bus stop', 'Wait at the ____.', ['bus stop', 'park', 'school'], 0, 'Wait at the bus stop.'),
  kidsQuestion('kitchen', 'a kitchen', 'You cook in the ____.', ['kitchen', 'bedroom', 'bathroom'], 0, 'You cook in the kitchen.'),
  kidsQuestion('garden', 'a garden', 'Flowers grow in the ____.', ['garden', 'school', 'park'], 0, 'Flowers grow in the garden.'),
  kidsQuestion('mountain', 'a mountain', 'You can climb a ____.', ['mountain', 'tree', 'chair'], 0, 'You can climb a mountain.'),
  kidsQuestion('beach', 'a beach', 'We play on the ____.', ['beach', 'bed', 'box'], 0, 'We play on the beach.'),
  kidsQuestion('river', 'a river', 'You can swim in a ____.', ['river', 'box', 'bag'], 0, 'You can swim in a river.')
];

const MOVERS_PREPOSITIONS = [
  kidsQuestion('cat-on-box', 'a cat on a box', 'The cat is ____ the box.', ['on', 'in', 'under'], 0, 'The cat is on the box.'),
  kidsQuestion('cat-in-box', 'a cat in a box', 'The cat is ____ the box.', ['in', 'on', 'under'], 0, 'The cat is in the box.'),
  kidsQuestion('cat-under-box', 'a cat under a box', 'The cat is ____ the box.', ['under', 'on', 'in'], 0, 'The cat is under the box.'),
  kidsQuestion('bird-in-tree', 'a bird in a tree', 'The bird is ____ the tree.', ['in', 'on', 'under'], 0, 'The bird is in the tree.'),
  kidsQuestion('dog-behind-car', 'a dog behind a car', 'The dog is ____ the car.', ['behind', 'in', 'on'], 0, 'The dog is behind the car.'),
  kidsQuestion('boy-on-bike', 'a boy on a bike', 'The boy is ____ a bike.', ['on', 'in', 'under'], 0, 'The boy is on a bike.'),
  kidsQuestion('girl-under-umbrella', 'a girl under an umbrella', 'The girl is ____ an umbrella.', ['under', 'on', 'in'], 0, 'The girl is under an umbrella.'),
  kidsQuestion('big-dog', 'a big dog', 'The dog is ____.', ['big', 'small', 'happy'], 0, 'The dog is big.'),
  kidsQuestion('small-cat', 'a small cat', 'The cat is ____.', ['small', 'big', 'sad'], 0, 'The cat is small.'),
  kidsQuestion('happy-boy', 'a happy boy', 'The boy is ____.', ['happy', 'sad', 'tired'], 0, 'The boy is happy.'),
  kidsQuestion('sad-girl', 'a sad girl', 'The girl is ____.', ['sad', 'happy', 'busy'], 0, 'The girl is sad.'),
  kidsQuestion('long-pencil', 'a long pencil', 'The pencil is ____.', ['long', 'short', 'small'], 0, 'The pencil is long.'),
  kidsQuestion('short-pencil', 'a short pencil', 'The pencil is ____.', ['short', 'long', 'big'], 0, 'The pencil is short.'),
  kidsQuestion('hot-sun', 'a hot sun', 'The sun is ____.', ['hot', 'cold', 'sad'], 0, 'The sun is hot.'),
  kidsQuestion('clean-room', 'a clean room', 'The room is ____.', ['clean', 'dirty', 'happy'], 0, 'The room is clean.'),
  kidsQuestion('dirty-room', 'a dirty room', 'The room is ____.', ['dirty', 'clean', 'new'], 0, 'The room is dirty.'),
  kidsQuestion('new-book', 'a new book', 'The book is ____.', ['new', 'old', 'big'], 0, 'The book is new.'),
  kidsQuestion('old-book', 'an old book', 'The book is ____.', ['old', 'new', 'long'], 0, 'The book is old.'),
  kidsQuestion('fast-train', 'a fast train', 'The train is ____.', ['fast', 'slow', 'small'], 0, 'The train is fast.'),
  kidsQuestion('slow-bike', 'a slow bike', 'The bike is ____.', ['slow', 'fast', 'tall'], 0, 'The bike is slow.'),
  kidsQuestion('tall-boy', 'a tall boy', 'The boy is ____.', ['tall', 'short', 'young'], 0, 'The boy is tall.'),
  kidsQuestion('young-boy', 'a young boy', 'The boy is ____.', ['young', 'old', 'sad'], 0, 'The boy is young.'),
  kidsQuestion('brave-boy', 'a brave boy', 'The boy is ____.', ['brave', 'afraid', 'slow'], 0, 'The boy is brave.'),
  kidsQuestion('afraid-boy', 'an afraid boy', 'The boy is ____.', ['afraid', 'brave', 'happy'], 0, 'The boy is afraid.'),
  kidsQuestion('clever-dog', 'a clever dog', 'The dog is ____.', ['clever', 'sad', 'slow'], 0, 'The dog is clever.'),
  kidsQuestion('busy-road', 'a busy road', 'The road is ____.', ['busy', 'quiet', 'long'], 0, 'The road is busy.')
];

const MOVERS_YESNO = [
  kidsQuestion('swim', 'swim', 'He can swim.', ['Yes', 'No'], 0, 'Yes. He can swim.'),
  kidsQuestion('dancer', 'dance', 'She can dance.', ['Yes', 'No'], 0, 'Yes. She can dance.'),
  kidsQuestion('sleep', 'sleep', 'He can swim.', ['Yes', 'No'], 1, 'No. He can sleep.'),
  kidsQuestion('run', 'run', 'It can run.', ['Yes', 'No'], 0, 'Yes. It can run.'),
  kidsQuestion('bird-in-tree', 'a bird in a tree', 'It can climb.', ['Yes', 'No'], 0, 'Yes. It can climb.'),
  kidsQuestion('fish', 'a fish', 'It can fly.', ['Yes', 'No'], 1, 'No. It can swim.'),
  kidsQuestion('doctor', 'a doctor', 'She is a doctor.', ['Yes', 'No'], 0, 'Yes. She is a doctor.'),
  kidsQuestion('driver', 'a driver', 'She is a doctor.', ['Yes', 'No'], 1, 'No. She is a driver.'),
  kidsQuestion('rain', 'rain', 'It is raining.', ['Yes', 'No'], 0, 'Yes. It is raining.'),
  kidsQuestion('sun', 'the sun', 'It is raining.', ['Yes', 'No'], 1, 'No. It is sunny.'),
  kidsQuestion('elephant', 'an elephant', 'It is big.', ['Yes', 'No'], 0, 'Yes. It is big.'),
  kidsQuestion('small-cat', 'a small cat', 'It is big.', ['Yes', 'No'], 1, 'No. It is small.'),
  kidsQuestion('happy-boy', 'a happy boy', 'He is happy.', ['Yes', 'No'], 0, 'Yes. He is happy.'),
  kidsQuestion('sad-girl', 'a sad girl', 'He is happy.', ['Yes', 'No'], 1, 'No. She is sad.'),
  kidsQuestion('bus-stop', 'a bus stop', 'They wait for a bus.', ['Yes', 'No'], 0, 'Yes. They wait for a bus.'),
  kidsQuestion('cinema', 'a cinema', 'They wait for a bus.', ['Yes', 'No'], 1, 'No. They go to the cinema.'),
  kidsQuestion('kitchen', 'a kitchen', 'You cook here.', ['Yes', 'No'], 0, 'Yes. You cook here.'),
  kidsQuestion('bedroom', 'a bedroom', 'You cook here.', ['Yes', 'No'], 1, 'No. You sleep here.'),
  kidsQuestion('mountain', 'a mountain', 'They can climb.', ['Yes', 'No'], 0, 'Yes. They can climb.'),
  kidsQuestion('box', 'a box', 'They can climb.', ['Yes', 'No'], 1, 'No. They cannot climb a box.'),
  kidsQuestion('farm', 'a farm', 'You can see animals here.', ['Yes', 'No'], 0, 'Yes. You can see animals here.'),
  kidsQuestion('comic', 'a comic', 'You can see animals here.', ['Yes', 'No'], 1, 'No. You read a comic.')
];

const MOVERS_EVERYDAY = [
  kidsQuestion('guitar', 'a guitar', 'I can play the ____.', ['guitar', 'ball', 'hat'], 0, 'I can play the guitar.'),
  kidsQuestion('drum', 'a drum', 'I can play the ____.', ['drum', 'box', 'cup'], 0, 'I can play the drum.'),
  kidsQuestion('camera', 'a camera', 'Look at my ____.', ['camera', 'clock', 'cap'], 0, 'Look at my camera.'),
  kidsQuestion('phone', 'a phone', 'This is my ____.', ['phone', 'camera', 'comic'], 0, 'This is my phone.'),
  kidsQuestion('comic', 'a comic', 'I read a ____.', ['comic', 'book', 'bag'], 0, 'I read a comic.'),
  kidsQuestion('umbrella', 'an umbrella', 'Take your ____.', ['umbrella', 'hat', 'coat'], 0, 'Take your umbrella.'),
  kidsQuestion('coat', 'a coat', 'Put on your ____.', ['coat', 'hat', 'bag'], 0, 'Put on your coat.'),
  kidsQuestion('shoes', 'shoes', 'Put on your ____.', ['shoes', 'hats', 'bags'], 0, 'Put on your shoes.'),
  kidsQuestion('breakfast', 'breakfast', 'I have ____.', ['breakfast', 'lunch', 'dinner'], 0, 'I have breakfast.'),
  kidsQuestion('dinner', 'dinner', 'I have ____.', ['dinner', 'breakfast', 'lunch'], 0, 'I have dinner.'),
  kidsQuestion('bus-stop', 'a bus stop', 'We wait at the ____.', ['bus stop', 'school', 'park'], 0, 'We wait at the bus stop.'),
  kidsQuestion('cinema', 'a cinema', 'We go to the ____.', ['cinema', 'school', 'park'], 0, 'We go to the cinema.'),
  kidsQuestion('farm', 'a farm', 'We visit the ____.', ['farm', 'park', 'school'], 0, 'We visit the farm.'),
  kidsQuestion('beach', 'a beach', 'We go to the ____.', ['beach', 'school', 'park'], 0, 'We go to the beach.'),
  kidsQuestion('mountain', 'a mountain', 'We climb the ____.', ['mountain', 'tree', 'chair'], 0, 'We climb the mountain.'),
  kidsQuestion('river', 'a river', 'We swim in the ____.', ['river', 'bath', 'box'], 0, 'We swim in the river.'),
  kidsQuestion('garden', 'a garden', 'We play in the ____.', ['garden', 'bedroom', 'kitchen'], 0, 'We play in the garden.'),
  kidsQuestion('park', 'a park', 'We play in the ____.', ['park', 'bedroom', 'kitchen'], 0, 'We play in the park.'),
  kidsQuestion('boy', 'a boy', 'This is my ____.', ['friend', 'teacher', 'doctor'], 0, 'This is my friend.'),
  kidsQuestion('teacher', 'a teacher', 'This is my ____.', ['teacher', 'driver', 'farmer'], 0, 'This is my teacher.'),
  kidsQuestion('read', 'read', 'I like to ____.', ['read', 'run', 'jump'], 0, 'I like to read.'),
  kidsQuestion('draw', 'draw', 'I like to ____.', ['draw', 'sleep', 'swim'], 0, 'I like to draw.')
];

const MOVERS_PART_CONFIG = [
  {
    id: 'part1', number: 1, title: 'Read and choose', skill: 'Word', type: 'reading-mc',
    description: 'Read. Look. Tick one word.',
    instructions: 'Look at the picture. Read. Tick one word.',
    questionsTitle: 'Read and choose', recommendedMinutes: 5, questionCount: 6
  },
  {
    id: 'part2', number: 2, title: 'Look and choose', skill: 'Reading', type: 'reading-mc',
    description: 'Look at the picture. Tick one word.',
    instructions: 'Look at the picture. Tick one word for the line.',
    questionsTitle: 'Look and choose', recommendedMinutes: 5, questionCount: 6
  },
  {
    id: 'part3', number: 3, title: 'Yes or no', skill: 'Reading', type: 'reading-mc',
    description: 'Read a sentence. Tick Yes or No.',
    instructions: 'Look at the picture. Read. Tick Yes or No.',
    questionsTitle: 'Read and tick', recommendedMinutes: 5, questionCount: 6
  },
  {
    id: 'part4', number: 4, title: 'Tick a word', skill: 'Reading', type: 'reading-mc',
    description: 'Look. Read. Tick one word.',
    instructions: 'Look at the picture. Tick one word for the line.',
    questionsTitle: 'Look and choose', recommendedMinutes: 5, questionCount: 6
  }
];

function moversTest(version) {
  const offset = version - 1;
  return MOVERS_PART_CONFIG.map((config, index) => {
    const pools = [MOVERS_WORDS, MOVERS_PREPOSITIONS, MOVERS_YESNO, MOVERS_EVERYDAY];
    return kidsPart(config, pools[index], offset + index);
  });
}

const MOVERS_TESTS = {
  test1: moversTest(1), test2: moversTest(2), test3: moversTest(3),
  test4: moversTest(4), test5: moversTest(5)
};

const MOVERS_GRAMMAR_NOTES = {};

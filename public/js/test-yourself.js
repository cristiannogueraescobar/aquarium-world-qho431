const quiz = document.getElementById('quiz');

// Round definitions. Each one knows how to sort the correct answer and
// what to show when the answer is revealed.
const rounds = [
  {
    title: 'Round 1: order these by danger',
    instruction: 'Put them in order, from the safest zone to the most dangerous.',
    value: animal => animal.danger_level,
    reveal: animal => `${animal.zone_name} · danger ${animal.danger_level} of 6`
  },
  {
    title: 'Round 2: order these by how threatened they are',
    instruction: 'Put them in order, from the most threatened to the least.',
    value: animal => iucnRank[animal.iucn_status],
    reveal: animal => iucnFull[animal.iucn_status]
  }
];

// Lower number means closer to extinction, so the list sorts the same way
// as round one: ascending.
const iucnRank = { CR: 1, EN: 2, VU: 3, NT: 4, LC: 5, DD: 6, NE: 7 };

const iucnFull = {
  CR: 'Critically Endangered',
  EN: 'Endangered',
  VU: 'Vulnerable',
  NT: 'Near Threatened',
  LC: 'Least Concern',
  DD: 'Data Deficient',
  NE: 'Not Evaluated'
};

let animals = [];
let current = 0;
let score = 0;
let order = [];

// Draw the current round: four cards the player can move up and down
function drawRound() {
  const round = rounds[current];

  quiz.innerHTML = `
    <h2>${round.title}</h2>
    <p>${round.instruction}</p>
    <ol class="quiz-list"></ol>
    <button type="button" class="quiz-check">Check my order</button>
  `;

  const list = quiz.querySelector('.quiz-list');

  order.forEach((animal, index) => {
    const item = document.createElement('li');
    item.className = 'quiz-item';
    item.innerHTML = `
      <img src="/images/species/${animal.image}" alt="" loading="lazy">
      <div class="quiz-item-text">
        <strong>${animal.common_name}</strong>
        <span class="scientific">${animal.scientific_name}</span>
      </div>
      <div class="quiz-move">
        <button type="button" class="move-up" aria-label="Move ${animal.common_name} up">▲</button>
        <button type="button" class="move-down" aria-label="Move ${animal.common_name} down">▼</button>
      </div>
    `;

    item.querySelector('.move-up').disabled = index === 0;
    item.querySelector('.move-down').disabled = index === order.length - 1;

    item.querySelector('.move-up').addEventListener('click', () => move(index, -1));
    item.querySelector('.move-down').addEventListener('click', () => move(index, 1));

    list.appendChild(item);
  });

  quiz.querySelector('.quiz-check').addEventListener('click', checkOrder);
}

// Swap an animal with the one above or below it
function move(index, direction) {
  const target = index + direction;
  [order[index], order[target]] = [order[target], order[index]];
  drawRound();
}

// The order is right if every value is greater than or equal to the one
// before it. This accepts any valid order when two animals tie.
function checkOrder() {
  const round = rounds[current];
  const values = order.map(round.value);
  const correct = values.every((value, index) => index === 0 || values[index - 1] <= value);

  if (correct) {
    score += 50;
  }

  const answer = [...order].sort((a, b) => round.value(a) - round.value(b));
  const isLastRound = current === rounds.length - 1;

  quiz.innerHTML = `
    <h2>${correct ? 'That order works' : 'Not quite'}</h2>
    <p>Here is how they actually compare:</p>
    <ol class="quiz-answer"></ol>
    <button type="button" class="quiz-next">
      ${isLastRound ? 'See my result' : 'Next round'}
    </button>
  `;

  const list = quiz.querySelector('.quiz-answer');

  answer.forEach(animal => {
    const item = document.createElement('li');
    item.className = 'quiz-item';
    item.innerHTML = `
      <img src="/images/species/${animal.image}" alt="" loading="lazy">
      <div class="quiz-item-text">
        <strong>${animal.common_name}</strong>
        <span class="scientific">${round.reveal(animal)}</span>
      </div>
    `;
    list.appendChild(item);
  });

  quiz.querySelector('.quiz-next').addEventListener('click', nextRound);
}

function nextRound() {
  current += 1;

  if (current < rounds.length) {
    order = animals.slice(current * 4, current * 4 + 4);
    drawRound();
  } else {
    showResult();
  }
}

const messages = {
  100: 'Both rounds right. You have clearly been paying attention on the way round.',
  50: 'One out of two. Just in the line of the sea. not deep not our, why not try again?',
  0: 'Neither one this time, which is honestly the normal result. We always can do mistakes. Try again to make it perfect?.'
};

function showResult() {
  quiz.innerHTML = `
    <h2>You scored ${score}%</h2>
    <p class="lead">${messages[score]}</p>
    <p>The animals that frighten people and the animals that are actually
       in trouble are rarely the same ones. Have another go with a
       different set.</p>
    <button type="button" class="quiz-again">Play again</button>
  `;

  quiz.querySelector('.quiz-again').addEventListener('click', startGame);
}

// Fetch eight species from the server and start the first round
async function startGame() {
  quiz.innerHTML = '<p>Loading the animals…</p>';

  try {
    const response = await fetch('/api/quiz');

    if (!response.ok) {
      throw new Error('The server did not respond properly');
    }

    animals = await response.json();
    current = 0;
    score = 0;
    order = animals.slice(0, 4);
    drawRound();
  } catch (error) {
    quiz.innerHTML = `
      <p>Sorry, the animals could not be loaded just now.
         Please try refreshing the page.</p>
    `;
  }
}

startGame();
'use strict';
let checkBtn = document.querySelector('.check');
let againBtn = document.querySelector('.again');
let scoreEl = document.querySelector('.score');
let highScoreEl = document.querySelector('.highscore');
let numberOutput = document.querySelector('.number');
let messageOutput = document.querySelector('.message');
let guessInput = document.querySelector('.guess');

let randomNumber = Math.trunc(Math.random() * 20 + 1);
let score = 20;
let isGuessed = false;

let showScore = score => {
  scoreEl.textContent = score;
};

let onCorrectAnswer = (guessInput, guessValue, score) => {
  numberOutput.textContent = guessValue;
  document.body.style.backgroundColor = '#60b347';
  guessInput.value = '';
  isGuessed = true;
  if (+highScoreEl.textContent < score) highScoreEl.textContent = score;
};

let onAgainClick = () => {
  randomNumber = Math.trunc(Math.random() * 20 + 1);
  document.body.style.backgroundColor = '#222';
  scoreEl.textContent = 20;
  numberOutput.textContent = '?';
  messageOutput.textContent = 'Start guessing...';
  guessInput.value = '';
  score = 20;
  isGuessed = false;
};

checkBtn.addEventListener('click', () => {
  let guessInput = document.querySelector('.guess');
  let guessValue = +guessInput.value;
  console.log(guessValue);

  if (isGuessed === false) {
    let displayValue = 'Correct Answer';
    if (guessValue === 0 || guessValue > 20) {
      displayValue = 'Please provide input between 1 to 20';
    } else if (guessValue > randomNumber) {
      displayValue = 'Too High';
      score--;
      showScore(score);
    } else if (guessValue < randomNumber) {
      displayValue = 'Too Low';
      score--;
      showScore(score);
    } else {
      onCorrectAnswer(guessInput, guessValue, score);
    }

    messageOutput.textContent = displayValue;
  }
});

againBtn.addEventListener('click', () => {
  onAgainClick();
});

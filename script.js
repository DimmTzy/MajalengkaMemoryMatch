const images = [
  "asset/image/bandara-kertajati.jpg",
  "asset/image/bunderan-munjul.jpg",
  "asset/image/panyaweuyan.jpg",
  "asset/image/situ-cipanten.jpg"  
];

let cards = [...images, ...images];

cards.sort(() => 0.5 - Math.random());

const gameBoard = document.getElementById("gameBoard");
const scoreText = document.getElementById("score");
const timeText = document.getElementById("time");
const highScoreText = document.getElementById("highScore");
const gameOverText = document.getElementById("gameOver");
const startScreen = document.getElementById("startScreen");
const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");

let gameStarted = false;

let firstCard = null;
let secondCard = null;
let lockBoard = false;

let score = 0;
let matchedPairs = 0;

let timeLeft = 60;
let timer;

let highScore = localStorage.getItem("memoryHighScore") || 0;
highScoreText.textContent = highScore;

function createBoard(){

  gameBoard.innerHTML = "";

  cards.forEach((imgSrc) => {

    const card = document.createElement("div");

    card.classList.add("card");

    card.dataset.image = imgSrc;

    card.innerHTML = `
      <div class="front">?</div>

      <div class="back">
        <img src="${imgSrc}">
      </div>
    `;

    card.addEventListener("click", flipCard);

    gameBoard.appendChild(card);

  });

}

function flipCard(){

  if(!gameStarted) return;

  if(lockBoard) return;

  if(this === firstCard) return;

  this.classList.add("flip");

  if(!firstCard){

    firstCard = this;
    return;

  }

  secondCard = this;

  checkMatch();

}

function checkMatch(){

  const isMatch =
    firstCard.dataset.image ===
    secondCard.dataset.image;

  if(isMatch){

    disableCards();

    score += 25;

    matchedPairs++;

    scoreText.textContent = score;

    if(score > highScore){

      highScore = score;

      localStorage.setItem(
        "memoryHighScore",
        highScore
      );

      highScoreText.textContent = highScore;

    }

    if(matchedPairs === 4){

      clearInterval(timer);

      gameOverText.textContent =
        "Kamu Menang!";

    }

  } else {

    unflipCards();

  }

}

function disableCards(){

  firstCard.removeEventListener(
    "click",
    flipCard
  );

  secondCard.removeEventListener(
    "click",
    flipCard
  );

  resetBoard();

}

function unflipCards(){

  lockBoard = true;

  setTimeout(() => {

    firstCard.classList.remove("flip");

    secondCard.classList.remove("flip");

    resetBoard();

  }, 1000);

}

function resetBoard(){

  [firstCard, secondCard, lockBoard] =
  [null, null, false];

}

function startTimer(){

  timer = setInterval(() => {

    timeLeft--;

    timeText.textContent = timeLeft;

    if(timeLeft <= 0){

      clearInterval(timer);

      gameOverText.textContent =
        "Waktu Habis!";

      document.querySelectorAll(".card")
      .forEach(card => {

        card.removeEventListener(
          "click",
          flipCard
        );

      });

    }

  }, 1000);

}

function restartGame(){

  location.reload();

}

function startGame(){

  if(gameStarted) return;

  gameStarted = true;

  startScreen.style.display = "none";

  gameBoard.hidden = false;

  restartBtn.disabled = false;

  createBoard();

  startTimer();

}

startBtn.addEventListener("click", startGame);
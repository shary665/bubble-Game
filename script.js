const numberContainer = document.querySelector(".number-container");
let hitNumber = document.querySelector("#hit-num");
let Score = document.querySelector("#score");
let $timer = document.querySelector("#timer");
let $highScore = document.querySelector("#high-score");
let difficulty = document.querySelector("#difficulty");

let playerScore = 0;
let maxTime = 60;
let timer = 0;
let StopPlaying = false;
let highScore = 0;



let timerInterval;
startGame();

function GenrateNumbers() {

  numberContainer.innerHTML = '';
  for (let i = 0; i < 243; i++) {
    let Button = document.createElement("button");
   
    Button.innerText = String(Math.floor(Math.random() * 10));
  
    numberContainer?.appendChild(Button);
  }
}

function hitNum() {
  // @ts-ignore
  if(hitNumber instanceof HTMLSpanElement)
  hitNumber.innerText =  String(Math.floor(Math.random() * 10));
}

function startGame() {
  checkDifficulty();
  ResetThings();
 
  clearInterval(timerInterval);
  runTimer();
  hitNum();
  GenrateNumbers();
}

numberContainer?.addEventListener("click", function (e) {

  // @ts-ignore
  if (e.target.innerText === hitNumber.innerText) {
    playerScore += 10;
  
    // @ts-ignore
    Score.innerText = playerScore;
    hitNum();
    GenrateNumbers();
  }
})

function checkDifficulty() {
  
  // @ts-ignore
  if (difficulty.value === "easy") {
    maxTime = 60;

  // @ts-ignore
  } else if (difficulty.value === "medium") {
    maxTime = 45;
  } else {
    maxTime = 20;
  }
}

function ResetThings() {
  highScore = Number(localStorage.getItem("HighScore")) || 0;
  // @ts-ignore
  $highScore.innerText = highScore;
  if (playerScore > highScore) {
    highScore = playerScore;
    // @ts-ignore
    $highScore.innerText = highScore;
    localStorage.setItem("HighScore", JSON.stringify(highScore));
  }
  playerScore = 0;
  timer = maxTime;
  // @ts-ignore
  Score.innerText = playerScore;
  // @ts-ignore
  $timer.innerText = timer;
}

function runTimer() {

  timerInterval = setInterval(() => {
    if (timer > 0) {
      timer--;
      // @ts-ignore
      $timer.innerText = timer;
    } else {
    
      clearInterval(timerInterval);
    
      numberContainer.innerHTML = "<h1>Game Over</h1>";
      setTimeout(() => {
        startGame();
   
        playerScore = 0;
        // @ts-ignore
        Score.innerText = playerScore;
      }, 3000);
    }
  }, 1000);
}


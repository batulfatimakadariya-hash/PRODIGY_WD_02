// Select Elements
const display = document.getElementById("display");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");

const lapList = document.getElementById("lapList");

// Variables
let timer = null;

let seconds = 0;
let minutes = 0;
let hours = 0;

let isRunning = false;

// Update Display Function
function updateDisplay(){

  let hr =
    hours < 10 ? "0" + hours : hours;

  let min =
    minutes < 10 ? "0" + minutes : minutes;

  let sec =
    seconds < 10 ? "0" + seconds : seconds;

  display.innerText =
    `${hr} : ${min} : ${sec}`;
}

// Start Stopwatch
function startStopwatch(){

  if(!isRunning){

    isRunning = true;

    timer = setInterval(() => {

      seconds++;

      if(seconds === 60){

        seconds = 0;
        minutes++;

      }

      if(minutes === 60){

        minutes = 0;
        hours++;

      }

      updateDisplay();

    }, 1000);

  }

}

// Pause Stopwatch
function pauseStopwatch(){

  clearInterval(timer);

  isRunning = false;

}

// Reset Stopwatch
function resetStopwatch(){

  clearInterval(timer);

  isRunning = false;

  seconds = 0;
  minutes = 0;
  hours = 0;

  updateDisplay();

  lapList.innerHTML = "";

}

// Record Lap Time
function recordLap(){

  if(isRunning){

    const lapItem =
      document.createElement("li");

    lapItem.innerText =
      display.innerText;

    lapList.appendChild(lapItem);

  }

}

// Button Events
startBtn.addEventListener(
  "click",
  startStopwatch
);

pauseBtn.addEventListener(
  "click",
  pauseStopwatch
);

resetBtn.addEventListener(
  "click",
  resetStopwatch
);

lapBtn.addEventListener(
  "click",
  recordLap
);

// Initial Display
updateDisplay();
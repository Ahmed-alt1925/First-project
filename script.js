// let time = document.getElementById("timer")
// let t = document.getElementById("t")
// if (time.value = "30"){
//     t.textContent = `30:00`
//     let timeLeft = 1800;
//     let interval = null;
//     function startTimer() {
//       if (interval !== null) return;   // already started

//       interval = setInterval(function () {
//         timeLeft--;

//         let minutes = Math.floor(timeLeft / 60);
//         let seconds = timeLeft % 60;

//         document.getElementById("t").textContent =
//           String(minutes).padStart(2, "0") + ":" +
//           String(seconds).padStart(2, "0");

//         if (timeLeft <= 0) {
//           clearInterval(interval);
//           document.getElementById("t").textContent = "Time's up!";
//         }
//       }, 1000);   // runs every 1000 ms = 1 second
//       }
// }else if (time.value = "45"){
//     t.textContent = `45:00`
// }else if (time.value = "60"){
//     t.textContent = `60:00`
// }    

const time = document.getElementById("timer");
const pause = document.getElementById("pause");
const t = document.getElementById("t");
const progress = document.getElementById("progress");

let timeLeft = 0;
let totalTime = 0;
let interval = null;
let onBreak = false;

function showTime() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  t.textContent =
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0");
}

function setTimer(minutes) {
  totalTime = minutes * 60;
  timeLeft = totalTime;
  progress.max = totalTime;
  progress.value = totalTime;
  showTime();
}

function stopTimer() {
  clearInterval(interval);
  interval = null;
}

// runs every time you pick a new duration
time.addEventListener("change", function () {
  stopTimer();
  onBreak = false;
  setTimer(Number(time.value));
});

function startTimer() {
  if (interval !== null || timeLeft <= 0) return;

  interval = setInterval(function () {
    timeLeft--;
    progress.value = timeLeft;
    showTime();

    if (timeLeft <= 0) {
      stopTimer();
      const rest = parseInt(pause.value);   // "5p" becomes 5

      if (!onBreak && rest) {
        onBreak = true;
        setTimer(rest);
        startTimer(parseInt(pause.value));   // the break starts automatically
      } else {
        onBreak = false;
        t.textContent = "Time's up!";
      }
    }
  }, 1000);

}
    
function reset() {
  stopTimer();       // stops the countdown and sets interval to null
  onBreak = false;

  if (time.value) {
    setTimer(Number(time.value));   // back to the chosen duration
  } else {
    timeLeft = 0;
    t.textContent = "";
    progress.value = 0;
  }
}
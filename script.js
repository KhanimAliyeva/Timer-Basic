let second = 0;
let hour = 0;
let minute = 0;
let divelement = document.getElementById("timer");

const resetBtn = document.getElementById('Restart');
const startBtn = document.getElementById('Start');
const stopBtn = document.getElementById('Stop');

let watchinterval = null;

function RenderUI(hour, minute, second) {
  const h = String(hour).padStart(2, "0");
  const m = String(minute).padStart(2, "0");
  const s = String(second).padStart(2, "0");
  divelement.innerHTML = `${h}:${m}:${s}`;
}

startBtn.addEventListener('click', () => {
    if (watchinterval !== null) return;

    watchinterval = setInterval(() => {
      second++;
      if (second == 60) {
        minute++;
        second = 0;
      }
      if (minute == 60) {
        hour++;
        minute = 0;
      }
      RenderUI(hour, minute, second);
    }, 1000);
});

stopBtn.addEventListener('click', () => {
    clearInterval(watchinterval);
    watchinterval = null;
});

resetBtn.addEventListener('click', () => {
    second = 0;
    minute = 0;
    hour = 0;
    RenderUI(hour, minute, second);
});

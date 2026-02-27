const startT = document.getElementById("startTimer")
const stopT = document.getElementById("stopTimer");
const resetT = document.getElementById("resetTimer");
const timer = document.getElementById("timer");

let timeNum = 0;
let prevTime;
let timeID = undefined;

function startTimer() {
    if (!timeID) {
        timeID = window.setInterval(function() {
            timeNum++;
            timer.innerHTML = timeNum;
        },1000)
    }
}

function stopTimer() {
    window.clearInterval(timeID);
    timeID = undefined;
}

function resetTimer() {
    timeNum = 0;
    timer.innerHTML = 0;
    stopTimer();
}

startT.onclick = startTimer;
stopT.onclick = stopTimer;
resetT.onclick = resetTimer;
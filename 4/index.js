let secondsElapsed = 0;
let interval = null;
const time = document.getElementById("time")




function padStart(value) {
    return String(value).padStart(2,"0")
}
function displayTime() {
    const minutes = Math.floor(secondsElapsed /60)
    const seconds = secondsElapsed % 60
    time.innerHTML = `${padStart(minutes)}:${padStart(seconds)}`
}
function timer() {
    secondsElapsed++
    displayTime()
}
function startClock() {
    if (interval) stopClock()         // 如interval存在就先reset
    interval = setInterval(timer, 1000)  // 函數引用（function reference）
}
function stopClock() {
    clearInterval(interval)
}
function resetClock() {
    stopClock()
    secondsElapsed = 0;
    displayTime()
}




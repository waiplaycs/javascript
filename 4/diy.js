let secElapsed = 0
let interval = null
const time = document.getElementById("time")



//1
function pad_start(value) {
    return String(value).padStart(2,"0")
}


//2
function display() {
    const minutes = Math.floor(secElapsed / 60)
    const seconds = secElapsed % 60
    time.innerHTML = `${pad_start(minutes)}:${pad_start(seconds)}`
}

function timer() {
    secElapsed++
    display()
}

function startClock() {
    if (interval) stopClock()       // 洗interval,stop左佢先
    interval = setInterval(timer,1000)  // 要聲明變量
}


function stopClock() {
    clearInterval(interval) // 要放 parameter!
}


function resetClock() {
    stopClock()
    secElapsed = 0
    display()
}











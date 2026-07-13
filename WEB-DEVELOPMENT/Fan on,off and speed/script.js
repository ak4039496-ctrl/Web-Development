const fan = document.querySelector(".fan");

let isRunning = false;

function toggleFan() {
    isRunning = !isRunning;

    fan.style.animationPlayState = isRunning ? "running" : "paused";
}

function setSpeed(speed) {
    fan.style.animationDuration = speed;

    if (!isRunning) {
        isRunning = true;
        fan.style.animationPlayState = "running";
    }
}
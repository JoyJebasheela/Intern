let hr = 0, min = 0, sec = 0, ms = 0;
let running = false;
let interval;

// For laps
let lastLapTime = 0;
let lapCount = 0;

// START
function start() {
    if (!running) {
        running = true;
        document.querySelector(".circle").style.animationPlayState = "running";

        interval = setInterval(() => {
            ms++;

            if (ms === 100) {
                ms = 0;
                sec++;
            }
            if (sec === 60) {
                sec = 0;
                min++;
            }
            if (min === 60) {
                min = 0;
                hr++;
            }

            let h = hr < 10 ? "0" + hr : hr;
            let m = min < 10 ? "0" + min : min;
            let s = sec < 10 ? "0" + sec : sec;
            let milli = ms < 10 ? "0" + ms : ms;

            document.getElementById("time").innerHTML = `${h}:${m}:${s}:${milli}`;
        }, 10); // update every 10ms
    }
}

// STOP
function stop() {
    running = false;
    clearInterval(interval);
    document.querySelector(".circle").style.animationPlayState = "paused";
}

// RESET
function reset() {
    running = false;
    clearInterval(interval);

    hr = 0;
    min = 0;
    sec = 0;
    ms = 0;
    lastLapTime = 0;
    lapCount = 0;

    document.getElementById("time").innerHTML = "00:00:00:00";
    document.querySelector(".circle").style.animationPlayState = "paused";

    // Clear previous laps
    document.getElementById("laps").innerHTML = "";
}

// Convert full time → milliseconds
function getTotalMilliseconds() {
    return hr * 3600000 + min * 60000 + sec * 1000 + ms * 10;
}

// LAP
function lap() {
    let now = getTotalMilliseconds();
    lapCount++;

    // Difference from previous lap
    let diff = now - lastLapTime;
    lastLapTime = now;

    // Format current lap time
    let h = hr < 10 ? "0" + hr : hr;
    let m = min < 10 ? "0" + min : min;
    let s = sec < 10 ? "0" + sec : sec;
    let milli = ms < 10 ? "0" + ms : ms;

    // Convert diff → readable time
    let diffHr = Math.floor(diff / 3600000);
    diff %= 3600000;

    let diffMin = Math.floor(diff / 60000);
    diff %= 60000;

    let diffSec = Math.floor(diff / 1000);
    let diffMs = Math.floor((diff % 1000) / 10);

    // Formatting
    diffHr = diffHr < 10 ? "0" + diffHr : diffHr;
    diffMin = diffMin < 10 ? "0" + diffMin : diffMin;
    diffSec = diffSec < 10 ? "0" + diffSec : diffSec;
    diffMs = diffMs < 10 ? "0" + diffMs : diffMs;

    // Show lap
    let li = document.createElement("li");
    li.innerHTML = `
        <b>Lap ${lapCount}</b> — ${h}:${m}:${s}:${milli}<br>
        <small>Difference: ${diffHr}:${diffMin}:${diffSec}:${diffMs}</small>
    `;

    document.getElementById("laps").appendChild(li);
}

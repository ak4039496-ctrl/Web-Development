// Start temperature state
let temperature = 18;

// Select HTML element nodes
const tempDisplay = document.getElementById('temp-display');
const tempRing = document.getElementById('temp-ring');
const modeText = document.getElementById('mode-text');
const upBtn = document.getElementById('up-btn');
const downBtn = document.getElementById('down-btn');

// Shared logic to refresh interface states
function updateThermostat() {
    //  Display updated counter metric
    tempDisplay.textContent = `${temperature}°C`;

    // Conditional statements evaluating threshold states
    if (temperature >= 24) {
        tempRing.classList.add('hot-mode');
        modeText.textContent = "Heating Mode";
        modeText.style.color = "#e74c3c"; // Fire Red text
    } else {
        tempRing.classList.remove('hot-mode');
        modeText.textContent = "Cooling Mode";
        modeText.style.color = "#3498db"; // Cool Blue text
    }

    // Tiny snap-pulse animation effect on ring update
    tempRing.style.transform = "scale(1.03)";
    setTimeout(() => {
        tempRing.style.transform = "scale(1)";
    }, 100);
}

// Click events linking actions to state limits
upBtn.addEventListener('click', () => {
    if (temperature < 30) { // Max temperature ceiling guard
        temperature++;
        updateThermostat();
    }
});

downBtn.addEventListener('click', () => {
    if (temperature > 10) { // Min temperature floor guard
        temperature--;
        updateThermostat();
    }
});
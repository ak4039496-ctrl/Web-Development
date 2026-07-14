// Select DOM elements
const body = document.body;
const bulb = document.getElementById('bulb');
const switchBtn = document.getElementById('switch-btn');
const statusText = document.getElementById('status-text');

// State tracking variable
let isLightOn = false;

switchBtn.addEventListener('click', () => {
    if (!isLightOn) {
        // 1. Turn Light ON
        body.classList.add('lit-room');
        bulb.textContent = "💡"; // Change icon to glowing bulb
        statusText.textContent = "Room is Lit (ON)";
        switchBtn.textContent = "Turn OFF";
        
        isLightOn = true;
    } else {
        // 2. Turn Light OFF
        body.classList.remove('lit-room');
        bulb.textContent = "🌑"; // Revert to dark circle/off bulb
        statusText.textContent = "Room is Dark (OFF)";
        switchBtn.textContent = "Turn ON";
        
        isLightOn = false;
    }
});
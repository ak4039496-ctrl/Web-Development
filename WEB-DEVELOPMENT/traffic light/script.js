// 1. Grab the light elements
const redLight = document.getElementById('red');
const yellowLight = document.getElementById('yellow');
const greenLight = document.getElementById('green');

// 2. Track the current state (0 = Red, 1 = Green, 2 = Yellow)
let currentLight = 0; 

// 3. Function to change the lights
function changeLight() {
    // First, turn OFF all lights by removing the active classes
    redLight.classList.remove('red-active');
    yellowLight.classList.remove('yellow-active');
    greenLight.classList.remove('green-active');

    // Then, turn ON the correct light based on the current sequence
    if (currentLight === 0) {
        redLight.classList.add('red-active');
        currentLight = 1; // Set up the next sequence to be Green
    } 
    else if (currentLight === 1) {
        greenLight.classList.add('green-active');
        currentLight = 2; // Set up the next sequence to be Yellow
    } 
    else if (currentLight === 2) {
        yellowLight.classList.add('yellow-active');
        currentLight = 0; // Set up the next sequence to be Red
    }
}

// 4. Run the function once immediately so a light is on when the page loads
changeLight();
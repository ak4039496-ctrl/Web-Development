//  Create a starting number variable
let count = 0;

//  Select the HTML elements
const numberDisplay = document.getElementById('number');
const clickButton = document.getElementById('click-btn');
const resetButton = document.getElementById('reset-btn');

//  Add 1 to the count when "Click Me!" is clicked
clickButton.addEventListener('click', () => {
    count = count + 1;
    numberDisplay.textContent = count; // Update the screen
});

//  Set the count back to 0 when "Reset" is clicked
resetButton.addEventListener('click', () => {
    count = 0;
    numberDisplay.textContent = count; // Update the screen
});
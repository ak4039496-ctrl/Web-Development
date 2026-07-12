// Select elements
const dice = document.getElementById('dice');
const rollBtn = document.getElementById('roll-btn');

// Listen for the button click
rollBtn.addEventListener('click', () => {
    //  Generate a random number between 1 and 6
    const rolledNumber = Math.floor(Math.random() * 6) + 1;

    //  Add the spin animation class
    dice.classList.add('spin');

    //  Change the number text on the dice halfway through the spin (200ms)
    setTimeout(() => {
        dice.textContent = rolledNumber;
    }, 200);

    //  Remove the spin class after the animation ends (400ms) 
    // This resets it so you can roll and spin it again.
    setTimeout(() => {
        dice.classList.remove('spin');
    }, 400); // Must match the 0.4s duration in the CSS transition
});
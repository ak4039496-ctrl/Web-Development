// 1. Generate a random number between 1 and 100 when the page loads
let targetNumber = Math.floor(Math.random() * 100) + 1;

// 2. Grab the HTML elements we need to interact with
let guessInput = document.getElementById('userGuess');
let messageDisplay = document.getElementById('message');

// 3. Create the function to check the guess
function checkGuess() {
    // Get the number the user typed and convert it to a Number type
    const userGuess = Number(guessInput.value);
    
    // Check if the user actually typed a number
    if (!userGuess || userGuess < 1 || userGuess > 100) {
        messageDisplay.textContent = "Please enter a valid number between 1 and 100.";
        messageDisplay.style.color = "red";
        return; // Stop the function here
    }

    // Compare the user's guess to the target number
    if (userGuess === targetNumber) {
        messageDisplay.textContent = "🎉 YOU GOT IT! The number was " + targetNumber + "!";
        messageDisplay.style.color = "green";
    } else if (userGuess > targetNumber) {
        messageDisplay.textContent = "📉 Too high! Try again.";
        messageDisplay.style.color = "orange";
    } else if (userGuess < targetNumber) {
        messageDisplay.textContent = "📈 Too low! Try again.";
        messageDisplay.style.color = "orange";
    }
    
    // Clear the input box for the next guess
    guessInput.value = '';
}
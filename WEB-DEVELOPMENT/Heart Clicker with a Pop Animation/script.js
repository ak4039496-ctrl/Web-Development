// Initial State
let clickCount = 0;

// Selecting elements
const heartBtn = document.getElementById('heart');
const countDisplay = document.getElementById('count');

// Listen for the click event
heartBtn.addEventListener('click', () => {
    
    //  Logic: Increment the counter
    clickCount++;
    countDisplay.textContent = clickCount;

    //  Animation: Add the pulse animation class
    heartBtn.classList.add('pulse');

    //  Cleanup: Remove the class after the animation finishes (300ms)
    // This allows the animation to be re-triggered on the next click.
    setTimeout(() => {
        heartBtn.classList.remove('pulse');
    }, 300); // Must match the duration in CSS: 0.3s
});
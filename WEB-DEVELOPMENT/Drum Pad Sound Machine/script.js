//  Create a function that triggers the animation
function playSound(key) {
    // Standardize key to uppercase (so both 'a' and 'A' work)
    const upperKey = key.toUpperCase();
    
    // Select the element based on the key pressed (e.g., #pad-A)
    const pad = document.getElementById(`pad-${upperKey}`);
    
    // If the element doesn't exist (e.g., user pressed 'Z'), exit the function
    if (!pad) 
        return;

    // Add the CSS flash style class
    pad.classList.add('playing');
}

//  Listen for a keypress anywhere on the screen
window.addEventListener('keydown', (event) => {
    playSound(event.key);
});

// Listen for mouse clicks too, just in case!
document.querySelectorAll('.pad').forEach(pad => {
    pad.addEventListener('click', () => {
        // Grab the letter inside the ID name (e.g., "A" out of "pad-A")
        const keyLetter = pad.id.replace('pad-', '');
        playSound(keyLetter);
    });
});

//Clean up animation: Remove the '.playing' class automatically when it ends
window.addEventListener('transitionend', (event) => {
    // Only remove the class if the transform animation has completed
    if (event.propertyName !== 'transform') return;
    
    // Remove the class so it can flash again on the next tap
    event.target.classList.remove('playing');
});
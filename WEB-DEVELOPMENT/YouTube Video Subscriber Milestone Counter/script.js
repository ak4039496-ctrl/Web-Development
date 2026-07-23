// Selecting elements
const subBtn = document.getElementById('sub-btn');
const subCountText = document.getElementById('sub-count');

// Keep track of subscription state
let isSubscribed = false;

subBtn.addEventListener('click', () => {
    if (!isSubscribed) {
        //  Update text to hit the 100k milestone
        subCountText.textContent = "100,000";
        
        //  Add animation class to the number text
        subCountText.classList.add('milestone-pop');
        
        //  Update button appearance
        subBtn.textContent = "Subscribed";
        subBtn.classList.add('subscribed');
        
        isSubscribed = true;
    } else {
        // Revert back if clicked again (Unsubscribe)
        subCountText.textContent = "99,999";
        subBtn.textContent = "Subscribe";
        subBtn.classList.remove('subscribed');
        
        isSubscribed = false;
    }
});

// Remove animation class after it completes so it can run again if needed
subCountText.addEventListener('animationend', () => {
    subCountText.classList.remove('milestone-pop');
});
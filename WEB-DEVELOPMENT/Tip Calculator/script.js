// Select elements
const billInput = document.getElementById('bill');
const tipInput = document.getElementById('tip-percent');
const calcButton = document.getElementById('calc-btn');
const resultText = document.getElementById('result');

// Function to calculate the tip
calcButton.addEventListener('click', () => {
    //  Convert input text into actual numbers
    const billAmount = Number(billInput.value);
    const tipPercent = Number(tipInput.value);

    //  Math formula: (Bill * Tip) / 100
    const finalTip = (billAmount * tipPercent) / 100;

    //  Display it fixed to 2 decimal places (example:- , $7.50)
    resultText.textContent = `Total Tip: $${finalTip.toFixed(2)}`;
});
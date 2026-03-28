const display = document.getElementById('display');

// Adds numbers/operators to the screen
function appendToDisplay(input) {
    const operators = ['+', '-', '*', '/', '%'];
    const lastChar = display.value.slice(-1);

    // Prevent starting with an operator (except minus)
    if (display.value === "" && operators.includes(input) && input !== '-') return;

    // Prevent double operators
    if (operators.includes(input) && operators.includes(lastChar)) {
        display.value = display.value.slice(0, -1) + input;
    } else {
        display.value += input;
    }
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        if (display.value === "") return;
        
        // Use eval safely for this simple project
        let result = eval(display.value);
        
        // Handle division by zero or Infinity
        if (!isFinite(result)) {
            display.value = "Error";
        } else {
            display.value = result;
        }
    } catch (error) {
        display.value = "Error";
        setTimeout(clearDisplay, 1500);
    }
}

// Add Physical Keyboard Support
document.addEventListener('keydown', (e) => {
    if (e.key >= 0 && e.key <= 9) appendToDisplay(e.key);
    if (['+', '-', '*', '/', '%'].includes(e.key)) appendToDisplay(e.key);
    if (e.key === 'Enter' || e.key === '=') calculate();
    if (e.key === 'Backspace') deleteLast();
    if (e.key === 'Escape') clearDisplay();
    if (e.key === '.') appendToDisplay('.');
});
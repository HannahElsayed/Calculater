// Calculator display variable
let displayValue = '0';

// Get the display element
const display = document.getElementById('display');

// Function to update the display
function updateDisplay() {
    display.textContent = displayValue;
}

// Function to append numbers/operators to the display
function appendToDisplay(value) {
    if (displayValue === '0' && value !== '.') {
        displayValue = value;
    } else {
        // Prevent multiple operators in a row
        const lastChar = displayValue.slice(-1);
        const operators = ['+', '-', '*', '/'];
        
        if (operators.includes(lastChar) && operators.includes(value)) {
            // Replace the last operator with the new one
            displayValue = displayValue.slice(0, -1) + value;
        } else {
            displayValue += value;
        }
    }
    updateDisplay();
}

// Function to clear the entire display
function clearDisplay() {
    displayValue = '0';
    updateDisplay();
}

// Function to delete the last character
function deleteLast() {
    if (displayValue.length === 1) {
        displayValue = '0';
    } else {
        displayValue = displayValue.slice(0, -1);
    }
    updateDisplay();
}

// Function to calculate the result
function calculateResult() {
    try {
        // Replace display operators with JavaScript operators
        let expression = displayValue
            .replace(/x/g, '*')
            .replace(/÷/g, '/');
        
        // Evaluate the expression
        const result = eval(expression);
        
        // Check if result is valid
        if (isFinite(result) && !isNaN(result)) {
            displayValue = result.toString();
        } else {
            displayValue = 'Error';
        }
    } catch (error) {
        displayValue = 'Error';
    }
    updateDisplay();
}

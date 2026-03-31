let calculations = [];

function calculate(num1, num2, operator) {
    let result;

    if (operator === "+") {
        result = num1 + num2;
    } else if (operator === "-") {
        result = num1 - num2;
    } else if (operator === "*") {
        result = num1 * num2;
    } else if (operator === "/") {
        if (num2 === 0) {
            result = "Cannot divide by zero";
        } else {
            result = num1 / num2;
        }
    } else {
        result = "Invalid operator";
    }

    // Store calculation in history
    addToHistory(`${num1} ${operator} ${num2}`, result);

    return result;
}

// Function to add a calculation to history
function addToHistory(operation, result) {
    calculations.push(`${operation} = ${result}`);
}

// Function to display all history
function displayHistory() {
    if (calculations.length === 0) {
        console.log("No stored calculations yet.");
    } else {
        console.log("Calculation History:");
        calculations.forEach((entry, index) => {
            console.log(`${index + 1}: ${entry}`);
        });
    }
}

// Run some calculations
console.log(calculate(15, 5, "+"));
console.log(calculate(10, 2, "*"));
console.log(calculate(8, 0, "/"));

// Show history
displayHistory();
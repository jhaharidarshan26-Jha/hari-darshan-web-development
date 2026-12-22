
function calculate(operator) {

    // Get values from input boxes
    let num1 = parseFloat(document.getElementById("num1").value);

    let num2 = parseFloat(document.getElementById("num2").value);

    let result;

    // Check empty inputs
    if (isNaN(num1) || isNaN(num2)) {
        document.getElementById("result").innerHTML =
            "Please enter both numbers";
        return;
    }

    // Perform calculations
    if (operator === '+') {
        result = num1 + num2;
    }

    else if (operator === '-') {
        result = num1 - num2;
    }

    else if (operator === '*') {
        result = num1 * num2;
    }

    else if (operator === '/') {

        if (num2 === 0) {
            document.getElementById("result").innerHTML =
                "Cannot divide by zero";
            return;
        }

        result = num1 / num2;
    }

    // Display result
    document.getElementById("result").innerHTML =
        "Result: " + result;
}

// Clear calculator
function clearCalculator() {

    document.getElementById("num1").value = "";

    document.getElementById("num2").value = "";

    document.getElementById("result").innerHTML = "Result: 0";
}

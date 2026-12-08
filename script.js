
let currentInput = "0";
let previousInput = null;
let operator = null;
let shouldResetDisplay = false;

const display = document.getElementById("display");

function updateDisplay() {
    display.textContent = currentInput;
}

function appendNumber(number) {
    if (currentInput === "Error" || shouldResetDisplay) {
        currentInput = number;
        shouldResetDisplay = false;
    } else {
        currentInput = currentInput === "0"
            ? number
            : currentInput + number;
    }

    updateDisplay();
}

function appendDecimal() {
    if (currentInput === "Error" || shouldResetDisplay) {
        currentInput = "0.";
        shouldResetDisplay = false;
    } else if (!currentInput.includes(".")) {
        currentInput += ".";
    }

    updateDisplay();
}

function clearDisplay() {
    currentInput = "0";
    previousInput = null;
    operator = null;
    shouldResetDisplay = false;
    updateDisplay();
}

function deleteLast() {
    if (currentInput === "Error" || shouldResetDisplay) {
        currentInput = "0";
        shouldResetDisplay = false;
    } else {
        currentInput = currentInput.length > 1
            ? currentInput.slice(0, -1)
            : "0";
    }

    updateDisplay();
}

function chooseOperator(selectedOperator) {
    if (currentInput === "Error") return;

    if (operator !== null && !shouldResetDisplay) {
        calculate();
    }

    previousInput = parseFloat(currentInput);
    operator = selectedOperator;
    shouldResetDisplay = true;
}

function calculate() {
    if (operator === null || previousInput === null) return;

    const secondInput = parseFloat(currentInput);
    let result;

    switch (operator) {
        case "+":
            result = previousInput + secondInput;
            break;

        case "-":
            result = previousInput - secondInput;
            break;

        case "*":
            result = previousInput * secondInput;
            break;

        case "/":
            result = secondInput === 0
                ? "Error"
                : previousInput / secondInput;
            break;
    }

    currentInput = result === "Error"
        ? "Error"
        : String(Number(result.toPrecision(10)));

    previousInput = null;
    operator = null;
    shouldResetDisplay = true;

    updateDisplay();
}

function percentage() {
    if (currentInput === "Error") return;

    currentInput = String(parseFloat(currentInput) / 100);
    shouldResetDisplay = true;

    updateDisplay();
}

function squareRoot() {
    if (currentInput === "Error") return;

    const number = parseFloat(currentInput);

    if (number < 0) {
        currentInput = "Error";
    } else {
        currentInput = String(
            Number(Math.sqrt(number).toPrecision(10))
        );
    }

    shouldResetDisplay = true;
    updateDisplay();
}

function toggleSign() {
    if (currentInput === "Error" || currentInput === "0") return;

    currentInput = String(parseFloat(currentInput) * -1);
    updateDisplay();
}

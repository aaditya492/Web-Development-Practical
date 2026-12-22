function getNumbers() {
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);

    if (isNaN(num1) || isNaN(num2)) {
        document.getElementById("result").innerText =
            "Please enter both numbers";
        return null;
    }

    return [num1, num2];
}

// Addition
function addition() {
    let numbers = getNumbers();

    if (numbers === null) return;

    let result = numbers[0] + numbers[1];

    document.getElementById("result").innerText =
        "Result: " + result;
}

// Subtraction
function subtraction() {
    let numbers = getNumbers();

    if (numbers === null) return;

    let result = numbers[0] - numbers[1];

    document.getElementById("result").innerText =
        "Result: " + result;
}

// Multiplication
function multiplication() {
    let numbers = getNumbers();

    if (numbers === null) return;

    let result = numbers[0] * numbers[1];

    document.getElementById("result").innerText =
        "Result: " + result;
}

// Division
function division() {
    let numbers = getNumbers();

    if (numbers === null) return;

    if (numbers[1] === 0) {
        document.getElementById("result").innerText =
            "Cannot divide by zero";
    } else {
        let result = numbers[0] / numbers[1];

        document.getElementById("result").innerText =
            "Result: " + result;
    }
}

// Button Event Listeners
document.getElementById("add")
    .addEventListener("click", addition);

document.getElementById("subtract")
    .addEventListener("click", subtraction);

document.getElementById("multiply")
    .addEventListener("click", multiplication);

document.getElementById("divide")
    .addEventListener("click", division);
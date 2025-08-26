const calculator = document.querySelector(".calculator");
const preview = document.querySelector(".preview");
const display = document.querySelector(".display");

let firstValue = null;
let operator = null;
let secondValue = false;
let previewText = "";

function resetCalculator() {
    firstValue = null;
    operator = null;
    secondValue = false;
    previewText = "";
    preview.textContent = "";
    display.value = "";
}

function inputNumber(num) {
    if (secondValue) {
        display.value = num;
        secondValue = false;
    } else {
        display.value = display.value === "" || display.value === "0" ? num : display.value + num;
    }
    preview.textContent = previewText + display.value;
}

function handleOperator(nextOperator) {
    const inputValue = parseFloat(display.value);
    if (operator && secondValue){
        operator = nextOperator;
        previewText = ` ${firstValue} ${operator}`;
        preview.textContent = previewText;
    }

    if (firstValue === null){
        firstValue = inputValue;
    } else if (operator) {
        const result = performCalculation();
        display.value = String(result);
        firstValue = result;
    }

    operator = nextOperator;
    previewText = `${firstValue} ${operator}`;
    preview.textContent = previewText;
    secondValue = true;
}

function performCalculation() {
    const secondNum = parseFloat(display.value);
    if (operator === "+") {
        return firstValue + secondNum;
    } else if (operator === "-") {
        return firstValue - secondNum;
    } else if (operator === "×") {
        return firstValue * secondNum;
    } else if (operator === "÷") {
        return secondNum === 0 ? "Error" : firstValue / secondNum;
    }
}

calculator.addEventListener("click" , (event) => {
    const { target } = event;
    const { action , num , op } = target.dataset;
    
    if (action) {
        if (action === "clearAll") {
            resetCalculator();
        } else if (action === "clearEntry"){
            display.value = "";
            // Update preview to show only the first value and operator
            preview.textContent = ` ${firstValue || ""} ${operator || ""}`;
        } else if (action === "percent") {
            const result =  parseFloat(display.value) / 100;
            display.value = String(result);
        } else if (action === "toggleSign") {
            display.value = String(parseFloat(display.value) * -1);
        } else if (action === "dot") {
            if (!display.value.includes(".")) {
                display.value += ".";
            } else if (action === "equals") {
                const result = performCalculation();
                display.value = String(result);
                preview.textContent = previewText + display.value;
                firstValue = result;
                operator = null;
                secondValue = true;
            }
        }
    } else if (num) {
        inputNumber(num);
    } else if (op) {
        handleOperator(op);
    }
});

document.addEventListener("keydown" , (event) => {
    const key = event.key;

    if ( key >=0 && key <= 9) {
        inputNumber(key);
    } else if (key === ".") {
        if (!display.value.includes(".")) {
            display.value += ".";
        }
    } else if (key === "+" || key === "-" || key === "*" || key === "/") {
        const operatorMap = {
            "+" : "+",
            "-" : "-",
            "*" : "×",
            "/" : "÷"
        };
        handleOperator(operatorMap[key]);
    } else if ( key === "Enter" || key === "=") {
        event.preventDefault();
        const result = performCalculation();
        display.value = String(result);
        preview.textContent = previewText + display.value;
        firstValue = result;
        operator = null;
        secondValue = true;
    } else if ( key === "Escape") {
        resetCalculator();
    } else if (key === "Backspace" || key === "Delete") {
        display.value = display.value.slice(0 , -1);
    }
});

display.value = 0;
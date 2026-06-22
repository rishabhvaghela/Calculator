// Initializing variables to store the first number, current operator, and second number, and display reset state

const display = document.getElementById('display');
let firstNumber = '';
let currentOperator = '';
let secondNumber = '';
let shouldResetDisplay = false;

const themeButton = document.querySelector('.theme');

function applyTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';

    document.documentElement.setAttribute(
        'data-theme',
        savedTheme
    );

    themeButton.classList.toggle(
        'active',
        savedTheme === 'dark'
    );
}

applyTheme();

themeButton.addEventListener('click', () => {

    const currentTheme =
        document.documentElement.getAttribute('data-theme');

    const newTheme =
        currentTheme === 'light' ? 'dark' : 'light';

    document.documentElement.setAttribute(
        'data-theme',
        newTheme
    );

    themeButton.classList.toggle(
        'active',
        newTheme === 'dark'
    );

    localStorage.setItem(
        'theme',
        newTheme
    );
});

//* storing the todos in localstorage
function storedata() {
    localStorage.setItem()
}

// Function that add numbers on display when number buttons are clicked, and handles the logic for first and second numbers based on the current operator.
function appendNumber(number) {

    if (shouldResetDisplay && !currentOperator) {
        firstNumber = '';
        display.value = '0';
        shouldResetDisplay = false;
    }

    if (currentOperator) {

        if (secondNumber === '0') {
            secondNumber = number;
        } else {
            secondNumber += number;
        }

        display.value = firstNumber + ' ' + currentOperator + ' ' + secondNumber;
        console.log(display.value)
    }
    else {
        firstNumber += number;
        display.value = firstNumber;
        // console.log(firstNumber);

    }
}

// Function that appends an operator to the calculator display and handles the logic for calculating the result.
function appendOperator(operator) {
    firstNumber = firstNumber || '0';
    secondNumber = secondNumber || '0';

    if (operator === '+/-') {
        if (currentOperator) {
            secondNumber = (-parseFloat(secondNumber)).toString();
            display.value = secondNumber;
        }
        else {
            firstNumber = (-parseFloat(firstNumber)).toString();
            display.value = firstNumber;
        }
    }
    else {
    if (currentOperator && secondNumber) {
        calculate();
    }
    currentOperator = operator;

    // operator display me show karo
    display.value = firstNumber + ' ' + currentOperator;
}
}

// function that appends a decimal point to the current number being entered, ensuring that only one decimal point can be added to each number.
function appendDecimal() {
    if (currentOperator) {
        if (!secondNumber.includes('.')) {
            secondNumber += '.';
            display.value = secondNumber;
        }
    }
    else {
        if (!firstNumber.includes('.')) {
            firstNumber += '.';
            display.value = firstNumber;
        }
    }
}

// function that calculate using switch cases.
function calculate() {
    let result;
    const num1 = parseFloat(firstNumber);
    const num2 = parseFloat(secondNumber);

    switch (currentOperator) {
        case '+':
            result = num1 + num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case 'x':
            result = num1 * num2;
            break;
        case '/':
            result = num2 !== 0 ? num1 / num2 : 'Error';
            break;
        case '%':
            result = num1 % num2 / 100;
            break;
        default:
            return;
            break;
    }
    display.value = result;
    firstNumber = result.toString();
    currentOperator = '';
    secondNumber = '';
    shouldResetDisplay = true;

}

// function that work for AC(All Clear) button. that clear the display
function clearDisplay() {
    firstNumber = '';
    currentOperator = '';
    secondNumber = '';
    display.value = '0';
}

// function that work for the last letter remove.
function deleteLast() {
    if (currentOperator) {
        secondNumber = secondNumber.slice(0, -1);
        display.value = secondNumber || '0';
    }
    else {
        firstNumber = firstNumber.slice(0, -1);
        display.value = firstNumber || '0';
    }
}


const screen = document.getElementById("screen");
const history = document.getElementById("history");

let currentInput = "0";
let firstNumber = null;
let operator = null;
let shouldReset = false;

// Display numbers
function updateScreen() {
    screen.value = currentInput;
}

// Handle button clicks
document.querySelectorAll(".buttons button").forEach(button => {

    button.addEventListener("click", () => {

        const value = button.textContent;

        if (!isNaN(value) && value !== " ") {
            if (currentInput === "0" || shouldReset) {
                currentInput = value;
                shouldReset = false;
            } else {
                currentInput += value;
            }
        }

        else if (value === "C") {
            currentInput = "0";
            firstNumber = null;
            operator = null;
            history.textContent = "";
        }

        else if (value === "DEL") {
            currentInput = currentInput.slice(0, -1) || "0";
        }

        else if (value === ".") {
            if (shouldReset) {
                currentInput = "0";
                shouldReset = false;
            }

            if (!currentInput.includes(".")) {
                currentInput += ".";
            }
        }

        else if (value === "+" || value === "-" ||
                 value === "×" || value === "÷") {

            firstNumber = Number(currentInput);
            operator = value;
            history.textContent = currentInput + " " + operator;
            shouldReset = true;
        }

        else if (value === "%") {
            currentInput = String(Number(currentInput) / 100);
        }

        else if (value === "=") {

            if (operator !== null) {
                const secondNumber = Number(currentInput);
                let result;

                if (operator === "+") {
                    result = firstNumber + secondNumber;
                }

                else if (operator === "-") {
                    result = firstNumber - secondNumber;
                }

                else if (operator === "×") {
                    result = firstNumber * secondNumber;
                }

                else if (operator === "÷") {
                    result = firstNumber / secondNumber;
                }

                if (operator === "÷" && secondNumber === 0) {
                    currentInput = "Error";
                } else {
                    history.textContent =
                        firstNumber + " " + operator + " " +
                        secondNumber + " =";

                    currentInput = String(
                        Number(result.toPrecision(12))
                    );
                }

                operator = null;
                firstNumber = null;
                shouldReset = true;
            }
        }

        updateScreen();
    });

});
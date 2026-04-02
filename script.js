let add = (num1, num2) => parseFloat(num1) + parseFloat(num2);

let subtract = (num1, num2) => parseFloat(num1) - parseFloat(num2);

let multiply = (num1, num2) => parseFloat(num1) * parseFloat(num2);

let divide = (num1, num2) => parseFloat(num1) / parseFloat(num2);

let operator = null;

let savedNumber = null;

let wasEqual = false;

let toClear = true;

let currentDisplay = document.querySelector(".screenNumber");

currentDisplay.textContent = "0";

let operate = (op, num1, num2) => {
  switch (op) {
    case "addition":
      return add(num1, num2);
    case "subtract":
      return subtract(num1, num2);
    case "multiply":
      return multiply(num1, num2);
    case "divide":
      return divide(num1, num2);
    default:
      return `err ${op}`;
  }
};

let updateDisplay = (numString) => {
  if (toClear == true) {
    clearDisplay();
    toClear = false;
  }

  if (currentDisplay.textContent.length < 8) {
    currentDisplay.textContent += numString;
  }
};

let clearDisplay = () => {
  currentDisplay.textContent = "";
};

document.querySelector("#switch").addEventListener("click", () => {
  //on
  currentDisplay.textContent = "0";
  operator = null;
  savedNumber = null;
  toClear = true;
  wasEqual = false;
});

document.querySelectorAll(".numbers button").forEach((num) => {
  //num
  num.addEventListener("click", () => {
    if (num.id === "decimal") return;
    wasEqual = false;
    updateDisplay(num.textContent);
  });
});

document.querySelectorAll(".operator").forEach((btn) => {
  btn.addEventListener("click", () => {
    wasEqual = false;
    if (operator && savedNumber && !toClear) {
      let result = operate(operator, savedNumber, currentDisplay.textContent);
      savedNumber = currentDisplay.textContent;
      toClear = true;
      updateDisplay(result);
    } else {
      savedNumber = currentDisplay.textContent;
    }
    operator = btn.id;
    toClear = true;
  });
});

document.querySelector("#equal").addEventListener("click", () => {
  if (operator && savedNumber) {
    let result = operate(operator, savedNumber, currentDisplay.textContent);
    if (wasEqual == false) {
      savedNumber = currentDisplay.textContent;
    }
    toClear = true;
    updateDisplay(result);
    operator = null;
  }
  wasEqual = true;
});

document.querySelector("#backspace").addEventListener("click", () => {
  currentDisplay.textContent = currentDisplay.textContent.slice(0, -1);
  if (currentDisplay.textContent === "") {
    currentDisplay.textContent = "0";
    toClear = true;
  }
});

document.querySelector("#decimal").addEventListener("click", () => {
  if (toClear) {
    clearDisplay();
    updateDisplay("0.");
    toClear = false;
  } else if (!currentDisplay.textContent.includes(".")) {
    updateDisplay(".");
  }
});

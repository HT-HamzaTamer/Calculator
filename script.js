// theme
const themeButton = document.querySelector(".themes__toggle ");

const toggleTheme = () => {
  themeButton.classList.toggle("themes__toggle--isActive");
};

themeButton.addEventListener("click", toggleTheme);
themeButton.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    toggleTheme();
  }
});

// logic
let storedNumber = "";
let currentNumber = "";
let operation = "";

const result = document.querySelector(".calc__result");
const elements = document.querySelectorAll("[data-type]");

const updateScreen = (value) => {
  result.innerText = !value ? "0" : value;
};

const numberButtonHandler = (value) => {
  if (value == "." && currentNumber.includes(".")) return;
  if (value == "0" && !currentNumber) return;

  currentNumber += value;
  updateScreen(currentNumber);
};

const resetButtonHandler = () => {
  storedNumber = "";
  currentNumber = "";
  operator = "";

  updateScreen(currentNumber);
};

const deleteButtonHandler = () => {
  if (!currentNumber || currentNumber == "0") return;
  if (currentNumber.length === 1) {
    currentNumber = "";
  } else {
    currentNumber = currentNumber.substring(0, currentNumber.length - 1);
  }
  updateScreen(currentNumber);
};
const opreationHandler = (operationValue) => {
  if (!storedNumber && !currentNumber) return;
  if (currentNumber && !storedNumber) {
    storedNumber = currentNumber;
    currentNumber = "";
    operation = operationValue;
  } else if (storedNumber) {
    operation = operationValue;
    if (currentNumber) excuteOpertaion();
  }
};
const excuteOpertaion = () => {
  if (currentNumber && storedNumber && operation) {
    switch (operation) {
      case "+":
        currentNumber = parseFloat(storedNumber) + parseFloat(currentNumber);
        break;
      case "-":
        currentNumber = parseFloat(storedNumber) - parseFloat(currentNumber);
        break;
      case "*":
        currentNumber = parseFloat(storedNumber) * parseFloat(currentNumber);
        break;
      case "/":
        currentNumber = parseFloat(storedNumber) / parseFloat(currentNumber);
        break;
    }
    storedNumber = "";
    updateScreen(currentNumber);
  }
};

const keyButtonHandler = (element) => {
  element.addEventListener("click", () => {
    const type = element.dataset.type;
    if (type === "number") {
      numberButtonHandler(element.dataset.value);
    } else if (type === "operation") {
      switch (element.dataset.value) {
        case "c":
          resetButtonHandler();
          break;
        case "Backspace":
          deleteButtonHandler();
          break;
        case "Enter":
          excuteOpertaion();
          break;
        default:
          opreationHandler(element.dataset.value);
      }
    }
  });
};

elements.forEach(keyButtonHandler);

const availbleNumbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "."];
const availbleOperations = ["+", "-", "*", "/"];
const allAvailbleKeys = [
  ...availbleNumbers,
  ...availbleOperations,
  "Enter",
  "c",
  "Backspace",
];

window.addEventListener("keydown", (event) => {
  keyboardWithHover(event.key);
});
const keyboardWithHover = (key) => {
  if (allAvailbleKeys.includes(key)) {
    const element = document.querySelector(`[data-value="${key}"]`);

    element.classList.add("hover");
    element.click();
    setTimeout(() => element.classList.remove("hover"), 150);
  }
};

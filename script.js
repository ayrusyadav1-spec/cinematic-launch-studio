const display = document.getElementById("display");
const history = document.getElementById("history");
const keypad = document.querySelector(".keypad");

let expression = "";
let justCalculated = false;

const operators = new Set(["+", "-", "*", "/", "%"]);

function updateDisplay() {
  display.textContent = expression || "0";
}

function appendValue(value) {
  if (justCalculated && !operators.has(value)) {
    expression = "";
  }

  if (operators.has(value)) {
    if (!expression && value !== "-") return;
    if (operators.has(expression.at(-1))) {
      expression = expression.slice(0, -1) + value;
    } else {
      expression += value;
    }
  } else if (value === ".") {
    const parts = expression.split(/[\+\-\*\/%]/);
    const current = parts.at(-1) || "";
    if (current.includes(".")) return;
    expression += current ? "." : "0.";
  } else {
    expression += value;
  }

  justCalculated = false;
  updateDisplay();
}

function clearAll() {
  expression = "";
  history.textContent = "";
  updateDisplay();
}

function deleteLast() {
  if (justCalculated) {
    clearAll();
    return;
  }
  expression = expression.slice(0, -1);
  updateDisplay();
}

function calculate() {
  if (!expression || operators.has(expression.at(-1))) return;
  try {
    const result = Function(`"use strict"; return (${expression})`)();
    if (!Number.isFinite(result)) throw new Error("Invalid result");
    history.textContent = `${expression} =`;
    expression = Number.isInteger(result) ? String(result) : String(+result.toFixed(8));
    justCalculated = true;
    updateDisplay();
  } catch {
    history.textContent = "Invalid expression";
    expression = "";
    display.textContent = "Error";
    justCalculated = true;
  }
}

keypad.addEventListener("click", (event) => {
  const key = event.target.closest("button");
  if (!key) return;

  const { value, action } = key.dataset;
  if (value) appendValue(value);
  if (action === "clear") clearAll();
  if (action === "delete") deleteLast();
  if (action === "equals") calculate();
});

document.addEventListener("keydown", (event) => {
  const { key } = event;

  if ((key >= "0" && key <= "9") || operators.has(key)) {
    appendValue(key);
    return;
  }

  if (key === ".") {
    appendValue(".");
    return;
  }

  if (key === "Enter" || key === "=") {
    event.preventDefault();
    calculate();
    return;
  }

  if (key === "Backspace") {
    deleteLast();
    return;
  }

  if (key === "Escape") {
    clearAll();
  }
});

updateDisplay();

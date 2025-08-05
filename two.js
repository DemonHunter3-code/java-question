
let number1 = parseFloat(prompt("Enter first number:"));
let operator = prompt("Enter an operator (+, -, *, /):");
let number2 = parseFloat(prompt("Enter  second number:"));
let result;

if (isNaN(number1) || isNaN(number2)) {
  alert("Invalid input. Please enter a valid numbers.");
} else {
  if (operator === "+") {
    result = number1 + number2;
    alert("Result: " + result);
  } else if (operator === "-") {
    result =number1 - number2;
    alert("Result: " + result);
  } else if (operator === "*") {
    result = number1 * number2;
    alert("Result: " + result);
  } else if (operator === "/") {
    if (number2 === 0) {
      alert("Can not divide by zero.");
    } else {
      result = number1 / number2;
      alert("Result: " + result);
    }
  } else {
    alert("Invalid operator.");
  }
}

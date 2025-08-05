// Program to find the largest of three numbers

let num1 = parseFloat(prompt("Enter the first number:"));
let num2 = parseFloat(prompt("Enter the second number:"));
let num3 = parseFloat(prompt("Enter the third number:"));

if (isNaN(number1) || isNaN(number2) || isNaN(number3)) {
  alert("Please enter valid numbers.");
} else {
  let largest;

  if (number1 >= number2 && number1 >= number3) {
    largest = number1;
  } else if (number2 >= number1 && number2 >= number3) {
    largest = number2;
  } else {
    largest = number3;
  }

  alert("The largest number is: " + largest);
}

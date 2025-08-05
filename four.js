// Multiplication Table using a loop

let number = parseInt(prompt("Enter a number:"));

if (isNaN(number)) {
  console.log("Invalid input. Please enter a valid number.");
} else {
  console.log("Multiplication Table for " + number + ":");
  
  for (let i = 1; i <= 10; i++) {
    console.log(number + " x " + i + " = " + (number * i));
  }
}

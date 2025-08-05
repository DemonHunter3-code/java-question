// Sum of numbers from 1 to N

let N = parseInt(prompt("Enter a number N:"));

if (isNaN(N) || N <= 0) {
  alert("Please enter a valid positive number.");
} else {
  let sum = 0;

  for (let i = 1; i <= N; i++) {
    sum += i;
  }

  alert("The sum of numbers from 1 to " + N + " is: " + sum);
}

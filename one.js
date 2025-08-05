 function checkEvenOrOdd() {
      const num = parseInt(document.getElementById("numberInput").value);
      const result = document.getElementById("result");

      if (isNaN(num)) {
        result.textContent = "Please enter a valid number.";
      } else if (num % 2 === 0) {
        result.textContent = num + " is an even number.";
      } else {
        result.textContent = num + " is an odd number.";
      }
    }

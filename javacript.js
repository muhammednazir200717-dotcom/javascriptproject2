/***********************
 STRING MANIPULATION
***********************/

// Reverse a string
function reverseString(str) {
  return str.split("").reverse().join("");
}

// Count characters in a string
function countCharacters(str) {
  return str.length;
}

// Capitalize first letter of each word
function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}


/***********************
 ARRAY FUNCTIONS
***********************/

// Find maximum value in an array
function findMax(arr) {
  return Math.max(...arr);
}

// Find minimum value in an array
function findMin(arr) {
  return Math.min(...arr);
}

// Sum of array elements
function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}

// Filter array based on condition (example: even numbers)
function filterEvenNumbers(arr) {
  return arr.filter(num => num % 2 === 0);
}


/***********************
 MATHEMATICAL FUNCTIONS
***********************/

// Factorial of a number
function factorial(n) {
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}

// Prime number check
function isPrime(n) {
  if (n <= 1) return false;

  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

// Fibonacci sequence (n terms)
function fibonacci(n) {
  let sequence = [0, 1];

  for (let i = 2; i < n; i++) {
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  }

  return sequence.slice(0, n);
}


/***********************
 TESTING THE FUNCTIONS
***********************/

console.log(reverseString("hello"));          // olleh
console.log(countCharacters("JavaScript"));   // 10
console.log(capitalizeWords("i love coding"));// I Love Coding

console.log(findMax([3, 7, 1, 9]));           // 9
console.log(findMin([3, 7, 1, 9]));           // 1
console.log(sumArray([1, 2, 3, 4]));          // 10
console.log(filterEvenNumbers([1,2,3,4,5,6]));// [2,4,6]

console.log(factorial(5));                    // 120
console.log(isPrime(7));                      // true
console.log(fibonacci(7));                    // [0,1,1,2,3,5,8]

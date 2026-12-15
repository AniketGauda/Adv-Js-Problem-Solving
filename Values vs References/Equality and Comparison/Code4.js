// Comparison operators and strings.

console.log(10 < 9);        // Output> false
console.log("10" < 9);      // Output> false
console.log("10" < "9");    // Output> true

const arr = [1, 10, 9];

let brr = [...arr].sort();
console.log(brr);           // Output> [1, 10, 9]  by default it's takes string

let crr = [...arr].sort((a, b) => a - b);
console.log(crr);           // Output> [1, 9, 10]

// "+" vs "-"

console.log(9 + "2")        // Output> 92 (+ with a string means concatenation) 
console.log(2 - "9")        // Output> -7 (- always converts to numbers)
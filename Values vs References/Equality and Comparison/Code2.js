// NaN is not equal to itself.

console.log(NaN === NaN);           // Output> false
console.log(Number.isNaN(NaN))      // Output> true (Proper way to check Not a number)
console.log(Object.is(NaN, NaN))    // Output> true

// Object.is will work same as === with 2 differences.

console.log(Object.is(NaN, NaN))   // true  (=== says false)
console.log(Object.is(0, -0))      // false (=== says true)

const p = {a: 1};
const q = {a: 1};

console.log(p === q)    // Output> false
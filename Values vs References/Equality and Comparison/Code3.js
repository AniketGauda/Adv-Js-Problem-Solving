// Truthy and falsy

/*
    There are exactly eight falsy values: false, 0, -0, 0n, "", null, undefined, NaN. 
    Everything else is truthy
*/

console.log(Boolean({}));            // Output> true
console.log(Boolean([]));            // Output> true
console.log(Boolean("0"));           // Output> true
console.log(Boolean("false"))        // Output> true

// typeof oddities

console.log(typeof {})                  // Output> object
console.log(typeof [])                  // Output> object
console.log(typeof (() => {}))          // Output> function
console.log(typeof NaN)                 // Output> Number
// Problem - XVII

function P() {}
const x = new P();

console.log(x instanceof P);        // Output> true

P.prototype = {};

console.log(x instanceof P);        // Output> false
console.log(new P() instanceof P);  // Output> true
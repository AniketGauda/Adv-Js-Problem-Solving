// Problem - VIII

function F() {}
const f = new F();

console.log(f.prototype);                                           // Output> undefined
console.log(F.prototype.constructor === F);                         // Output> true
console.log(Object.getPrototypeOf(F) === F.prototype);              // Output> false
console.log(Object.getPrototypeOf(F) === Function.prototype);       // Output> true
console.log(Object.getPrototypeOf(f) === F.prototype);              // Output> true
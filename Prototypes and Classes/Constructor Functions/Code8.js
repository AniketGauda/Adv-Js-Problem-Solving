// Problem - IX

function P() {}
const early = new P();

P.prototype = { hi() { return "hi"; } };

const late = new P();

console.log(typeof early.hi, typeof late.hi);                       // Output> undefined function
console.log(late.constructor === P, late.constructor === Object);   // Output> false true
console.log(
    Object.getPrototypeOf(early) === P.prototype,                   // Output> false 
    Object.getPrototypeOf(late) === P.prototype                     // Output> true
);
// Problem - I

let a = 5;
let b = a;
b = 10;
console.log(a, b);    // Output> 5 10

const x = { v: 5 };
const y = x;
y.v = 10;
console.log(x.v, y.v);  // Output> 10 10
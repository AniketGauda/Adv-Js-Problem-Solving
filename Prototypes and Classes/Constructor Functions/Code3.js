// Mutable Data belongs in the constructor

function Cart() {}
Cart.prototype.items = [];          // shared by every Cart!

const c1 = new Cart();
const c2 = new Cart();
c1.items.push("x");
console.log(c2.items);              // Output> ["x"]

function Cart2() { this.items = []; }   // each instance gets its own

const c3 = new Cart2();
const c4 = new Cart2();

c3.items.push("y");
console.log(c4.items);              // Output> []
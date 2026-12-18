// Problem - VII

function A() { this.x = 1; }
function B() { this.x = 2; return { x: 3 }; }
function C() { this.x = 4; return 99; }

console.log(new A().x, new B().x, new C().x);                   // Output> 1 3 4
console.log(
    Object.getPrototypeOf(new B()) === B.prototype,             // Output> false
    Object.getPrototypeOf(new C()) === C.prototype              // Output> true
);
// Problem - X

console.log(typeof foo);     // function
console.log(typeof bar);     // function

var foo = function () {};
function bar() {}
function foo() {}

console.log(typeof foo);     // function
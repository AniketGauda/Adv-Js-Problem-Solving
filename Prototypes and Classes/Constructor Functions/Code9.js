// Problem - X 

"use strict";

function Counter() {
    this.n = 0;
    this.incArrow = () => ++this.n;
}
Counter.prototype.incProto = function () { return ++this.n; };

const c = new Counter();
const { incArrow, incProto } = c;

console.log(incArrow(), incArrow());   //Output>  1 2
try { console.log(incProto()); } catch (e) { console.log(e.name); } //Output> TypeError
console.log(c.n);   // Output> 2
console.log(c.incArrow === new Counter().incArrow, c.incProto === new Counter().incProto);
// Output> false true
"use strict";

function make() {
    let n = 0;
    return {
        n: 100,
        inc() { n++; return n; },
        incThis() { this.n++; return this.n; },
    };
}

const o = make();
const { inc, incThis } = o;

console.log(inc());  // Output> 1
console.log(o.incThis());  // Output> 101
try { console.log(incThis()); } catch (e) { console.log(e.name); } // Output> TypeError
console.log(o.inc(), o.n);  // Output> 2 101
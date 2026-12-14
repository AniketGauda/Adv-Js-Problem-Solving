// Problem - II

function update(obj, num) {
    obj.v = 99;   // Changed the shared reference value
    obj = { v: 0 };  // Reassign to local object, won't impact outside.
    obj.v = 50;    // mutate the value of local object.
    num = 99;      // local copy only
}

const o = { v: 1 };
let n = 1;
update(o, n);
console.log(o.v, n);    // Output> 99 1
// Passing to functions.

/*
    JavaScript always passes a copy of what the variable holds. 
    For primitives that's the value; for objects that's the reference.
*/

function change(obj, val) {
    obj.v = 99;    // follows the reference, changed the shared object.
    obj = { v: 1 };  // reassign to local variable, outside uneffected.
    val = 99;  // local copy only
}

const o = { v: 1 }
let n = 5;
change(o, n);
console.log(o.v, n);    // Output> 99 5

/*
    Mutating the object through the parameter affects the caller.
    Reassigning the parameter does not.
*/
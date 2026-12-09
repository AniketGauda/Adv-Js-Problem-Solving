// Let & const is also hoisted but in TDZ.

/*
    Temporal Dead Zone (TDZ) :- stretch from the start of the scope until the declaration line.
*/

// let is also hoisted, here is the proof.

let x = 1;
{
    console.log(x);    // ReferenceError: x is not defined.
    let x = 3;
}

/*
    If the inner let x weren't hoisted, JS would just use the outer x and print 1. 
    Instead it already knows about the inner x (hoisted) but it's in the TDZ, so it throws.
*/
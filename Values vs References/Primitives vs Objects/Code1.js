/*
    Js has 2 families of values
        - Primitive: 
            String, Number, BigInt, Boolean, Symbol, null, undefined.
            They are immutable & are copied by value.
            Assignment makes an independent copy.
        
        - Objects: 
            Everything else. (Plain Object, Arrays, Functions, Date, Map & Set)
            The variable doesn't hold the Object itself, it holds the reference to it.
            Assignment copies the Reference, not the object.
*/

let a = 5;
let b = a;   // It's makes another copy of 5
b = 10;
console.log(a, b);   // output> 5 10

let x = { val : 5 };
let y = x;  // Y gets the Reference of x (Same Object)
y.val = 10;
console.log(x.val, y.val);    // Output> 10 10
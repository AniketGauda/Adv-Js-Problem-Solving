// Problem - XIX

console.log(Object.is(NaN, NaN), NaN === NaN);      // Output> true false
console.log(Object.is(0, -0), 0 === -0);            // Output> false true

const a = [];
const b = false;

console.log([] == false, a === b, Boolean([]));     // Output> true false true

/*
    Number([]) -> 0
    Number(false) -> 0

    Conversion 
        Boolean (one side) -> Number
        object (one side)  -> Primitive
        String vs Number   -> Number
*/
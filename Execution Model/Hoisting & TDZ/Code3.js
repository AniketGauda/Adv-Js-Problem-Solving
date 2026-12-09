// Functions: Declaration v/s Expression

/*
    - A function declaration is fully hoisted, so you can call it before its line,
    - A function expression or arrow function is just a value stored in a variable, 
      so it follows that variable's rules
*/

greet();
function greet() {
    console.log('Hii!');
}

sayVar();
var sayVar = () => console.log("var");   // TypeError: sayVar is not a function

sayLet();
const sayLet = () => console.log("let"); // RefError: cannot access sayLet before initialization

/*
    Notice the different error types. TypeError means "it exists but isn't callable.
    "ReferenceError means "you can't access it at all.
*/
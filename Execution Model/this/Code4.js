// Rule 4
/*
    Default binding: a plain call like greet() with nothing left of the dot. 
    In non-strict code, this is the global object. 
    In strict mode (ES modules, class bodies, files with "use strict"), this is undefined.
*/

// Common `this` bugs

/*
    1) Lost Binding: Pulling a method out of its object removes the thing left of the dot.
*/

// "use strict"

const user = {
    username: "All__Small",
    greet: function() {
        console.log(this.username);
    }
}

let g = user.greet;
g();  

// in strict: TypeError: Can't read properties of undefined (reading username)
// in non-strict: undefined (reads username of the global object)

/*
    The same thing happens when you pass a method as a callback. 
    The caller (not you) decides how it's invoked:
*/

setTimeout(user.greet, 4000);
[1, 2].forEach(user.greet);
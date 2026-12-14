// Problem - XVI

"use strict";

const user = {
    userName: "Aniket",
    greet() { return this.userName; },
};

console.log(user.greet());  // Output> Aniket
const g = user.greet;
console.log(g());   // TypeError: Can't read properties of undefined.
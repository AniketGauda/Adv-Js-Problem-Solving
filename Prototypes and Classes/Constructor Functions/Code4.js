// Forgetting new

// "use strict";

function User(name) {
    this.name = name;
}

User.prototype.greet = function() {
    return `Hi ${this.name}`;
}

// A constructor is an ordinary function. Called without new, the default binding rule applies.

const usr = User("A");  // no new
// in strict mode: This is undefined> TypeError
// In non-stcict mode, This is global object -> creates a global name, returns undefined.

console.log(usr);

const newUser = new User("Aniket");
console.log(newUser.greet());

User.prototype.shout = function() {
    return `${this.name.toUpperCase()}`
}

console.log(newUser.shout());
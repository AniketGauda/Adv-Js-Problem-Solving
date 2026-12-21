// Problem - XI

class User {
    role = "guest";
    constructor(name) { this.name = name; }
    greet() { return "hi " + this.name; }
}

const u = new User("A");

console.log(typeof User, Object.hasOwn(u, "name"), Object.hasOwn(u, "role"), Object.hasOwn(u, "greet"));
// Output> function true true false
console.log(u.greet === new User("B").greet);               // Output> true
console.log(Object.getPrototypeOf(u) === User.prototype);   // Output> true
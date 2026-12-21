// Problem - XIII

class User {
    constructor(name) { this.name = name; }
    greet() { return "hi " + this.name; }
    static create(name) { return new this(name); }
}

class Admin extends User {
    greet() { return super.greet() + " (admin)"; }
}

const a = Admin.create("A");

console.log(a.greet());     // Output> hi a (admin)
console.log(Object.getPrototypeOf(a) === Admin.prototype, Object.getPrototypeOf(Admin.prototype) === User.prototype);
// Output> true true
console.log(Object.getPrototypeOf(Admin) === User);     // Output> true
console.log(Object.hasOwn(Admin.prototype, "greet"), Object.hasOwn(Admin, "create"));
// Output> true false
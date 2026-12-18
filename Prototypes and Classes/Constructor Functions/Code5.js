// Problem - VI

function User(name) {
    this.name = name;
}
User.prototype.greet = function () {
    return "hi " + this.name;
};

const u1 = new User("A");
const u2 = new User("B");

console.log(u1.greet(), u2.greet());                                    // Output> hi A hi B
console.log(u1.greet === u2.greet);                                     // Output> true
console.log(Object.hasOwn(u1, "name"), Object.hasOwn(u1, "greet"));     // Output> true false
console.log(Object.getPrototypeOf(u1) === User.prototype);              // Output> true
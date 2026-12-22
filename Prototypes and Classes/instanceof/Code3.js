// Problem - XVI

class Animal {}
class Dog extends Animal {}
const d = new Dog();

console.log(d instanceof Dog, d instanceof Animal, d instanceof Object);
// Output> true true true
console.log(Animal.prototype.isPrototypeOf(d), Dog.prototype.isPrototypeOf(new Animal()));
// Output> true false
console.log([] instanceof Array, Array.isArray([]), typeof []);
// Output> true true Object
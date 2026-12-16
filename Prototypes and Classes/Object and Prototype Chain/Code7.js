// Problem - III

const proto = {
    greet() { return "hi " + this.name; },
};

const u1 = Object.create(proto);
u1.name = "A";
const u2 = Object.create(proto);

console.log(u1.greet());      // Output> hi A
console.log(u2.greet());      // Output> hi undefined

const g = u1.greet;
console.log(g === u2.greet);  // Output> true
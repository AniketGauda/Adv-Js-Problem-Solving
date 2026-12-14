/*
    For Normal Function, 'this' is decided by how the function is called.
    - There are 4 rules, when more than 1 applies, the higher one wins
*/

// Rule 1
// new Binding: new Foo() makes a fresh empty object, and this is that object.

function Foo(name) {
    this.name = name ?? "David"
}

const myFoo = new Foo();
console.log(myFoo.name);

const nextFoo = new Foo("Yatharth");
console.log(nextFoo.name);
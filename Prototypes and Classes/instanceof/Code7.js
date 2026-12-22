// Problem - XX

function User(name) { this.name = name; }
User.prototype.greet = function () { return "hi " + this.name; };

function myNew(ctor, ...args) {
    // 1. Create Object
    const obj = {};

    // 2. Link prototype
    Object.setPrototypeOf(obj, ctor.prototype);

    // 3. Execute constructor
    const result = ctor.apply(obj, args);
    
    // 4. Return according to constructor return value
    if (result !== null && typeof result === "object") {
        return result;
    }

    return obj;
}

const u = myNew(User, "A");
console.log(u.greet());                                // "hi A"
console.log(u instanceof User);                        // true
console.log(Object.hasOwn(u, "name"), Object.hasOwn(u, "greet"));   // true false

function B() { this.x = 2; return { x: 3 }; }
function C() { this.x = 4; return 99; }

console.log(myNew(B).x, myNew(C).x);                   // 3 4
console.log(myNew(B) instanceof B, myNew(C) instanceof C);   // false true
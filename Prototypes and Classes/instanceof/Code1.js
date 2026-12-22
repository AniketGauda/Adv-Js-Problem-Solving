// instanceof

/*
    obj instanceof C asks one question: is C.prototype anywhere in obj's prototype chain?
*/

class Animal {}
class Dog extends Animal {}
const d = new Dog();

console.log(d instanceof Dog);      // true   d.__proto === Dog.prototype
// console.log(Object.getPrototypeOf(d) === Dog.prototype)
console.log(d instanceof Animal);   // true   d.__proto__.__proto__ === Animal.prototype
// console.log(d.__proto__.__proto__ === Animal.prototype)
console.log(d instanceof Object);   // true d.__proto__.__proto__.__proto__ === Object.prototype
// console.log(d.__proto__.__proto__.__proto__ === Object.prototype)

/*
    Limits worth knowing:

    + It checks the chain, not "was it built by new C". If you reassign C.prototype later, 
      instanceof changes its answer for old instances.
    + For primitives it's always false: "a" instanceof String is false.
    + Objects from another JS realm (an iframe, say) fail the check. 
      That's why you use Array.isArray(x) and not x instanceof Array.
    + Subclassing Error and checking instanceof can break under some transpiler setups. 
      Test it in your RN build before relying on it for error handling.
*/
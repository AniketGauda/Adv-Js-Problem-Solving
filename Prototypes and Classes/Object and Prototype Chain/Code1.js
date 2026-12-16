const animal = {
    eats: true
}

const dog = Object.create(animal);   // dog's prototype is animal.
dog.bark = true;

console.log(dog.bark);      // true (own property)
console.log(dog.eats);      // true (found on the prototype)

/*
    dog doesn't contain eats, but the lookup still finds it. That's the whole idea.

    The lookup rule

    When you read obj.x, JS does this:

    Is x an own property of obj? If yes, use it.
    If not, look at obj's prototype. Same question there.
    Keep going up the chain until it's found, 
    or until the prototype is null (the end of the chain), which gives undefined.
*/

const a = { x: 1 };
const b = Object.create(a);
const c = Object.create(b);

console.log(c.x);   // 1, found two links up: c → b → a
console.log(c.y);   // undefined, the chain ended at null
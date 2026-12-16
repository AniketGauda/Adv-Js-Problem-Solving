// Reading and Setting the Prototype

const animal = {
    eats: true
}
const other = {};

const dog = Object.create(animal);
dog.barks = true;

console.log(Object.getPrototypeOf(dog) === animal);
Object.setPrototypeOf(dog, other);       // possible, but slow; avoid it

/*
    You'll also see obj.__proto__. It works as a getter/setter for the same link, 
    but prefer Object.getPrototypeOf in real code.
*/

// An Object with no prototype

const bare = Object.create(null);
bare.x = 1;
console.log(bare.toString);   // undefined
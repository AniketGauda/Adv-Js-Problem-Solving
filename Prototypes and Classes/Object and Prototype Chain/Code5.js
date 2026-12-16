// Problem - I

const animal = { eats: true };
const dog = Object.create(animal);
dog.barks = true;

console.log(dog.barks);                     // Output> true
console.log(dog.eats);                      // Output> true
console.log(dog.flies);                     // Output> undefined
console.log(Object.hasOwn(dog, "eats"));    // Output> false
console.log(Object.keys(dog));              // Output> ["barks"]
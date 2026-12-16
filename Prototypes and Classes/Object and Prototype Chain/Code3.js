// Own vs Inherited Properties.

const animal = { eats: true };
const dog = Object.create(animal);
dog.barks = true;

console.log("eats" in dog);                 // true  (inherited)
console.log(Object.hasOwn(dog, "eats"));    // false (own only)
console.log(Object.hasOwn(dog, "barks"));   // true
console.log(Object.keys(dog));              // ["barks"]  (own only)

// for..in odds one out, also loop over inherited enumrable properties.

for(const key in dog) {
    console.log('Key:', key , '--------------------------' ,'Value:', dog[key]);
}
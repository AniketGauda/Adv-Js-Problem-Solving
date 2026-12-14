// Equality Compares references for objects

console.log(5 === 5);           // true  (same value) 
const a = {}, b = {} ;       
console.log(a === b);           // false (two different objects)
const p = {};
const q = p;
console.log(p === q);         // true  (same reference)

/*
    const stops you from replacing the reference, 
    but it can't stop mutation through that reference.
*/

const obj = {
    name: 'Aniket',
    place: 'BTM',
    company: 'Enhancesys Innovation Pvt. Ltd.'
}

console.log(obj);
obj.place = 'BTM-Layout'   // Mutation is allowed
// obj = {}                   // Assignmet is not allowed
console.log(obj);
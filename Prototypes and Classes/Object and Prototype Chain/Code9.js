// Problem - V

const grand = { a: 1, list: [] };
const parent = Object.create(grand);
parent.b = 2;
const child = Object.create(parent);
child.c = 3;

/*
    child = {
        a: 1 (from grand's Prototype)
        b: 2 (from parent's Prototype)
        c: 3 (Own Prop)
        list: [] (from grand's Prototype)
    }
*/
console.log(child.a, child.b, child.c);                 // Output> 1 2 3

child.a = 10;

/*
    a: 10 (Own Prop) (grand's Prototype overwritten)
    b: 2 (from parent's Prototype)
    c: 3 (Own Prop)
    list: [] (from grand's Prototype)
*/

console.log(child.a, parent.a, grand.a);                // Output> 10 1 1

child.list.push("x");

/*
    a: 10 (Own Prop) (grand's Prototype overwritten)
    b: 2 (from parent's Prototype)
    c: 3 (Own Prop)
    list: ["x"] (from grand's Prototype) (Changed the shared object)
*/

console.log(grand.list, parent.list === child.list);    // Output> ["x"] true

const seen = [];
for (const k in child) seen.push(k);                
console.log(Object.keys(child), seen);                  // Output> ['c','a'] ['c', 'a', 'b', 'list']
console.log("a" in parent, Object.hasOwn(parent, "a")); // Output> true false
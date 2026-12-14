/*
    Also note that map and filter return a new array, 
    but the elements inside are the same references:
*/

const users = [{ id: 1 }, { id: 2 }];
const copy = users.map(u => u);
copy[0].id = 99;
console.log(users[0].id);   // Output> 99

// Object.freeze is shallow too

const cfg = Object.freeze({ a: 1, nested: { b: 2 } });
cfg.a = 5;           // ignored (TypeError in strict mode)
cfg.nested.b = 5;    // works: nested is not frozen
console.log(cfg);
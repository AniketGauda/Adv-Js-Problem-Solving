// Problem - X

const cfg = Object.freeze({ a: 1, nested: { b: 2 }, list: [1, 2] });

cfg.a = 5;         // ignored in non-strict mode. in strict mode TypeError will come
cfg.nested.b = 5;  // Change the value of cfg cause freeze is shallow copy
cfg.list.push(3);  // now list contains [1, 2, 3]

const copy = { ...cfg };
copy.a = 9;          // Outer layer thus protected.
copy.nested.b = 7;   // nested layer thus will change

/*
    {
        a: 1,
        nested: {b: 7},
        list: [1, 2, 3]
    }
*/

console.log(cfg.a, cfg.nested.b, cfg.list, Object.isFrozen(copy));
// Output> 1 7 [1, 2, 3] false
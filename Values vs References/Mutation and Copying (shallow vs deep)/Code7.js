// Problem - IX

const src = {
    d: new Date(0),
    u: undefined,
    f: () => 1,
    n: NaN,
    list: [1, undefined],
};

const c = JSON.parse(JSON.stringify(src));

// console.log(c);

console.log(typeof c.d, "u" in src, "f" in c, c.n, c.list);
// Output> String false false null [1, null]
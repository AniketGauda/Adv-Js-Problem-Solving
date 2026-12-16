// Problem - II

const base = { count: 1, tags: [] };
const a = Object.create(base);
const b = Object.create(base);

a.count = 5;
a.tags.push("x");
b.tags = ["y"];

console.log(base.count, b.count);           // Output> 1 1
console.log(base.tags, a.tags, b.tags);     // Output> ["x"] ["x"] ["y"]
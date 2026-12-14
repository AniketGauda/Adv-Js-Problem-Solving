// Problem - XVII

// NOTE: new binding takes precedence over bind() binding.

function show() { return this.n; }

const a = { n: 1 };
const b = { n: 2 };

const bound = show.bind(a);

console.log(bound());  // Output> 1
console.log(bound.call(b));  // Output> 1
console.log(show.call(b));   // Output> 2
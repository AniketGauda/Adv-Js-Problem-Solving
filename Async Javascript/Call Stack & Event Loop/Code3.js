// Problem - I

console.log("A");
setTimeout(() => console.log("B"), 0);
console.log("C");

// Output: A > C > B
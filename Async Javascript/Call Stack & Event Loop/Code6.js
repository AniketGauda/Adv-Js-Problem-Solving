// Problem - IV

setTimeout(() => console.log("A"), 100);
setTimeout(() => console.log("B"), 0);
setTimeout(() => console.log("C"), 50);

const start = Date.now();
while (Date.now() - start < 200) {}   // block for 200 ms

console.log("D");

// Output: D > B > C > A
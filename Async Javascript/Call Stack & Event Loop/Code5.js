// Problem - III

setTimeout(() => console.log("T1"), 0);

Promise.resolve().then(() => {
    console.log("P1");
    Promise.resolve().then(() => console.log("P2"));
    setTimeout(() => console.log("T2"), 0);
});

Promise.resolve().then(() => console.log("P3"));

console.log("S");

// Output: S > P1 > P3 > P2 > T1 > T2
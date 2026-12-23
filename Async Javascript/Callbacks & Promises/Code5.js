// Problem - VI

const p = new Promise((resolve) => {
    console.log("A");
    resolve("B");
    console.log("C");
});

p.then(v => console.log(v));
console.log("D");

// Output> A > C > D > B

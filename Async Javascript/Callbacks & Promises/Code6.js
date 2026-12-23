// Problem - VII

Promise.resolve(1)
  .then(n => { n + 1; })
  .then(n => { console.log("a", n); return n; })
  .then(n => Promise.resolve(10))
  .then(n => { console.log("b", n); throw new Error("x"); })
  .then(() => console.log("skipped"))
  .catch(e => { console.log("c", e.message); return 5; })
  .then(n => console.log("d", n));

/*
    Output
        a 2
        b 10
        c x
        d 5
*/
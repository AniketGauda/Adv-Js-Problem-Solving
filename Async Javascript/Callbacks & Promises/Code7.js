// Problem - VIII

Promise.reject(new Error("e1"))
  .then(() => console.log("A"))
  .catch(e => { console.log("B", e.message); throw new Error("e2"); })
  .catch(e => { console.log("C", e.message); })
  .then(() => console.log("D"))
  .finally(() => { console.log("E"); return "ignored"; })
  .then(v => console.log("F", v));

/*
    Output>
        B e1
        C e2
        D
        E
        F undefined
*/
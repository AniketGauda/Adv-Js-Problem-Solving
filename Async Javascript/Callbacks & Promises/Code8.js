// Problem - IX

const wait = (ms, v) => new Promise(r => setTimeout(() => r(v), ms));

// Version 1
wait(10, "a")
    .then(v => {
        wait(10, "b").then(x => console.log("inner", x));
    })
    .then(v => console.log("outer", v));

/*
    Output
    outer undefined
    inner b
*/

// Version 2
wait(10, "a")
    .then(v => {
        return wait(10, "b").then(x => { console.log("inner", x); return x; });
    })
    .then(v => console.log("outer", v));

/*
    Output
    outer b
    inner b
*/
// Problem - IX

let a = 1;

function f() {
    console.log("start");    // start
    console.log(a);          // ReferenceError: a is not defined
    let a = 2;
    console.log(a);
}

f();
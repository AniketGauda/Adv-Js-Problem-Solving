// Problem - XII

function outer() {
    let n = 0;
    return {
        inc: () => ++n,
        dec: () => --n,
    };
}

const a = outer();
a.inc();
a.inc();

const b = a;
b.dec();

console.log(a.inc(), b.inc());    // output> 2 3
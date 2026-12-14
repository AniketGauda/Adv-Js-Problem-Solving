// Problem - XIII

function createFns() {
    const fns = [];
    let x = 1;
    fns.push(() => x);
    x = 2;
    fns.push(() => x);
    x = 3;
    return fns;
}

console.log(createFns().map(f => f()));   // output> [3, 3]
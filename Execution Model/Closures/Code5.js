// Problem - XI

function makeCounter() {
    let count = 0;
    return function () {
        count++;
        return count;
    };
}

const c1 = makeCounter();
const c2 = makeCounter();

console.log(c1(), c1(), c2());  // output> 1 2 1
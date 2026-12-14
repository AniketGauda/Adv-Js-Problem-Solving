// Problem - XIV

const fns = [];
for (let i = 0; i < 3; i++) {
    fns.push(() => i);
    i++;
}
console.log(fns.map(f => f()));   //Output> [1, 3]
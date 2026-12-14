// Problem - XVIII

const obj = {
    n: 1,
    regular() {
        return [0].map(function () { return this?.n; });
    },
    arrow() {
        return [0].map(() => this.n);
    },
};

console.log(obj.arrow());  // Output> [1]
console.log(obj.regular());  // Output> [undefined]
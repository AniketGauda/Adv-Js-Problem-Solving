/*
    Every call to the outer function creates a brand-new scope. 
    Two counters are fully independent
*/

function mkCounter() {
    let count = 0;
    return () => {
        count++;
        return count;
    }
}

let a = mkCounter();
let b = mkCounter();

console.log(a());   // 1
console.log(a());   // 2
console.log(b());   // 1
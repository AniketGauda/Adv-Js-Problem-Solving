// Problem - XV

/*
    Write a function once(fn) that returns a new function. 
    The first time the new function is called, it runs fn and returns its result. 
    Every later call does not run fn again and just returns that same first result.
*/

function once(fn) {
    let count = 0, firstResult;
    return function(...args) {
        if(count === 0) {
            count++;
            firstResult = fn(...args);
        }
        return firstResult;
    }
}

const init = once((a) => a * 9);
console.log(init(2));
console.log(init(10));
console.log(init(9))
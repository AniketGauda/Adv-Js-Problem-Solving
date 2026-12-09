/*
    Closure :- A function with it's lexical environment.

    A closure is a function that remembers the variables from the scope where it was created, 
    even after that scope has finished running.
*/

function counter() {
    let count = 0;
    return function() {
        count++;
        return count;
    }
}

const fun = counter();
console.log(fun());
console.log(fun());
console.log(fun());
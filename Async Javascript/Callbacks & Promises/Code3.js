// Promise

/*
    A promise is an object that stands for a value that isn't ready yet. 
    It's in exactly one of three states:

    - pending: not finished
    - fulfilled: finished with a value
    - rejected: failed with a reason

    It settles once. After that, its state and value never change.
*/

const p = new Promise((resolve, reject) => {
    // this function (the "executor") runs IMMEDIATELY and SYNCHRONOUSLY
    setTimeout(() => resolve("done"), 500);
});

p.then(value => console.log(value));   // "done", after 500 ms

/*
    Two facts that trip people up:

    - The executor runs synchronously, right at new Promise(...). Only the .then 
      callbacks are asynchronous.
    - .then callbacks are always run as microtasks, even if the promise is already resolved. 
      They never run synchronously
*/

Promise.resolve("x").then(v => console.log(v));
console.log("after");
// Output: after > x

/*
    .then returns a NEW promise

    This is the key to chaining. Whatever your callback does decides what the next promise becomes

            Your .then callback...	                     The returned promise...
            returns a plain value	                     fulfills with that value
            returns nothing	                             fulfills with undefined
            returns another promise	                     follows it (waits, then takes its result)
            throws an error	                             rejects with that error
*/

Promise.resolve(1)
  .then(n => n + 1)                     // 2
  .then(n => Promise.resolve(n * 10))   // waits, then 20
  .then(n => { console.log(n * 10); })  // Output> 200
  .then(n => console.log(n));           // Output> undefined (previous returned nothing)

/*
    That last line is the most common promise bug: forgetting to return inside a .then, 
    so the next step gets undefined.
*/

Promise.resolve(1)
  .then(a => a.b.c)          // throws a TypeError → the chain becomes rejected
  .then(() => console.log("skipped"))   // skipped while rejected
  .catch(err => {
    console.log("caught");
    return "recovered";     // returning a value = the chain is fulfilled again
  })
  .then(v => console.log(v))      // "recovered"
  .finally(() => console.log("cleanup"));   // runs either way, gets no arguments

/*
    - A rejection skips .thens until it meets a .catch.
     .catch(fn) is shorthand for .then(undefined, fn).
    - After a .catch that returns normally, the chain continues as fulfilled. 
        To keep it failing, re-throw.
    - .finally runs on success and failure, passes the original result or error through, 
      and its return value is ignored (unless it throws).
*/
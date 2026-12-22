/*
    Timers, network, and native calls (like your SQLite and bridge modules) are done outside 
    the call stack, by the host environment. When they finish, their callback is put into a queue.

    The Event Loop is a simple rule:
        When the call stack is empty, take the next waiting callback from a queue and run it.
*/

// Queues.

/*
        Queue	                     What goes in it     
    Microtask queue	    .then / .catch / .finally callbacks, code after an await, queueMicrotask
    Macrotask queue	        setTimeout, setInterval, UI events, I/O callbacks
*/

/*
    The order rule:

    Run the current synchronous code to the end.
    Run all microtasks, until that queue is completely empty (including any new ones they add).
    Take one macrotask and run it.
    Go back to step 2.
*/

// So microtasks always beat timers, even setTimeout(fn, 0):

console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));
console.log("4");

// Output: 1 -> 4 -> 3 -> 2
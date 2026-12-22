/*
    JavaScript runs one thing at a time. 
    There's a single call stack: when a function is called it's pushed on, 
    and when it returns it's popped off. Whatever is on top is the only code running.
*/

function a() { b(); }
function b() { console.log("hi"); }
// a();    // Output> hi
// stack: a → a,b → a,b,log → a,b → a → empty

/*
    Because there's only one stack, long synchronous work blocks everything:
*/

const start = Date.now();
setTimeout(() => console.log("timer", Date.now() - start), 100);
while (Date.now() - start < 5000) {}   // busy loop for 5 sec
// prints about "timer 5000", not 100
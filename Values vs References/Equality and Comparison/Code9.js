// Problem - XX

/*
    PART - I:   
        What are the four printed lines? Explain each in terms of references.
    
    PART - II:
        Write shallowEqual(x, y) that returns true when two plain objects have the same keys and 
        each value is equal by Object.is. This is the check React.memo does on props.
        Then say what shallowEqual({ id: 1 }, { id: 1 }) and 
        shallowEqual({ list: [1] }, { list: [1] }) return, 
        and why the second one is a problem for React.memo
*/

const a = { id: 1 };
const b = { id: 1 };
const list = [a];

// console.log(list.includes(a), list.includes(b));      // Output> true false
// console.log(list.indexOf({ id: 1 }));                 // Output> -1
// console.log(new Set([a, b, a]).size);                 // Output> 2

// const m = new Map([[a, "x"]]);
// console.log(m.get(a), m.get(b));                      // Output> x undefined

function shallowEqual(x, y) {
  const xKeys = Object.keys(x);
  if (xKeys.length !== Object.keys(y).length) return false;
  return xKeys.every(k => y.hasOwnProperty(k) && Object.is(x[k], y[k]));
}

console.log(shallowEqual({ id: 1 }, { id: 1 }))
console.log(shallowEqual({ list: [1] }, { list: [1] }))
console.log(shallowEqual({ a: 1 }, { a: 1, b: 2 }))
console.log(shallowEqual({ a: undefined }, { b: undefined }))

// Problem - V

function makeBox(initial) {
    let value = initial;
    return {
        get: () => value,
        set: (v) => { value = v; },
    };
}

const arr = [1, 2];
const box = makeBox(arr);

arr.push(3);
console.log(box.get());    // Output> [1, 2, 3]

const got = box.get();    
got.push(4);
console.log(arr);          // Output> [1, 2, 3, 4]

box.set([9]);
arr.push(5);
console.log(box.get(), arr);    // Output> [9] [1, 2, 3, 4, 5]
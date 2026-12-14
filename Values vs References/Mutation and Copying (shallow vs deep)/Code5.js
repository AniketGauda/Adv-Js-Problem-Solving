// Problem - VII

const nums = [3, 1, 2];

const s = nums.sort();
const r = [...nums].reverse();
const m = nums.map(n => n * 2);

console.log(nums, s === nums);    // Output>  [1, 2, 3] true
console.log(r);                   // Output>  [3, 2, 1]
console.log(m);                   // Output>  [2, 4, 6]
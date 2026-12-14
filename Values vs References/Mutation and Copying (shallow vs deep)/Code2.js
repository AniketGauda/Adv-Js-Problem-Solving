/*
                                    Which array methods mutate?
            Mutates the original	                        Returns a new array
         push, pop, shift, unshift	                            map, filter
         splice, sort, reverse, fill	                    slice, concat, spread
*/

let nums = [8,3,9,1,2,4,7,6,5];
let sorted = nums.sort();
console.log(nums === sorted);    // Output> true

// To sort without touching the original, copy first: [...nums].sort().
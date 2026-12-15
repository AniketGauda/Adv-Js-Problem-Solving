// === vs ==

/*
    === (strict): no type conversion. Different types are never equal. 
                  Primitives compare by value, objects by reference.
    == (loose): converts types first, using rules that are hard to remember.
*/

console.log("1" === 1)              // Output> false
console.log("1" == 1)               // Output> true
console.log(0 == "")                // Output> true
console.log(0 == "0")               // Output> true
console.log("" == "0")              // Output> false
console.log(null == undefined)      // Output> true
console.log(null == 0)              // Output> false 
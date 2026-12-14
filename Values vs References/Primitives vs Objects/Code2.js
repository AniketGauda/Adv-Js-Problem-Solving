// Strings are primitive, so they are immutable

let str = "Hello";
str[0] = "J"

console.log(str);   // Output> Hello

const temp = str.toUpperCase();
console.log(str, temp);     // Output> Hello, HELLO

// String Methods never change the original, They return a new value.
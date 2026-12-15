// Problem - XVIII

const qty = 0;
const note = "";

console.log(qty || 10);                                     // Output> 10
console.log(qty ?? 10);                                     // Output> 0
console.log(note || "N/A");                                 // Output> N/A
console.log(note ?? "N/A");                                 // Output> ""
console.log(Boolean([]), Boolean("0"), Boolean(NaN));       // Output> true true false
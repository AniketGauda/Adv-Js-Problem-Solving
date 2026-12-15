// Problem - XI

const state = { user: { name: "A", age: 20 }, items: [1, 2] };
const next = { ...state, user: { ...state.user, age: 21 } };

console.log(next === state);                 // Output> false
console.log(next.user === state.user);       // Output> false
console.log(next.items === state.items);     // Output> true
console.log(state.user.age);                 // Output> 20
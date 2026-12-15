// Problem - XII

const cart = [{ id: 1, qty: 1 }, { id: 2, qty: 1 }, { id: 3, qty: 1 }];
const next = cart.map(x => x.id === 2 ? { ...x, qty: 5 } : x);

console.log(next === cart);             // Output> false
console.log(next[0] === cart[0]);       // Output> true
console.log(next[1] === cart[1]);       // Output> false
console.log(cart[1].qty, next[1].qty);  // 1 5
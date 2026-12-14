// Problem - VIII

const orders = [{ id: 1, qty: 1 }, { id: 2, qty: 1 }];

const copy1 = [...orders];
const copy2 = orders.map(o => ({ ...o }));

copy1[0].qty = 10;
copy2[1].qty = 20;
copy1.push({ id: 3, qty: 1 });

console.log(orders);                        // Output> [{id: 1, qty: 10}, {id: 2, qty: 1}]
console.log(copy1.length, copy2.length);    // Output> 3 2
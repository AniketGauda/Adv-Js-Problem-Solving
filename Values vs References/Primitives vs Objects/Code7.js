// Problem - III

const row = { qty: 0 };
const rows1 = [row, row, row];
rows1[0].qty = 5;
console.log(rows1.map(r => r.qty));    // [5, 5, 5]

const rows2 = Array(3).fill({ qty: 0 });
rows2[1].qty = 7;
console.log(rows2.map(r => r.qty));    // [7, 7, 7]

const rows3 = Array.from({ length: 3 }, () => ({ qty: 0 }));
rows3[2].qty = 9;
console.log(rows3.map(r => r.qty));    // [0, 0, 9]
// Problem - IV

const proto = { v: 1 };
const o = Object.create(proto);

o.v = 2;
console.log(o.v);               // Output> 2

delete o.v;
console.log(o.v);               // Output> 1

proto.v = 10;
console.log(o.v);               // Output> 10

proto.extra = "new";
console.log(o.extra);           // Output> new
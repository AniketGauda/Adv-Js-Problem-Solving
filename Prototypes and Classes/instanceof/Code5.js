// Problem - XVIII

class Base { items = []; }
class A extends Base {}
class B extends Base {}

const a = new A();
const b = new B();
a.items.push(1);  
console.log(a.items, b.items, a.items === b.items);     // Output> [1] [] false

const mixin = { tags: [], hello() { return "hi"; } };
class C {}
Object.assign(C.prototype, mixin);

const c1 = new C();
const c2 = new C();
c1.tags.push("x");
console.log(c2.tags, c1.hello === c2.hello);            // Output> ['x'] true
// Problem - XIV

class A { constructor() { this.a = 1; } }
class B extends A { constructor() { this.b = 2; super(); } }
class C extends A { constructor() { super(); this.c = 3; } }

try { new B(); } catch (e) { console.log(e.name); }     // Output> ReferenceError
console.log(Object.keys(new C()));                      // Output> ['a', 'c']
try { A(); } catch (e) { console.log(e.name); }         // Output> TypeError
try { new Later(); } catch (e) { console.log(e.name); } // Output> ReferenceError
class Later {}
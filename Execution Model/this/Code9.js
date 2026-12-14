class Btn {
    label = "OK";
    a() { return this.label; }
    b = () => this.label;
}

const { a, b } = new Btn();

try { console.log(a()); } catch (e) { console.log(e.name); }  // Output> TypeError
console.log(b());  // Output> OK
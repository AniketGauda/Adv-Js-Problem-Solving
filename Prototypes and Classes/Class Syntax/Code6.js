// Problem - XII

class A {
    x = "A-field";
    constructor() {
        console.log("A ctor:", this.x, this.y);
    }
}

class B extends A {
    y = "B-field";
    constructor() {
        super();
        console.log("B ctor:", this.x, this.y);
    }
}

new B();    

// Output> 
    // A ctor: A-field undefined
    // B ctor: A-field B-field
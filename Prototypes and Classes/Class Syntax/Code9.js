// Problem - XV

class Base {
    name = "base";
    constructor() { this.init(); }
    init() { this.log = () => this.name; }
}

class Child extends Base {
    name = "child";
    init() { 
        super.init();
        this.tag = this.name; 
    }
}

const c = new Child();
console.log(c.tag, c.name, typeof c.log);       // Output> base child undefined
/*
    Part - I:
        What gets printed? Walk through the order of events during new Child(): 
        which init runs, what this.name is at that moment, and what happens to name afterwards.
    Part - II:
        This is a bug waiting to happen in real code. In one line, 
        what rule would you follow to avoid it?
*/
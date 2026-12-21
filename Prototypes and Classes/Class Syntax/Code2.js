// extends and super

class User{ 
    role = "guest";
    constructor(name) {
        this.name = name;
    }
    greet() {
        return `Hi ${this.name}`
    }
}

class Admin extends User {
    constructor(name, level) {
        super(name);
        this.level = level;
    }
    greet() {
        return `${super.greet()} (admin)`;
    }
}

/*
    - In a subclass constructor, you must call super(...) before touching this. 
      Otherwise: ReferenceError: Must call super constructor....
    - super.method() calls the parent's method with the current this.
*/

const admin = new Admin("Aniket", "Developer");

console.log(admin);
console.log(admin.__proto__ === Admin.prototype);
console.log(admin.__proto__.__proto__ === User.prototype);
console.log(admin.__proto__.__proto__.__proto__ === Object.prototype);
console.log(admin.__proto__.__proto__.__proto__.__proto__ == Object.prototype.__proto__);
/*
                prototype vs __proto__: the most confused pair in JS

                        They are two different things:

	                            What it is	                                       Lives on
    Func.prototype	    an ordinary object that will become                        functions
                            the prototype of instances	 
    the prototype link 
    (__proto__, Object.getPrototypeOf)	the hidden link used for lookups	       every object
*/

function User(name) {
    this.name = name;
}

User.prototype.greet = function() {
    return `Hi ${this.name}`
}

const newUser = new User("Aniket");

console.log(Object.getPrototypeOf(newUser) === User.prototype)      // Output> true
console.log(newUser.__proto__ == User.prototype)        // Output> true (Same link, Older Syntax)
console.log(User.prototype.constructor === User);       // Output> true

console.log("================================================================================");
/*
    Read it as: User.prototype is the object that new User() plugs in as each instance's link. 
    The function's prototype is not the function's own prototype. 
    (The function User itself has a link to Function.prototype, 
    which is why User.call and User.bind exist.)
*/

// Own data in the constructor, shared methods on the prototype

const u1 = new User("A");
const u2 = new User("B");

console.log(Object.hasOwn(u1, "name"));             // Output> true
console.log(Object.hasOwn(u1, "greet"));            // Output> false
console.log(u1.greet === u2.greet);                 // Output> true

// If you put a method inside the constructor, you get a new function for every instance:

function _User(name) {
    this.name = name;
    this.greet = () => `Hi ${this.name}`
}

const _newUser = new _User("Shefali");
console.log(Object.hasOwn(_newUser, "greet"));

const fun = _newUser.greet;
console.log(fun());
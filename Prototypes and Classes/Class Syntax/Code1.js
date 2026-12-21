// Class :- Under the hood, class is still a function plus a prototype object.

class User {
    role = "guest";                         // instance field: own property per instance
    constructor(name) { this.name = name; }
    greet() { return "hi " + this.name; }   // goes on User.prototype
}

console.log(typeof User);   // "function"
console.log(Object.getPrototypeOf(new User("A")) === User.prototype);   // true

/*
    - The constructor runs on new, with this as the new instance (same as before).
    - Methods written in the class body go on User.prototype, shared by all instances, 
      and they are not enumerable.
    - Fields (role = "guest") become own properties on each instance, created before 
      the constructor body runs. An arrow field (handlePress = () => {...}) is a per-instance 
      function with this locked to the instance, exactly the incArrow pattern from Q10. 
      That's why people write it in class components.
*/

/*
    What class adds over a plain constructor function
        - A class body is always strict mode.
        - Calling it without new throws a clear error (Class constructor User cannot be 
          invoked without 'new'), instead of silently running with a wrong this.
        - Class declarations are hoisted but sit in the TDZ, like let. 
          You can't use one before its line.
*/


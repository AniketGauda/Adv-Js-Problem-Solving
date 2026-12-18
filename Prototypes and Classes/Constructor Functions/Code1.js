function User(name) {
    this.name = name;
}

User.prototype.greet = function() {
    return `Hi ${this.name}`
}

const newUser = new User("Aniket");
console.log(newUser.greet());

/*
    What new does

    new User("A") runs four steps:

    Creates a fresh empty object.
    Links that object's prototype to User.prototype.
    Calls User with this set to that new object (so this.name = name becomes an own property).
    Returns the object, unless User itself returns a different object, 
    in which case that one wins. (Returning a primitive is ignored.)
*/
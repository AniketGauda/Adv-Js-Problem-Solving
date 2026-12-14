// Rule 2
// Explicit binding: call, apply, bind let you choose this yourself.

function show() {
    console.log(this.username)
}

const person = {
    username : "A_WORRIED_DEVELOPER",
    age: 26,
    location: {
        city: 'Banglore',
        pin: 497451
    }
}

show.call(person);
show.apply(person);
const bound = show.bind(person);
bound();
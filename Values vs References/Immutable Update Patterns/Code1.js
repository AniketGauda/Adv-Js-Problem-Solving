/*
    + Since copying is how you get independence, the standard way to "change" data 
      without mutating is: build a new object that is the old one plus your change, 
      and leave the original alone.
    
    + Why bother? React decides whether to re-render by checking if the reference changed 
      (Object.is(old, new)). If you mutate and set the same reference, React sees "nothing changed"
      and may skip the update. A new reference is the signal that something changed. 
      It also avoids the shared-reference bugs you've been tracing all topic.
*/

const user = {name: "A", age: 20, location: {city: 'Bengaluru'}}
// so lets say u wanna change age so no need to make a copy & change.
const newUser = {
    ...user,
    location: {
        ...user.location,
        city: 'Chennai'
    }
}

newUser.age = 24;
console.log(user.location.city, newUser.location.city);    // Output> Bengaluru Chennai

// Order Matters otherwise city will be over-written
/*
    You only rebuild the path to what changed. Everything else is shared, and that's fine 
    because nobody mutates it. (This idea is called structural sharing.) 
    It's also why it's cheaper than a deep copy.
*/
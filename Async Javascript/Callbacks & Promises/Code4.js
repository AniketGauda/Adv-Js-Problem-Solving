// An Unhandled Rejection

/*
    A rejected promise with no .catch anywhere in its chain is an unhandled rejection. 
    In React Native you'll see a warning or redbox. Always end a chain with a .catch, 
    or handle it where you await
*/

// Turning callback API into a promise.

function loadUserP(id) {
    return new Promise((resolve, reject) => {
        loadUser(id, (err, user) => err ? reject(err) : resolve(user));
    });
}

// Nesting vs Chaining

// Nested: the pyramid again, just with promises
getUser(1).then(user => {
  getOrders(user.id).then(orders => { /* ... */ });
});

// Chained: flat, one error path
getUser(1)
  .then(user => getOrders(user.id))   // return the promise so the chain waits for it
  .then(orders => { /* ... */ })
  .catch(handle);
// Problem - X

function loadUser(id, done) {
    setTimeout(() => {
        if (id > 0) done(null, { id });
        else done(new Error("bad id"));
    }, 10);
}

function promisify(fn) {
    return function (...args) {
        return new Promise((resolve, reject) => {
            fn(...args, (err, value) => err ? reject(err) : resolve(value));
        });
    };
}

/*
    Write promisify(fn): it takes an error-first callback function like loadUser and returns a 
    version that returns a promise instead of taking a callback. It must work with any number of 
    arguments before the callback, and pass these checks
*/

const loadUserP = promisify(loadUser);

loadUserP(1).then(u => console.log(u.id));            // 1
loadUserP(-1).catch(e => console.log(e.message));     // "bad id"
// A callback is a function you hand to something else to be called later.

function loadUser(id, done) {
    setTimeout(() => done(null, { id, name: "A" }), 100);   // pretend: network call
}

loadUser(1, (err, user) => {
    if (err) return console.log("failed", err);
    console.log(user.name);
});     // Output> A

// The convention here (err first, result second) is called error-first
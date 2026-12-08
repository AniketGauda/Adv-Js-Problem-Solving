/*
    The scope chain. When JS looks up a variable, it checks the current scope, 
    then the one outside it, then further out, up to global. 
    Inner scopes can see outer ones, never the other way round.
*/

const x = "outer";

function a() {
    function b() {
        console.log(x);    // outer
    }
    b();
}

a();
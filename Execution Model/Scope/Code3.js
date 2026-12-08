/*
    Shadowing: An inner variable with the same name hides the outer one inside that scope.
    The outer one is untouched.
*/

let status = "pending";

function check() {
    let status = "done";
    console.log('Status Inside:: ', status);    // done
}

check();
console.log('Status Outside:: ', status);    // pending
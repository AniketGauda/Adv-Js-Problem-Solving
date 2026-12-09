// Problem - VIII

var x = 1;

function show() {
    console.log(x);    // undefined
    var x = 2;
    console.log(x);    // 2
}

show();
console.log(x);    // 1
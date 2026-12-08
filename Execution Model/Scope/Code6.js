// Problem - II

function test() {
    if (true) {
        var x = 10;
        let y = 20;
    }
    console.log(x);   // output> 10
    console.log(y);   // Reference Error: y is not defined.
}

test();
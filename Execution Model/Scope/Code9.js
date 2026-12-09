// Problem - V

var fns = [];

for (var i = 0; i < 3; i++) {
    let j = i;
    fns.push(() => console.log(i, j));
}

// fns.forEach(fn => fn());
fns.forEach(fn => fn());

// Output>
    /*
        3, 0
        3, 1
        3, 2
    */
// var: hoisted as undefined

console.log(a);   // undefined
var a = 10;
console.log(a);   // 10

/*
    JS Treats is roughly like
        var a;
        console.log(a);
        a = 10;
        console.log(a);

    Only the declaration is hoisted, never the assignment!
*/


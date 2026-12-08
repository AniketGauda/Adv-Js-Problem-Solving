// Problem - I

let a = 1;
{
    let a = 2;
    console.log(a);  // output: 2 (Overshadowing happened for inner block)
}

console.log(a);  // output: 1
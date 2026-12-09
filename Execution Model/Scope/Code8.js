// Problem - IV

let total = 0;

function add() {
    total = total + 5;
    let result = total;
    {
        let total = 100;
        result = result + total;
    }
    console.log(total, result);    // 5  105
}

add();      
console.log(total);  // output> 5
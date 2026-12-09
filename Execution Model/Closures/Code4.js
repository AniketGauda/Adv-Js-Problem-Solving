/*
    The variable is private. Nothing outside can touch count directly. 
    Only the returned function can. This is how JS creates private state without classes.
*/

function createWallet(start) {
    let balance = start;
    return {
        deposit: (n) => {
            balance += n;
            return balance;
        },
        get: () => {
            return balance;
        }
    }
}

const myWallet = createWallet(2000);
myWallet.deposit(1500);
console.log(myWallet.get())
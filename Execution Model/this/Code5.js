// Arrow Function are the exceptions
/*
    Arrow functions have no this of their own. They use the this of the scope 
    where they were written (lexical, like any other variable). call/bind can't change it.
*/

let user = {
    username: "Aniket Gauda",
    greet: () => {
        console.log(this.username);
    }
}

user.greet();  // Output> undefined

const timer = {
    username: "Chitrangada Singh",
    start() {
        setTimeout(() => console.log(this.username), 0)
    }
}
timer.start();
/*
    The arrow sits inside start, so it borrows start's this, which is timer. 
    A normal function () {} there would have lost it.
*/
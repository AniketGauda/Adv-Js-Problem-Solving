// Rule 3
/* 
    Implicit Binding: when you call obj.method(), 
    this is whatever is left of the dot at call time
*/   

const user = {
    username : "All__Small",
    greet: () => {
        console.log(this.username);
    }
}

user.greet();
/* 
    Scope: Where can a variable be seen.
    Js uses Lexical Scope, which means that the scope of a variable is determined by 
    Where it is present rather than where it is called. 
*/

const app = "S-NOC"

function sync() {
    let count = 19;
    if(count > 10) {
        let message = "Big"
    }
    console.log('Message:: ', message);    // ReferenceError: message is not defined
}

sync();
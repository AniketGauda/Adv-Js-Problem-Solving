// var vs let vs const 

/*
            Scope	        Redeclare?	        Reassign?
    var	   function	            yes	              yes
    let	    block	            no	              yes
    const	block	            no	              no
*/

/*
    var ignores blocks, it only respect functional boundries.
*/

if(true) {
    var first_name = "Aniket";
    var last_name = "Gauda";
}

console.log(`My Full Name is: ${first_name} ${last_name}`);    // Aniket Gauda

/*
    const does not mean the value is frozen. It only means the variable can't be pointed 
    at something else. The object it points to can still change.
*/

const form = {
    name: 'Laurence',
    age: 32,
    location: {
        city: 'Vadodara',
        place: 'Central-Jail',
        state: 'Gujrat'
    }
}

form.age = 37;      // Allowed: The Object Mutated
console.log(form);
// form = {};          // TypeError: Assignment to contant variable

// The classic Loop Problem to distinguish b/w let & var

for(let i = 0; i < 3; i++) {
    setTimeout(() => {
        console.log(i + 1)
    }, i * 1000);
}
// Output: 1 > 2 > 3

for(var j = 0; j < 3; j++) {
    setTimeout(() => {  
        console.log(j + 1);
    }, j * 1000)
}
// Output: 4 > 4 > 4
// Reading goes up the chain, writing doesn't

const base = { count: 1 };
const child = Object.create(base);

child.count = 5;           // creates an OWN property on child
console.log(child.count);  // 5
console.log(base.count);   // 1, untouched

/*
    Writing child.count doesn't change the prototype's value. 
    It creates a new own property on child that shadows the inherited one. 
    It's shadowing again, this time for properties.
*/

/*
    There's one big exception that comes straight from Topic 2: if the property holds an object, 
    then mutating it (rather than reassigning) goes through the shared reference:
*/

const proto = { tags: [] };
const o1 = Object.create(proto);
const o2 = Object.create(proto);

o1.tags.push("x");         
console.log(o2.tags);       // Output> ["x"]
console.log(proto.tags);    // Output> ["x"]
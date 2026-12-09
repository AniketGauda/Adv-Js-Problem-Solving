// Problem - III

const user = { name: "Aniket" };
user.name = "Rahul";
console.log(user.name);     // Output> Rahul

const ids = [1, 2];
ids.push(3);
console.log(ids);    // Output> [1, 2, 3]

ids = [4, 5];       // TypeError: Assignment to const variable
console.log(ids);
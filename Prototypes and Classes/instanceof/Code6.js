// Problem - XIX

class ApiError extends Error {
    constructor(message, status) {
        super(message);
        this.status = status;
    }
}

const e = new ApiError("boom", 404);

console.log(e instanceof ApiError, e instanceof Error, e.name, e.message, e.status);
// Output> true true Error boom 404
console.log(String(e));         // Output> Error: boom
console.log(Object.keys(e));    // Output> ['status']
console.log(Object.hasOwn(e, "name"), Object.hasOwn(e, "message"));     // Output> false true
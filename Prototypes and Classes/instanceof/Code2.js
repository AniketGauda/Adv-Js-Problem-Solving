// Composition over inheritence

/*
    Inheritance models "is-a" (a Dog is an Animal). 
    Composition models "has-a" or "can-do": build behaviour by combining 
    small pieces instead of stacking classes.
*/

class Admin extends User { /* ... */ }

// Composition: an admin HAS a user and HAS permissions
const makeAdmin = (user, permissions) => ({
    user,
    permissions,
    canEdit: () => permissions.includes("edit"),
});


/*
    When inheritance is still fine
        Shallow hierarchies (one level) with a real "is-a" relationship, 
        and extending built-ins for a specific purpose, like a custom error type:
*/

class ApiError extends Error {
    constructor(message, status) {
        super(message);
        this.name = "ApiError";
        this.status = status;
    }
}
// Problem - XIV

const state = {
    user: { profile: { name: "A", city: "Pune" }, age: 20 },
    items: [1, 2],
};
/*
    PART - I:
        Write setCity(s, city) that returns a new state with user.profile.city changed, 
        without touching s. Don't use structuredClone or JSON tricks.

    PART - II:
        For const next = setCity(state, "Delhi"), say which of these four are true 
        and which are false, and why:
*/

function setCity(s, city) {
    return {
        ...s,
        user: {
            ...s.user,
            profile: {
                ...s.user.profile,
                city: city
            }
        }
    }
}

const next = setCity(state, "Delhi");

console.log(next === state);                                // Output> false
console.log(next.user === state.user);                      // Output> false
console.log(next.user.profile === state.user.profile)       // Output> false
console.log(next.items === state.items)                     // Output> true
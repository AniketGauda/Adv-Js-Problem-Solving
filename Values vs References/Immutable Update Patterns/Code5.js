// Problem - XIII

const state = { list: [{ id: 1, done: false }, { id: 2, done: false }] };

function toggleBad(s, id) {
    const copy = { 
        ...s, 
        list: s.list.map(i => i.id === id ? { ...i, done: true } : i)
    };
    // copy.list.find(i => i.id === id).done = true;
    return copy;
}

const next = toggleBad(state, 1);
console.log(next === state, next.list === state.list, state.list[0].done);
// Output> false true true
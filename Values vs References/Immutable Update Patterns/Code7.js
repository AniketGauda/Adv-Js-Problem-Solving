// Problem - XV

const state = {
    orders: [
        { 
            id: 1, 
            lines: [{ id: "a", qty: 1 }, { id: "b", qty: 1 }] 
        },
        { 
            id: 2, 
            lines: [{ id: "c", qty: 1 }] 
        },
    ]
};

/*
    PART - I:
        Write updateQty(s, orderId, lineId, qty) that returns a new state with that line's qty 
        changed, without touching s. Use map and spread only.

    PART - II:
        For const next = updateQty(state, 1, "a", 5), say whether each of these is true or false, 
        and why:
*/

function updateQty(s, orderId, lineId, qty) {
    return {
        ...s,
        orders: s.orders.map(order => order.id === orderId ? {
            ...order,
            lines: order.lines.map(line => line.id === lineId ? {
                ...line,
                qty: qty
            } : line)
        } : order)
    }
}

const next = updateQty(state, 1, "a", 5);

console.log(next.orders[1] === state.orders[1])                         // Output> true
console.log(next.orders[0] === state.orders[0])                         // Output> false
console.log(next.orders[0].lines[0] === state.orders[0].lines[0])       // Output> false
console.log(next.orders[0].lines[1] === state.orders[0].lines[1])       // Output> true
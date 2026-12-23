// Callback has 2 problems.

/*
    1) Nesting. Steps that depend on each other pile up into the "pyramid of doom".
*/

getUser(1, (e1, user) => {
    getOrders(user.id, (e2, orders) => {
        getItems(orders[0].id, (e3, items) => {
            // ... three levels deep, with three separate error checks
        });
    });
});

/*
    2) You hand control to someone else's code. A callback might be called twice, 
       never, or too early, and you can't enforce it.
*/
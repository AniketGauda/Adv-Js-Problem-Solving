/*
    A closure holds the variable, not a copy of its value. If the variable changes, 
    the function sees the new value:
*/

let msg = "hello";
const show = () => console.log(msg);
msg = 'Hi';
show();
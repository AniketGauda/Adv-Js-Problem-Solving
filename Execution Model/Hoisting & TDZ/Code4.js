function load() {
    console.log(status);  // undefined
    if (false) {
        var status = "ok";  // never runs, but the declaration is still hoisted!
    }
}
load();
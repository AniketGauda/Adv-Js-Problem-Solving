// Getters, Setters & Private Fields.

class Box{
    #secret = 42;       // private: only code inside the class can touch it
    get boxValue() {
        return this.#secret;
    }
    set boxValue(val) {
        this.#secret = val;
    }
}
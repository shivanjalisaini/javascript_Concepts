//this keyword in JavaScript refers to the current object that is executing the code. It allows you to access properties and methods of the object from within its own context. The value of this can change depending on how a function is called, making it a powerful tool for working with objects and their behavior.

// Example of this in an object method
let person = {  
    name: "Alice",
    greet: function() {
        console.log(`Hello, my name is ${this.name}.`);
    }
};
person.greet(); // Output: Hello, my name is Alice.

// Example of this in a constructor function
function Person(name) {
    this.name = name;
    this.greet = function() {
        console.log(`Hello, my name is ${this.name}.`);
    }
}
let person1 = new Person("Bob");
person1.greet(); // Output: Hello, my name is Bob.
// Example of this in an event handler
document.getElementById("btn").addEventListener("click", function() {
    console.log(`Button clicked by ${this.id}.`);
});
// Output: Button clicked by btn (when the button is clicked)
// Example of this in a regular function
function showThis() {
    console.log(this);
}showThis(); // Output: Window object (in a browser environment)

// Example of this in an arrow function
let obj = {
    name: "Charlie",
    regularFunction: function() {   
        console.log(this.name); // Output: Charlie
    },
    arrowFunction: () => {
        console.log(this.name); // Output: undefined (arrow functions do not have their own this)
    }
};
obj.regularFunction();
obj.arrowFunction();

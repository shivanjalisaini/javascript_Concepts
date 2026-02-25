//callback is a function that is passed as an argument to another function and is executed after some operation has been completed.

//Example of a callback function
function greet(name) {
    console.log("Hello " + name);
}
function processUserInput(callback) {
    var name = "Alice";
    callback(name);
}
processUserInput(greet); // Output: Hello Alice

//Example of a callback function with setTimeout
function delayedGreeting(name) {
    console.log("Hello " + name);
}
setTimeout(() => delayedGreeting("Bob"), 2000); // Output: Hello Bob (after 2 seconds)

//Example of a callback function with an event listener
document.getElementById("btn").addEventListener("click", () => {
    console.log("Button was clicked!");
}); // Output: Button was clicked! (when the button is clicked)





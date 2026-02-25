//execution context and call stack
//Execution context is the environment in which JavaScript code is executed. It consists of the variable environment, the scope chain, and the this keyword. The call stack is a data structure that keeps track of the execution contexts in a program. When a function is called, a new execution context is created and pushed onto the call stack. When the function finishes executing, its execution context is popped off the stack.
// Example of execution context and call stack
function firstFunction() {
    console.log("Inside first function");
    secondFunction();
}
function secondFunction() {
    console.log("Inside second function");
    thirdFunction();
}
function thirdFunction() {
    console.log("Inside third function");
}
firstFunction();
// Output:
// Inside first function
// Inside second function
// Inside third function


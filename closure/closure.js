//closure is a function along with its lexical scope bundled together.
//  It allows inner functions to access variables from an outer function even after the outer function has finished executing.
// example of closure
function outerFunction(outerVariable) { 
    return function innerFunction(innerVariable) {
        console.log("Outer Variable: " + outerVariable); 
        console.log("Inner Variable: " + innerVariable);
    }
}

const newFunction = outerFunction("I am from the outer function");
newFunction("I am from the inner function");
// closure with private variables
function counter() {
    let count = 0; // private variable
    return function() {
        count++; // inner function has access to the private variable
        console.log(count);
    }
}

const increment = counter();
increment(); // Output: 1
increment(); // Output: 2
increment(); // Output: 3















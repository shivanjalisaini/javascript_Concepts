// arrow functions
// arrow functions are a more concise syntax for writing function expressions. They are anonymous and change the way 'this' binds in functions.
// syntax
// const functionName = (parameters) => {
//     // function body
// }
// example of arrow function    
const add = (a, b) => {
    return a + b;
}
console.log(add(2, 3)); // Output: 5

// arrow function with implicit return
const multiply = (a, b) => a * b;
console.log(multiply(4, 5)); // Output: 20

// arrow function with one parameter (parentheses can be omitted)
const square = x => x * x;
console.log(square(6)); // Output: 36


// arrow function with no parameters
const greet = () => "Hello, World!";
console.log(greet()); // Output: Hello, World!


// arrow function with multiple parameters
const max = (a, b) => (a > b) ? a : b;
console.log(max(10, 20)); // Output: 20


// arrow function with rest parameters
const sum = (...numbers) => numbers.reduce((total, num) => total + num, 0);
console.log(sum(1, 2, 3)); // Output: 6
console.log(sum(4, 5, 6, 7)); // Output: 22       




















































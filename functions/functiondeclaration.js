//function declaration
function add(a, b) {
    return a + b;
}
console.log(add(2, 3)); // Output: 5

//function declaration with default parameters
function greet(name = "Guest") {
    return `Hello, ${name}!`;
}
console.log(greet()); // Output: Hello, Guest!
console.log(greet("Alice")); // Output: Hello, Alice!
//function declaration with rest parameters
function sum(...numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}
console.log(sum(1, 2, 3)); // Output: 6
console.log(sum(4, 5, 6, 7)); // Output: 22
//function declaration with return statement
function multiply(a, b) {
    return a * b;
}
console.log(multiply(4, 5)); // Output: 20



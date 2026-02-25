//basic of defauly parameters
function greet(name = "Guest") {
    return `Hello, ${name}!`;
}
console.log(greet()); // Output: Hello, Guest!
console.log(greet("Alice")); // Output: Hello, Alice!

//function with multiple default parameters
function createUser(name = "Anonymous", age = 18) {
    return { name, age };
}
console.log(createUser()); // Output: { name: 'Anonymous', age: 18 }
console.log(createUser("Bob", 25)); // Output: { name: 'Bob', age: 25 }

//function with default parameters and rest parameters
function sum(a = 0, b = 0, ...numbers) {
    return a + b + numbers.reduce((total, num) => total + num, 0);
}
console.log(sum()); // Output: 0
console.log(sum(1, 2)); // Output: 3
console.log(sum(1, 2, 3, 4)); // Output: 10 








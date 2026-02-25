//restoperator

//rest operator is used to collect the remaining elements into an array. It is denoted by three dots (...).
//Example of rest operator with function parameters
function sum(...numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}
console.log(sum(1, 2, 3)); // Output: 6
console.log(sum(4, 5, 6, 7)); // Output: 22
//Example of rest operator with array destructuring

let [first, second, ...rest] = [1, 2, 3, 4, 5];
console.log(first);
console.log(second);
console.log(rest);
//Output: 1
//Output: 2
//Output: [3, 4, 5]
//Example of rest operator with object destructuring
let { a, b, ...restObj } = { a: 1, b: 2, c: 3, d: 4 };
console.log(a);
console.log(b);
console.log(restObj);
//Output: 1
//Output: 2
//Output: { c: 3, d: 4 }
//Example of rest operator with function parameters and default parameters
function createUser(name = "Anonymous", age = 18, ...hobbies) {
    return { name, age, hobbies };
}
console.log(createUser("Alice", 30, "Reading", "Traveling"));
//Output: { name: 'Alice', age: 30, hobbies: [ 'Reading', 'Traveling' ] }       
console.log(createUser());
//Output: { name: 'Anonymous', age: 18, hobbies: [] }


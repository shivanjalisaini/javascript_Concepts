//templateliteral
let name = "John";
let age = 30;
let message = `My name is ${name} and I am ${age} years old.`;
console.log(message); // Output: My name is John and I am 30 years old.
//multiline string using template literals
let multilineMessage = `This is a
multiline string using template literals.`;
console.log(multilineMessage);
// Output:  
// This is a
// multiline string using template literals.
//expression in template literals
let a = 5;
let b = 10;
let sumMessage = `The sum of ${a} and ${b} is ${a + b}.`;
console.log(sumMessage); // Output: The sum of 5 and 10 is 15.
//nested template literals
let nestedMessage = `The result of ${a} + ${b} is ${`${a + b}`}.`;
console.log(nestedMessage); // Output: The result of 5 + 10 is 15.
//tagged template literals
function tag(strings, ...values) {
    console.log(strings); // Output: ["Hello, ", "! You are ", " years old."]   
    console.log(values); // Output: ["John", 30]
    return "Tagged template literal example.";
}
let taggedMessage = tag`Hello, ${name}! You are ${age} years old.`;
console.log(taggedMessage); // Output: Tagged template literal example.




//modules in javascript

//ES6 Modules
//importing and exporting modules

//exporting a module
export const name = "John Doe";
export const age = 30;
export function greet() {
    console.log(`Hello, my name is ${name} and I am ${age} years old.`);
}
//importing a module
import { name, age, greet } from './module.js';
console.log(name); // Output: John Doe
console.log(age); // Output: 30
greet(); // Output: Hello, my name is John Doe and I am 30 years old.
/*
Output:
John Doe
30
Hello, my name is John Doe and I am 30 years old.
Explanation:
1. We define a module that exports a constant `name`, a constant `age`, and a function `greet`.
2. The `greet` function uses the exported `name` and `age` constants to log a greeting message.
3. We then import the `name`, `age`, and `greet` from the module.
4. We log the imported `name` and `age` to the console, and call the `greet` function, which outputs the greeting message.
5. This demonstrates how to use ES6 modules to organize and reuse code in JavaScript.
*/
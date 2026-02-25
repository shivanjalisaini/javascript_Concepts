//characteristices of const variables
// 1. const variables cannot be reassigned after they are declared.
// 2. const variables must be initialized at the time of declaration.
// 3. const variables have block scope, meaning they are only accessible within the block they are defined in.
// 4. const variables cannot be redeclared within the same scope.
// 5. const variables can hold objects and arrays, but the contents of those objects and arrays can be modified.
//example of const
function example() {
    const x = 10;
    console.log(x); // Output: 10
    // x = 20; // TypeError: Assignment to constant variable.
}       
example();
//example of redeclaration and updating
const y = 5;
console.log(y); // Output: 5

// const y = 10; // SyntaxError: Identifier 'y' has already been declared
// y = 15; // TypeError: Assignment to constant variable.
//example of const with objects and arrays
const obj = { name: "Alice", age: 30 };
console.log(obj); // Output: { name: "Alice", age: 30 }
obj.name = "Bob"; // Modifying the contents of the object
console.log(obj); // Output: { name: "Bob", age: 30 }
const arr = [1, 2, 3];
console.log(arr); // Output: [1, 2, 3]
arr.push(4); // Modifying the contents of the array
console.log(arr); // Output: [1, 2, 3, 4]
                                


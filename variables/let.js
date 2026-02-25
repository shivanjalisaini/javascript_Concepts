//characteristics of let
//1. block scope
//2. cannot be redeclared
//3. can be updated but not re-declared
//4. hoisted but not initialized
//example of let
function example() {
    console.log(x);// ReferenceError: Cannot access 'x' before initialization
    let x = 10;
    console.log(x); // Output: 10
}       

example();
//example of redeclaration and updating
let y = 5;
console.log(y); // Output: 5    

//let y = 10; // SyntaxError: Identifier 'y' has already been declared
y = 15; // Updating
console.log(y); // Output: 15






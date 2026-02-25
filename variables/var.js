//charcteristices of var
//1. var is function scoped
//2. var can be redeclared and updated
//3. var is hoisted to the top of its scope and initialized with undefined
//4. var can be declared without initialization

//example of var            
function example() {
    console.log(x); // Output: undefined (due to hoisting)
    var x = 10;
    console.log(x); // Output: 10
}   

example();

//example of redeclaration and updating
var y = 5;
console.log(y); // Output: 5           



var y = 10; // Redeclaration
console.log(y); // Output: 10                           
y = 15; // Updating
console.log(y); // Output: 15



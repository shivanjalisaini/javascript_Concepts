//basic of hoisting 
console.log(x); // Output: undefined
var x = 5;
console.log(x); // Output: 5    

//hoisting with function declaration
greet(); // Output: Hello, World!
function greet() {
    console.log("Hello, World!");
}
//hoisting with function expression
try {    greetExpression(); // Throws an error: greetExpression is not a function
} catch (error) {    console.error(error);
}                               
var greetExpression = function() {  
    console.log("Hello, World!");
};
greetExpression(); // Output: Hello, World!     

//hoisting with let and const
try {    console.log(y); // Throws an error: Cannot access 'y' before initialization
} catch (error) {    console.error(error);
}   

let y = 10;
console.log(y); // Output: 10       

try {    console.log(z); // Throws an error: Cannot access 'z' before initialization
} catch (error) {    console.error(error);
}           
const z = 20;
console.log(z); // Output: 20

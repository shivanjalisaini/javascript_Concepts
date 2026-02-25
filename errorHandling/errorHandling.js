//errorHandling

// try catch block
try {
  // code that may throw an error
    let result = someFunction(); // This function is not defined, so it will throw an error
    console.log(result);
} catch (error) {
  // code to handle the error
    console.error("An error occurred:", error.message);
}
// Example of throwing an error
function divide(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }
    return a / b;
}
try {    let result = divide(10, 0); // This will throw an error
    console.log(result);
} catch (error) {    console.error("Error:", error.message);
}





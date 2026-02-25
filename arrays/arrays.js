//javascript code to demonstrate working of arrays

//creating an array
let fruits = ["apple", "banana", "cherry"];
console.log(fruits); // Output: ["apple", "banana", "cherry"]
//accessing array elements
console.log(fruits[0]); // Output: "apple"
console.log(fruits[1]); // Output: "banana"
console.log(fruits[2]); // Output: "cherry"
//modifying array elements
fruits[1] = "blueberry";    
console.log(fruits); // Output: ["apple", "blueberry", "cherry"]
//array length
console.log(fruits.length); // Output: 3
//adding elements to an array
fruits.push("date");
console.log(fruits); // Output: ["apple", "blueberry", "cherry", "date"]    
//removing the last element from an array
fruits.pop();
console.log(fruits);
// Output: ["apple", "blueberry", "cherry"]
//iterating over an array
fruits.forEach(fruit => console.log(fruit));
// Output:
// apple
// blueberry
// cherry
//array methods
//map method
let upperFruits = fruits.map(fruit => fruit.toUpperCase());
console.log(upperFruits); // Output: ["APPLE", "BLUEBERRY", "CHERRY"]
//filter method
let longFruits = fruits.filter(fruit => fruit.length > 5);
console.log(longFruits); // Output: ["blueberry", "cherry"]
//reduce method
let totalLength = fruits.reduce((total, fruit) => total + fruit.length, 0);
console.log(totalLength); // Output: 19
















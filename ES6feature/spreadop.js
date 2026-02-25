//spreadoperator
//used to expand an iterable into individual elements
//Example of spread operator with arrays
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let combined = [...arr1, ...arr2];
console.log(combined); // Output: [1, 2, 3, 4, 5, 6]
//Example of spread operator with objects
let obj1 = { a: 1, b: 2 };
let obj2 = { c: 3, d: 4 };
let merged = { ...obj1, ...obj2 };
console.log(merged); // Output: { a: 1, b: 2, c: 3, d: 4 }
//Example of spread operator with function arguments
function sum(x, y, z) { 
    return x + y + z;
}   
let numbers = [1, 2, 3];
console.log(sum(...numbers)); // Output: 6
//Example of spread operator with strings
let str = "Hello";
let chars = [...str];
console.log(chars); // Output: ['H', 'e', 'l', 'l', 'o']
//Example of spread operator with sets
let set1 = new Set([1, 2, 3]);
let set2 = new Set([4, 5, 6]);
let combinedSet = new Set([...set1, ...set2]);
console.log(combinedSet); // Output: Set { 1, 2, 3, 4, 5, 6 }
//Example of spread operator with maps
let map1 = new Map([['a', 1], ['b', 2]]);
let map2 = new Map([['c', 3], ['d', 4]]);
let combinedMap = new Map([...map1, ...map2]);
console.log(combinedMap); // Output: Map { 'a' => 1, 'b' => 2, 'c' => 3, 'd' => 4 } 






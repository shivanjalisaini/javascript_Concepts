// basic of reference data types in JavaScript

//object
let person = {
    name: "John Doe",   
    age: 30,
    isStudent: true
};
console.log(person); // Output: { name: 'John Doe', age: 30, isStudent: true }              
//array
let numbers = [1, 2, 3, 4, 5];
console.log(numbers);
// Output: [ 1, 2, 3, 4, 5 ]
//function
function greet(name) {
    return `Hello, ${name}!`;
}
console.log(greet("Alice")); // Output: Hello, Alice!
//date
let currentDate = new Date();
console.log(currentDate); // Output: current date and time
//regex
let pattern = /hello/i;
console.log(pattern); // Output: /hello/i
//map
let map = new Map();
map.set("key1", "value1");
map.set("key2", "value2");
console.log(map);

// Output: Map(2) { 'key1' => 'value1', 'key2' => 'value2' }
//set
let set = new Set();
set.add(1);
set.add(2);
set.add(3);
console.log(set); // Output: Set(3) { 1, 2, 3 }
//weakmap
let weakMap = new WeakMap();
let obj1 = {};
weakMap.set(obj1, "value1");
console.log(weakMap.get(obj1)); // Output: value1
//weakset
let weakSet = new WeakSet();
let obj2 = {};
weakSet.add(obj2);
console.log(weakSet.has(obj2)); // Output: true



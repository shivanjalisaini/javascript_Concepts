//destructuring
//array destructuring
let a, b, c;
[a, b, c] = [1, 2, 3];
console.log(a); // Output: 1
console.log(b); // Output: 2
console.log(c); // Output: 3    
//object destructuring
let person = { name: "Alice", age: 30, city: "New York" };
let { name, age, city } = person;
console.log(name); // Output: "Alice"
console.log(age); // Output: 30
console.log(city); // Output: "New York"
//nested destructuring
let nestedArray = [1, [2, 3], 4];
let [x, [y, z], w] = nestedArray;
console.log(x);
console.log(y);
console.log(z);
console.log(w); // Output: 1, 2, 3, 4
//destructuring with default values
let [p = 10, q = 20] = [5];
console.log(p); // Output: 5
console.log(q); // Output: 20       
let { name: firstName = "Unknown", age: userAge = 0 } = { name: "Bob" };
console.log(firstName); // Output: "Bob"
console.log(userAge); // Output: 0



// javascript objects
// creating an object
let person = {
    name: "John",   
    age: 30,
    greet: function() {
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    }
};
// accessing object properties
console.log(person.name); // Output: "John"
console.log(person.age); // Output: 30      
// calling object method
person.greet(); // Output: Hello, my name is John and I am 30 years old.
// modifying object properties
person.age = 31;
console.log(person.age); // Output: 31
// adding new properties to an object
person.city = "New York";
console.log(person.city); // Output: "New York"
// deleting properties from an object
delete person.city;
console.log(person.city); // Output: undefined
// iterating over object properties
for (let key in person) {   
    if (person.hasOwnProperty(key)) {
        console.log(`${key}: ${person[key]}`);
    }   
}
// Output:
// name: John
// age: 31
// greet: function() { ... }
// object methods
// Object.keys() method
let keys = Object.keys(person);
console.log(keys); // Output: ["name", "age", "greet"]
// Object.values() method
let values = Object.values(person);
console.log(values);
// Output: ["John", 31, function() { ... }]
// Object.entries() method
let entries = Object.entries(person);
console.log(entries);
// Output: [["name", "John"], ["age", 31], ["greet", function() { ... }]]
// Object.assign() method
let newPerson = Object.assign({}, person);
console.log(newPerson);
// Output: { name: "John", age: 31, greet: function() { ... } }
// Object.freeze() method
Object.freeze(person);
person.age = 32;
console.log(person.age); // Output: 31 (age property cannot be modified)
// Object.seal() method
Object.seal(person);
delete person.name;
console.log(person.name);
// Output: "John" (name property cannot be deleted)
person.name = "Jane";
console.log(person.name); // Output: "Jane" (name property can be modified)



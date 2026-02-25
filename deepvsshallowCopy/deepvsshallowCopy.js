//deep copy
let obj1 = {
    name: "John",
    age: 30,
    address: {
        city: "New York",   
        country: "USA"
    }
};
let obj2 = JSON.parse(JSON.stringify(obj1));
obj2.name = "Jane";
obj2.address.city = "Los Angeles";
console.log(obj1.name); // Output: John
console.log(obj1.address.city);
// Output: New York
console.log(obj2.name);
// Output: Jane
console.log(obj2.address.city);
/*
Output:
John
New York
Jane
Los Angeles
Explanation:
1. We create an object `obj1` with nested properties.
2. We create a deep copy of `obj1` using `JSON.parse(JSON.stringify(obj1))` and assign it to `obj2`.
3. We modify the `name` property of `obj2` and the `city` property of the nested `address` object.
4. When we log the properties of `obj1`, we see that they remain unchanged, demonstrating that `obj2` is a deep copy of `obj1`.
5. The changes made to `obj2`
do not affect `obj1`, confirming that the two objects are independent of each other.
*/

//shallow copy
let obj3 = {
    name: "John",
    age: 30,
    address: {
        city: "New York",
        country: "USA"
    }
};
let obj4 = Object.assign({}, obj3);
obj4.name = "Jane";
obj4.address.city = "Los Angeles";
console.log(obj3.name); // Output: John
console.log(obj3.address.city);
// Output: Los Angeles
console.log(obj4.name);
// Output: Jane
console.log(obj4.address.city);
/*
Output:
John
Los Angeles
Jane
Los Angeles
Explanation:
1. We create an object `obj3` with nested properties.
2. We create a shallow copy of `obj3` using `Object.assign({}, obj3)` and assign it to `obj4`.
3. We modify the `name` property of `obj4` and the `city` property of the nested `address` object.
4. When we log the `name` property of `obj3`, it remains unchanged, showing that the top-level properties are copied.
5. However, when we log the `city` property of the nested `address` object in `obj3`, it reflects the change made in `obj4`, demonstrating that the nested objects are shared between `obj3` and `obj4` due to the shallow copy.
6. This illustrates the difference between deep copy and shallow copy in JavaScript, where a shallow copy only copies the top-level properties, while a deep copy creates an entirely independent copy of the object, including nested objects.
*/




/*In summary, the code demonstrates the difference between deep copy and shallow copy in JavaScript. A deep copy creates a completely independent copy of an object, including all nested objects, while a shallow copy only copies the top-level properties and shares nested objects between the original and the copy. This is illustrated through examples where modifying the nested properties in a shallow copy affects the original object, while in a deep copy, the original object remains unaffected.
*/


/*Memory Management

Garbage collection
Avoid memory leaks
Remove event listeners
Clear timers and intervals
Use weak references
Design Patterns (2 Years Level)
Module Pattern
Singleton
Factory
Observer Pattern
Pub-Sub
Performance Optimization
Lazy loading
Code splitting
Avoid unnecessary re-renders
Memoization*/
//prototype inheritance
function Person(name, age) {
    this.name = name;
    this.age = age;
}   
Person.prototype.greet = function() {
    console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
}
const person1 = new Person("Alice", 30);
person1.greet(); // Output: Hello, my name is Alice and I am 30 years old.
function Student(name, age, grade) {
    Person.call(this, name, age);
    this.grade = grade;
}
Student.prototype = Object.create(Person.prototype);
Student.prototype.constructor = Student;
Student.prototype.study = function() {
    console.log(`${this.name} is studying.`);
}
const student1 = new Student("Bob", 20, "A");
student1.greet(); // Output: Hello, my name is Bob and I am 20 years old.
student1.study(); // Output: Bob is studying.
/*
Output:
Hello, my name is Alice and I am 30 years old.
Hello, my name is Bob and I am 20 years old.
Bob is studying.
Explanation:
1. We define a constructor function `Person` that initializes the `name` and `age` properties.
2. We add a method `greet` to the `Person` prototype, which allows all instances of `Person` to use this method.
3. We create an instance `person1` of `Person` and call the `greet` method, which outputs the greeting message.
4. We define another constructor function `Student` that inherits from `Person` using `call` to initialize the properties and setting up the prototype chain.
5. We add a method `study` to the `Student` prototype.
6. We create an instance `student1` of `Student`, call the inherited `greet` method, and then call the `study` method, demonstrating prototype inheritance in JavaScript.
*/
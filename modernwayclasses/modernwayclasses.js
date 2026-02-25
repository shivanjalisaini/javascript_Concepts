//modern way classes
var ModernWayClasses = (function () {
    function ModernWayClasses() {
        this._classes = [];
    }
    ModernWayClasses.prototype.add = function (className) {
        if (this._classes.indexOf(className) === -1) {
            this._classes.push(className);
        }
    };
    ModernWayClasses.prototype.remove = function (className) {
        var index = this._classes.indexOf(className);
        if (index !== -1) {
            this._classes.splice(index, 1);
        }
    };
    ModernWayClasses.prototype.has = function (className) {
        return this._classes.indexOf(className) !== -1;
    };
    ModernWayClasses.prototype.toggle = function (className) {
        if (this.has(className)) {
            this.remove(className);
        } else {
            this.add(className);
        }
    };
    ModernWayClasses.prototype.toString = function () {
        return this._classes.join(' ');
    };
    return ModernWayClasses;
}());
// Example usage:
var myClasses = new ModernWayClasses();
myClasses.add('class1');
myClasses.add('class2');
console.log(myClasses.toString()); // Output: "class1 class2"
myClasses.toggle('class2');
console.log(myClasses.toString()); // Output: "class1"
myClasses.toggle('class3');
console.log(myClasses.toString()); // Output: "class1 class3"
/*
Output:
class1 class2
class1
class1 class3
Explanation:
1. We define a class `ModernWayClasses` that manages a list of class names.
2. The `add` method adds a class name to the list if it doesn't already exist.
3. The `remove` method removes a class name from the list if it exists.
4. The `has` method checks if a class name exists in the list.
5. The `toggle` method adds a class name if it doesn't exist or removes it if it does.
6. The `toString` method returns a string representation of the class names in the list.
7. We create an instance of `ModernWayClasses`, add some class names, toggle them, and print the results to demonstrate the functionality of the class.
*/
var Person = /** @class */ (function () {
    function Person(name, age) {
        this.name = name;
        this.age = age;
    }
    Person.prototype.describe = function () {
        return "".concat(this.name, " is ").concat(this.age, " years old.");
    };
    return Person;
}());
var person1 = new Person("Ann", 24);
console.log(person1.describe());

class Person {
  constructor(public name: string, public age: number) {}

  describe(): string {
    return `${this.name} is ${this.age} years old.`;
  }
}

const person1 = new Person("Ann", 24);
console.log(person1.describe());

// interface is a contract for the shape of an object
// it defines the properties and methods that an object must have

// defining an interface for a person
interface Person {
    name: string;
    age: number;
    greet(): void; // method signature
}

// implementing the interface
const person1: Person = {
    name: "Alice",
    age: 30,
    greet() {
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    } 

// tuples - a tuple is a fixed-length array where each element can have a different type.

// Define a tuple type
let person: [string, number];
// Initialize the tuple
person = ["Alice", 30]; // valid
// optinal tuples




person = ["Alice", 30]; // valid
// person = [30, "Alice"]; // Error: Type 'number' is not assignable to type 'string' and vice versa

// Accessing tuple elements
console.log(person[0]);
console.log(person[1]);

// Destructuring tuples
const [name, age] = person;
console.log(name);
console.log(age);

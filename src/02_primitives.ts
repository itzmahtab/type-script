let userName: string = "Alice"; // Explicit type annotation for a string variable

let age: number = 30; // Explicit type annotation for a number variable

let isStudent: boolean = true; // Explicit type annotation for a boolean variable

let hobbies: string[] = ["Reading", "Traveling", "Cooking"]; // Explicit type annotation for an array of strings

let person: { name: string; age: number } = { name: "Bob", age: 25 }; // Explicit type annotation for an object with specific properties

// TypeScript also supports union types

let id: string | number = "12345"; // id can be either a string or a number

id = 12345; // This is also valid because id can be a number

// TypeScript supports literal types
let direction: "up" | "down" | "left" | "right"; // direction can only be one of these specific string values

direction = "up"; // Valid
direction = "down"; // Valid
// direction = "forward"; // This would cause a TypeScript error because "forward" is not a valid value for direction

//big int and + number type not works 
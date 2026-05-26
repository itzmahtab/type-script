"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let userName = "Alice"; // Explicit type annotation for a string variable
let age = 30; // Explicit type annotation for a number variable
let isStudent = true; // Explicit type annotation for a boolean variable
let hobbies = ["Reading", "Traveling", "Cooking"]; // Explicit type annotation for an array of strings
let person = { name: "Bob", age: 25 }; // Explicit type annotation for an object with specific properties
// TypeScript also supports union types
let id = "12345"; // id can be either a string or a number
id = 12345; // This is also valid because id can be a number
// TypeScript supports literal types
let direction; // direction can only be one of these specific string values
direction = "up"; // Valid
direction = "down"; // Valid
// direction = "forward"; // This would cause a TypeScript error because "forward" is not a valid value for direction
//big int and + number type not works 
//# sourceMappingURL=02_primitives.js.map
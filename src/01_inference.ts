// Goal - To understand how TypeScript infers types and how to use type annotations to explicitly specify types when necessary. ts knows JS 

let count = 0; // TypeScript infers that count is of type number


const site = "TypeScript"; // TypeScript infers that site is of type string


const scores = [95, 85, 76]; // TypeScript infers that scores is an array of numbers (number[])


//no need over annotations 


function add(a: number, b: number): number { // Type annotations for function parameters and return type

return a + b;
}
// you should also annoted when type is not obvious

const result = add(5, 10); // TypeScript infers that result is of type number
console.log(result); // Output: 15

// TypeScript can also infer types from context



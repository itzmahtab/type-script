
const raw = '{"name": "Alice", "age": 30}';

const riskyUser = JSON.parse(raw) as { name: string; age: number };
console.log(riskyUser.name); // Alice
console.log(riskyUser.age); // 30

// Using a type assertion to tell TypeScript that we know the structure of the parsed object
const user = JSON.parse(raw) as { name: string; age: number };
console.log(user.name); // Alice
console.log(user.age); // 30
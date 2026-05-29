// value from both this and that

function printId3(id: number & string) {
    console.log("ID is " + id)
}
// printId3(123) // error -- number is not assignable to number & string
// printId3("abc") // error -- string is not assignable to number & string
 
 type user1 = { name: string, age: number }
 type user2 = { name: string, email: string }
 type user3 = user1 & user2

const u: user3 = { name: "Alice", age: 30, email: "alice@example.com" }
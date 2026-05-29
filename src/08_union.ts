
// value either this or that 

function printId(id: number | string) {
    console.log("ID is " + id)
}
printId(123) // works
printId("abc") // works

function printId2(id: number | string) {
    if (typeof id === "number") {
        console.log("ID is " + id.toFixed(2)) // works -- id is number here 
    } else {
        console.log("ID is " + id.toUpperCase()) // works -- id is string here 
    }
}
printId2(123) // works
printId2("abc") // works

// object union 
type Circle = { kind: "circle", radius: number }
type Square = { kind: "square", sideLength: number }
type Shape = Circle | Square

function area(s: Shape) {
    if (s.kind === "circle") {
        return Math.PI * s.radius ** 2 // works -- s is Circle here 
    }
    return s.sideLength ** 2 // works -- s is Square here   
}

const c: Circle = { kind: "circle", radius: 5 }
const s: Square = { kind: "square", sideLength: 10 }
console.log(area(c)) // works
console.log(area(s)) // works


//array union
function printFirstElement(arr: number[] | string[]) {
    console.log("First element is " + arr[0])
}
printFirstElement([1, 2, 3]) // works
printFirstElement(["a", "b", "c"]) // works 
printFirstElement([1, "a", 3]) // error -- not assignable to number[] or string[]
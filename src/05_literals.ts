type Direction = "left" | "right" | "up" | "down"

function move (d: Direction) {
    console.log("moving in direction " + d)
}
const d1  = "left" // TS keep literal type as it is 
move(d1)


// let d2 = "left" // TS widen the type to string
// move(d2) // error -- string is not assignable to Direction
let d3 : Direction = "left" // TS keep literal type as it is
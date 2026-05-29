
const a11 =[1,2,3,4]

const a12 : number[] = [1,2,3,4]

const a13 : Array<number> = [1,2,3,4] // react 

const a14 : (number | string)[] = [1, "two", 3, "four"] // union in array

const a15 : readonly number[] = [1,2,3,4] // can not modify this array

a11.push(5) // works
a12.push(5) // works
a13.push(5) // works
a14.push(5) // works
a11.push("six") // error -- not assignable to number
a15.push(5) // error -- can not modify readonly array




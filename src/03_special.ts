let title : string = "TypeScript Special Types"; // TypeScript infers that title is of type string

//strict null checks
//title = undefined; // This is valid because title can be of type string or undefined

let subtitle: string | undefined = "Special Types"; // subtitle can be either a string or undefined

// void doesnt return anything

function logMessage(message: string): void { // The return type is void, indicating that this function does not return a value
    console.log(message);
}

//never type 
function throwError(message: string): never { // The return type is never, indicating that this function will never return a value (it always throws an error)
    throw new Error(message);
}

// do not ue any type it is not safe and defeats the purpose of using typescript


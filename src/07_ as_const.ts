

const ROLES = ["admin", "user", "operator"] as const;

type Role = (typeof ROLES)[number];//derive a union from the array 

function setRole (r : Role) {
    console.log("setting role to " + r)
}
setRole("admin") // works
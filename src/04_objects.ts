

  type User = {

    id : string //required
    name :string 
    email ? :string // optinal -- this could be optinal 
    readonly createdAt : Date // can not be reassigned  

  }

  const user1 : User ={
    id : "u1" , name : "Mahi", createdAt : new Date()


  }
  
  type Count = { [k: string ] : number }

  type Count1 = Record< "likes"  | "views" | "shares" , number >
  
  
  const c1: Count = {whatever :1 }
  
  const c2: Count1 = { likes :1 , views :1 , shares : 1}
import axios from "axios";
// user regsiter
export async function register(data){
let res = await axios.post("http://localhost:8080/user/register" , data)
return res.data
}

// user login 
function login(){
    
}


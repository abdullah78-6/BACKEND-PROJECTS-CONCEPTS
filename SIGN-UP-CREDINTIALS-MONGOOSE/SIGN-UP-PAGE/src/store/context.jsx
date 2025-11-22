import { createContext, useState } from "react";

export const Helper=createContext();
export function Gives({children}){
    let [name,setname]=useState();
    let [email,setemail]=useState();
    let [password,setpassword]=useState();
    let [results,setresult]=useState();
    async function Form(e){
        e.preventDefault();
        console.log(name,"   ",password,"  ",email);
        const data=await fetch("http://localhost:5000/post",{//it is necessary to write full url 
          
            headers:{
                "Content-Type":"application/json"

            },
              method:"POST",
            body:JSON.stringify({N:name,E:email,P:password})
        })
        // getting result from backend
        const result=await data.json();
        if(result.state){
            setresult(result.message);
            console.log(result.message);
        }
        else{
            setresult("FAILED TO LOGIN");
            console.log("failed to login");
        }
        

    }
    return <Helper.Provider value={{Form,setemail,setname,setpassword,results}}>
    {children}
   </Helper.Provider>
}
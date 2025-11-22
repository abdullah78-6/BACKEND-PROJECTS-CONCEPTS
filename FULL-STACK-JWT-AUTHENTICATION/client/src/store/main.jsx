import { createContext, useEffect, useState } from "react";
export const Helper=createContext();
export function Gives({children}){
    let [reg,setreg]=useState(false);
    let[state,setstate]=useState("Login");
    let [name,setname]=useState();
    let [email,setemail]=useState();
    let [sign1,setsign1]=useState();
    let [sign2,setsign2]=useState();
    
    let[password,setpassword]=useState();
    
    async function Createaccount(e){
        e.preventDefault();
        const data=await fetch("http://localhost:9000",{
            headers:{
                "Content-Type":"application/json",
            },
            method:"POST",
            body:JSON.stringify({N:name,E:email,P:password})
        })
        const finalresult=await data.json();
        if(finalresult.state){
            console.log(finalresult.message);
            setsign1(finalresult.message);
        }
        else{
            setsign1("FAILED TO CREATE AN ACCOUNT ");
            console.log("FAILED TO CREATE AN ACCOUNT ");
        }
        
}

 async   function Login(e){
    
        e.preventDefault();
        const data2=await fetch("http://localhost:9000/login",{
            method:"POST",
            headers:{
                
                "Content-Type":"application/json"
            },
            body:JSON.stringify({E:email,P:password})

        })
        const finalmsg=await data2.json();
        if(finalmsg.status){
            localStorage.setItem("token",finalmsg.token);
            Dahboard();
    
            
            
        }
        else{
            console.log("error");
            setsign2("INVALID DETAILS");
            
        }

     

    }
    async function Dahboard(){
        const token=localStorage.getItem("token");
        
        const data3=await fetch("http://localhost:9000/dash",{
            method:"GET",
            headers:{
                "Authorization":`Bearer ${token}`,
            },


        })
        const result=await data3.json();
        if(result.status){
            setsign2(result.not);

        }
        else{
            setsign2("INVALID DETAILS");

        }
    }
    return <Helper.Provider value={{reg,setreg,Createaccount,Login,state,setstate,name,email,password,setname,setemail,setpassword,sign1,sign2}}>
        {children}
    </Helper.Provider>
}
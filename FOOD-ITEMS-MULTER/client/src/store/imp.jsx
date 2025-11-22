import { createContext, useEffect, useState } from "react";

export const Helper=createContext();

export function Gives({children}){
    let[ans,setans]=useState([]);
    useEffect(()=>{
        console.log("HII")
        Get();

    },[]);
    async function Get(){
        let data=await fetch("http://localhost:9000",{
            headers:{
                "Content-Type":"application/json"
            },
            method:"GET"
        })
        let final=await data.json();
        console.log(final);
        setans([...ans, ...final]);

        
    }
    
    return <Helper.Provider value={{ans}}>
        {children}
    </Helper.Provider>
}
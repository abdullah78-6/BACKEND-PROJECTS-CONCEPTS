// const db=require("./mongodb-main"); 
// WE CANNOT USE FRONTEND OR BACKEND CODE TOGETHER 
const btn=document.getElementById("btn");
const email=document.getElementById("email")
const pass=document.getElementById("pass");
let final=document.getElementById("final");
 async function data(e){
    e.preventDefault();
    let emailaddress=email.value;
    let passe=pass.value
    const response=await fetch("/login",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({email:emailaddress,passe})
    })
    const result=await response.json();
    if(result.success){
        final.textContent=result.message;
    }
    else{
        final.textContent="login failed";
    }
    
}
btn.addEventListener("click",data);
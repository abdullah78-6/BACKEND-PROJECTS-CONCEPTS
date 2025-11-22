let inp1=document.getElementById("inp1");
let inp2=document.getElementById("inp2");
let pass=document.getElementById("inp3");
let btn=document.getElementById("btn");
let final=document.getElementById("final");
async function form(e){
    e.preventDefault();
    
    if(inp1.value==""||inp2.value==""){
        alert("PLEASE ENTER DATA");
    }
    
    console.log(inp1.value);
    console.log(inp2.value);
    let email=inp2.value;
    let name=inp1.value;
    let key=inp3.value;
    console.log(key);
    const response=await fetch("/",{
        headers:{
            "Content-Type":"application/json"
        },
      method:"POST",
      body:JSON.stringify({emailid:email,names:name,password:key})
      
    })
    const result=await response.json();
    if(result.state){
        console.log(result.final);
        final.textContent=result.final;
    }
    else{
        console.log("LOGIN FAILED ");
        final.textContent=`LOGIN FAILED`;
    }

}
btn.addEventListener('click',form);

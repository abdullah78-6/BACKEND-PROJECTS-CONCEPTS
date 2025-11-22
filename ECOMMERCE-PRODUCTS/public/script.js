let btn=document.getElementById("btn");
let section=document.getElementById("sec");
async function result(){
    console.log("the result function ");
  
    let data=await fetch("/api",{
        method:"GET",
        headers:{
            "Content-Type":"application/json",
            
        }

    })
    let result=await data.json();
    
    console.log(result);
    
    section.textContent="";
    result.map((i)=>{
        let card=document.createElement("div");
        card.innerHTML=`
        <h1>${i.name}</h1>
        
        <img src= ./images/${i.image} alt="product image"/>
        <h1>$ ${i.price}</h1>
        <h1>${i.id}</h1>
      
        `
    section.appendChild(card);

    })
    


}
btn.addEventListener("click",result);
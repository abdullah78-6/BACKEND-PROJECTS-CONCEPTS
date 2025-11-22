import express from "express";
import chalk from "chalk";
import { colors } from "chalk";
const app=express();
const port=9000;
const jokeapi="https://icanhazdadjoke.com/slack";
app.get("/",async(req,res)=>{
    try{
    let data =await fetch(jokeapi,{
        method:"GET",
        headers:{
            Accept:"application/json"
        }

        
        
    })
    let result=await data.json();
    const joke=result.attachments?.[0]?.fallback||"NO JOKE PRESENT";// rember this line 
    console.log( chalk.bgCyan(joke));
  res.send(joke);
}
catch(err){
    console.log("this is an err message ",err);
}

      
    

})

app.listen(port,()=>{
    console.log(`server is starting on http://localhost:${port}`);
})
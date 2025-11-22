import express from "express";
import chalk from "chalk";
import readline from "node:readline";
import { stdout as output } from "node:process";
import { stdin as input } from "node:process";
import { resolve } from "node:path";

const port=9000;
const app=express();
const apikey="aea5f72da3ab9a0c673ce6e15796d5a7";
const City=()=>{// readlines contains a promise 
    return new Promise((resolve)=>{
    const rl=readline.createInterface({input,output});
    rl.question("PLEASE ENTER CITY",(cityname)=>{
    rl.close();
    resolve(cityname.trim());    
    
  });
  });

}
app.get("/",async(req,res)=>{
  let cityname=await City();
  
    const apiurl=`https://api.openweathermap.org/data/2.5/weather?q=${cityname}&appid=${apikey}&units=metric`;
    try{
    const data=await fetch(apiurl,{
        method:"GET",
        headers:{
            Accept:"application/json",
        }
        
    })
    const result=await data.json();
    
  console.log("TEMPRATURE IS ",chalk.cyanBright(result.main.temp),"°C");
    console.log("WIND SPEED IS",chalk.bgGreenBright(result.wind.speed),"m/s");
    console.log("MINIMUM TEMPRATURE",chalk.bgCyan(result.main.temp_min),"°C");
    console.log("MAXIMUM TEMPRATUE", chalk.bgRedBright(result.main.temp_max),"°C");
    res.send(`TEMPRATURE IS ${result.main.temp} ,WIND SPEED${result.wind.speed} m/s°C ,MINIMUM TEMPRATURE,${result.main.temp_min} °C,MINIMUM TEMPRATURE,${result.main.temp_max} °C`)
    
    
}
catch(err){
    console.log(err);
    res.send("THERE IS A PROBLEM ");
    res.send("THERE IS AN NETWORK ISSSUE");
}

})
  
app.listen(port,()=>{
    console.log(`server is stared on http://localhost:${port}`);
})
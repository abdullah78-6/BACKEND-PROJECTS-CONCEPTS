import express from "express"
import readline from "node:readline"
import { stdin as input } from "node:process";
import { stdout as output } from "node:process";
import chalk from "chalk";
import { resolve } from "node:path";
const app=express();
const port=9000;
const apikey=process.env.apikey;
let currencyname="USD";
const currency=["AUD", "BGN", "BRL", "CAD", "CHF", "CNY", "CZK", "DKK", "EUR", "GBP", "HKD", "HRK", "HUF", "IDR", "ILS", "INR", "ISK", "JPY", "KRW", "MXN", "MYR", "NOK", "NZD", "PHP", "PLN", "RON", "RUB", "SEK", "SGD", "THB", "TRY", "USD", "ZAR"
];


const Amount=()=>{
    return new Promise((resolve)=>{
        const rl=readline.createInterface({input,output});
        rl.question("PLEASE ENTER AMOUNT IN USA CURRENCY THAT YOU WANT TO CONVERT ",(amount)=>{
             rl.close();
             resolve(amount.trim());
        });
    })
}
const Target=()=>{
    return new Promise((resolve)=>{
        const rl1=readline.createInterface({input,output});
        rl1.question("PLEASE ENTER COUNTRY CODE THAT YOU WANT TO CONVERT",(targetcurrency)=>{
            rl1.close();
           resolve(targetcurrency.trim());
        })
        
    })
}
app.get("/",async(req,res)=>{
    try{
        console.log("YOU CAN CONVERT YOUR AMOUNT IN THIS CURRENCY CODE ",currency)
        let amount=await Amount();
        let targetcurrency=await Target();
        let show=true;
       let finalurl=`https://api.frankfurter.app/latest?amount=${amount}&from=${currencyname}&to=${targetcurrency}`;
        const result=await fetch(finalurl);
        const data=await result.json();
        let finalconversion=(data.rates[targetcurrency]).toFixed(3);
        
        console.log(chalk.bgGreenBright(`YOUR DATA IN ${targetcurrency} IS GIVEN AS FOLLOW  `),chalk.bgMagentaBright(finalconversion));
         res.send(`YOUR DATA IN ${targetcurrency} IS GIVEN AS FOLLOW  ,${finalconversion}`);
        

    }
    catch(err){
        console.log(chalk.bgRed("ERROR MESSAGE "),err);
        res.send("ERROR OCCUR");
    }
})
app.listen(port,()=>{
console.log(`http://localhost:${port}`);
})
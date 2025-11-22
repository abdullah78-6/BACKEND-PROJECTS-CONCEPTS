const express=require("express");
const app=express();
app.get("/",(req,res)=>{
    res.send(`HELLOW WELCOME TO THE SERVER PLEASE SEND YOUR NAME  `)
    console.log(req.query.name);
})
app.listen(5000);
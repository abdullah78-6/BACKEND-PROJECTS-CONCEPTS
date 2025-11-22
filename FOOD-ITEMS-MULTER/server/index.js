const mongoose=require("mongoose");
const express=require("express");
const cors=require("cors");
const main=require("./schema");
require("./config");
const app=express();
app.use(express.json());
app.use(cors());
const port=9000;
app.get("/",async(req,res)=>{
    let data=await main.find();
    res.send(data);
    console.log(data);

})
app.post("/post",async(req,res)=>{
    let data=new main();
    const{n,d,p,u}=req.body;
    const newuser=new main({
        name:n,
        detail:d,
        price:p,
        url:u
    })
    let result=await newuser.save();
    console.log("this is data ",n,d,p);
    res.send("DATA INSERTED SUCESSFULLY IN DATA BASE ");


})
app.delete("/del/:name",async(req,res)=>{
    let data=await main.deleteOne(req.params);
    res.send("DELETE SUCESSFULLY");
})
app.put("/put/:name",async(req,res)=>{
    console.log(req.params);
    let data=await main.updateOne(
        req.params,
        {$set:{url:req.body.u}}
    )


    res.send("ITS TIME TO UPDATE");
})
app.listen(port,()=>{
    console.log("server is started ");
})
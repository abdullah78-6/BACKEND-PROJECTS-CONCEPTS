const database=require("./mongodb-main");
const express=require("express");
const app=express();
app.use(express.json());
app.use(express.static("public"));// to acces frontend code from public folder 
app.post("/login",async(req,res)=>{// we simply use post api 
    const{email,passe}=req.body;
    const final=await database();
    await final.insertOne({email,password:passe})
    res.json({success:true,message:"LOGIN-SUCESSFULLY"});
})
app.listen(5000);

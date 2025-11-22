const express=require("express");
const schema=require("./mongoose-schema");
const cors=require("cors");
require("./mongoose-connsection-config");

const app=express();
app.use(express.json());
app.use(express.static("SIGN-UP-PAGE"));
app.use(cors());// to resolve cors policy errors 

port=5000;
app.post("/post",async(req,res)=>{
    // getting data from front-end 
    let data=new schema();
    const{N,E,P}=req.body;
    const newuser=new schema({
        name:N,
        email:E,
        password:P,
    })
    let result=await newuser.save();
    console.log("recived ",N,E,P);
    
    res.json({state:true,message:"LOGIN IS SUCCESSFUL"});
})
app.get("/get",async(req,res)=>{
    let data=await schema.find();
    res.send(data);
})
app.listen(port,()=>{
    console.log(`server is started http://localhost:/${port}`);
})
const express=require("express");
const connections=require("./connection.js");
const schema=require("./schema.js");
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");

const cookieParser=require("cookie-parser");
const cors=require("cors");
const app=express();
const port=9000;
app.use(express.json());
app.use(express.static("client"));
app.use(cookieParser());
app.use(cors());
connections();
const users=[];
app.post("/",async(req,res)=>{
    let data=new schema();
    const {N,E,P}=req.body;
    const hashed=await bcrypt.hash(P,7);
    
    const newuser=new schema({
        name:N,
        email:E,
        password:P
    })
    
    let result=await newuser.save();
    users.push({
        E,
        P:hashed


    })
    res.json({state:true,message:"ACCOUNT CREATED SUCESSFULLY"});



})
app.post("/login",async(req,res)=>{
    const {E,P}=req.body;
    
    const check=users.find(u=>u.E===E);
    if(!check||!(await bcrypt.compare(P,check.P))){
        res.json({status:false,not:"INVALID EMAIL AND PASSWORD "});
    }
    else{
        const token=jwt.sign({E},"code");
        res.json({status:true,token});

    }
   

})
app.get("/dash",async(req,res)=>{
    try{
        const token=req.header("Authorization");
        const bearerpart=token.replace("Bearer","").trim();// THIS IS MY REAL TOKEN 
        const correcttoken=jwt.verify(bearerpart,"code");
        if(correcttoken.E){
            res.json({status:true,not:`WELCOME HII${correcttoken.E}`});
        }
        else{
            res.json({status:false,not:"ACCESS DENIED"});
        }

    }
    catch(err){
        res.json({status:false,not:"ACCESS DENIED"});


    }
})
app.listen(port,()=>{
    console.log(`server is running on http://localhost:${port}`);
})
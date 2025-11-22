const express=require("express");
const mainmongodb=require("./mongodb-connect");
const app=express();
app.use(express.json());
app.use(express.static("public"));// very imp step to get front end code from public folder 
app.post("/",async(req,res)=>{
    let data=await mainmongodb();
    const{emailid,names,password}=req.body;
    let result=await data.insertOne(
        {emailid:emailid,name:names ,password:password},
    )
    res.json({state:true,final:"LOGIN SUCCESFULLY"});
})
app.listen(5000,()=>{
    console.log("server is started ");

})
const express=require("express");
const database=require("./config");
const app=express();
app.use(express.json());
app.use(express.static("public"));
app.get("/api",async(req,res)=>{
    let result=await database();
    let data=await result.find().toArray();
    console.log(data);
    // res.send("get api");
    res.send(data);
});
app.post("/api",async(req,res)=>{
    let result=await database();
    let data=await result.insertOne(req.body);
    res.send(data);
    console.log(data);

})
app.put("/put",async(req,res)=>{
    let result=await database();
    let data= await result.updateOne(
        {id:8},
        {$set:{image:"puma.jpg"}}

    )

})
app.listen(5000,()=>{
    console.log("server is started ");
})
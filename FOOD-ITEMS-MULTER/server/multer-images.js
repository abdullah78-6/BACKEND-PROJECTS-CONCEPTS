const express=require("express");
const multer=require("multer");
const path=require("path");
const app=express();
const port=3000;
const images=path.join(__dirname,"images")

const ans=multer({
    storage:multer.diskStorage({
        destination:function(req,file,cb){
            cb(null,images);

        },
        filename:function(req,file,cb){
            cb(null,file.fieldname+"-"+Date.now()+".jpg");
        }
    })
}).single("project-file");
app.post("/upload",ans,(req,res)=>{
  
    res.send("FILE UPLOADED SUCESSFULLY");
})
app.listen(port,()=>{
    console.log(`SERVER IS RUNNING ON http://localhost:${port}`);
})

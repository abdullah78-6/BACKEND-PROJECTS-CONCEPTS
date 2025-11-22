// NEW METHOD 
const mongoose=require("mongoose");
const url="mongodb://localhost:27017/authentication";
 const connections=async()=>{
    mongoose.connect(url).then(()=>{
        console.log("DATA BASE IS SUCESSFULLY CONNECTED ");
    })

}
module.exports=connections;

//OLD METHOD 
// const mongoose=require("mongoose");
// mongoose.connect("mongodb://localhost:27017/authentication");

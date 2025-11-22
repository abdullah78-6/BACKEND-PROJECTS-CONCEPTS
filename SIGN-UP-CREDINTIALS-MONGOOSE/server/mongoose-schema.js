const mongoose=require("mongoose");
const loginschema=new mongoose.Schema({
    name:String,
    email:String,
    password:Number
})
module.exports=mongoose.model("credintials",loginschema);
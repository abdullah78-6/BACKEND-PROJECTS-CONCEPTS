const mongoose=require("mongoose");
 const schemas=new mongoose.Schema({
   name:String,
   email:String,
   password:Number 
});
module.exports=mongoose.model("auth-details",schemas);

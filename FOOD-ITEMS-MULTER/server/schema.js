const mongoose=require("mongoose");
const productsschema=mongoose.Schema({
    name:String,
    detail:String,
    price:Number,
    url:String,
})
module.exports=mongoose.model("cards",productsschema);
const{MongoClient,Collection}=require("mongodb");
const database="PROJECT-LOGIN-CREDINTIALS";
const url="mongodb://localhost:27017";
const client=new MongoClient(url);
async function Data(){
    let result=await client.connect();
    let info=result.db(database);
   return info.collection("LOGIN-DATA");
}
module.exports=Data;

const {MongoClient,Collection}=require("mongodb");
const database="SELF-DYNAMIC-PAGE";
const table="detail";
let url="mongodb://localhost:27017";
const client=new MongoClient(url);
async function data(){
    let result=await client.connect();
    let info=result.db(database);
    return info.collection(table);

}
module.exports=data;

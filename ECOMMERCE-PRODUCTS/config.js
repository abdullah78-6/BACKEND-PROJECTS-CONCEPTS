const{MongoClient,Collection}=require("mongodb");
const url="mongodb://localhost:27017";
const client=new MongoClient(url);
const database="E-COMMERCE-PRODUCTS";
const table="PRODUCTS-NAMES";
async function dbconnect(){
    let result=await client.connect();
    let db=result.db(database);
    return db.collection(table);

}
module.exports=dbconnect;
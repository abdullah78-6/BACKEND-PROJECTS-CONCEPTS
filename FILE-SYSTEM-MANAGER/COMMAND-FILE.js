const fs=require("fs");
const path=require("path");
const argv=process.argv;
const dirname=path.join(__dirname,"public");
console.log(argv);
const input=argv;
const filepath=`${dirname}/${input[3]}`;
if(input[2]==="add"){
    fs.writeFileSync(filepath,input[4]);
}
else if(input[2]==="delete"){
    fs.unlinkSync(filepath,input[3]);
}
else if(input[2]==="rename"){
    const oldpath=path.join(dirname,input[3]);
    const newpath=path.join(dirname,input[4]);
    fs.rename(oldpath,newpath,(err)=>{
        if(!err){
            console.log("file is updated ");
        }
    })

}
else if(input[2]==="read"){
    fs.readFile(filepath,"utf8",(err,item)=>{
        console.log(item);

    })

}

else{
    console.log("please fill it properly ");
}

const express=require("express");
const app=express();
app.get("/",(req,res)=>{
     res.send(`
    <div style="display:flex; justify-content:center; align-items:center; height:100vh; background:#f2f2f2; font-family:Arial, sans-serif;">
      <form style="background:white; padding:30px; border-radius:10px; box-shadow:0 0 10px rgba(0,0,0,0.1); text-align:center;">
        <h1 style="margin-bottom:20px; color:#333;">LOGIN PAGE</h1>
        <input type="email" placeholder="Enter mail" required
          style="display:block; width:250px; margin:10px auto; padding:10px; border:1px solid #ccc; border-radius:5px;"/>
        <input type="password" placeholder="Enter password" required
          style="display:block; width:250px; margin:10px auto; padding:10px; border:1px solid #ccc; border-radius:5px;"/>
        <button style="display:block; width:270px; margin:15px auto 0; padding:10px; background:#007BFF; color:white; border:none; border-radius:5px; cursor:pointer;">
          SUBMIT
        </button>
      </form>
    </div>
  `);
    
})
app.listen(7000);
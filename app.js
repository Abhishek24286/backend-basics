const express =require('express');
const bodyPasrser=require('body-parser');
require('dotenv').config();
const PORT=process.env.SERVER_PORT

const app=express();
app.use(express.static("public"));
app.use(bodyPasrser.urlencoded({extended:true}));

app.get("/",(req,res)=>{
    res.sendFile(__dirname + "/Signup.html");
});
app.post("/",(req,res)=>{
  var firstName=req.body.fName;
  var LastName=req.body.lName;
  var Email=req.body.email;
   console.log(firstName,LastName,Email);
});
app.listen(PORT,()=>{
    console.log("Server is running..");
});
const express =require('express');
const bodyPasrser=require('body-parser');
require('dotenv').config();
const PORT=process.env.SERVER_PORT

const app=express();

app.get("/",(req,res)=>{
    res.send("<h1>Hellow,Abhishek</h1>");
})
app.listen(PORT,()=>{
    console.log("Server is running..");
});
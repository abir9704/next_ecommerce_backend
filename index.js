import express from "express";
import cors from "cors";

const app = express();

const port = 5000;

app.get('/',(req,res)=>{

    res.send("Hello world");

})

app.listen(port,()=>{
    console.log(`example app is working on port ${port}`);
})
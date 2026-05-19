import express from "express";
import cors from "cors";

const app = express();

const port = 5000;

app.use(cors());
app.use(express.json());
//middleware


import { PrismaClient } from "./generated/prisma/client.js";

const prisma = new PrismaClient();

app.get("/db-test", async (req, res) => {
  try {
    await prisma.$connect();
    res.send("DB Connected Successfully ✅");
  } catch (err) {
    console.log(err);
    res.status(500).send("DB Connection Failed ❌");
  }
});

app.get('/',(req,res)=>{

    res.send("Hello world");

})

app.listen(port,()=>{
    console.log(`example app is working on port ${port}`);
})
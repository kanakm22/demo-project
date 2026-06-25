import express from "express";
import sum from "./sum.js";

const app = express('app');
const PORT = 8000;

app.listen(PORT, ()=>{
  console.log(`server is listening to port ${PORT}`);
});

app.get("/hone", async(req, res) =>{
  res.json({
    msg: "I am root"
  })
})

app.get("/sum", (req,res) =>{
  const {a,b} = req.params;

  res.json({
    ans: sum(a,b)
  })
})
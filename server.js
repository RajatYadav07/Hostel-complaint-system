const express=require("express");
const cors=require("cors");

const app=express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

let complaints=[];
let id=1;

app.get("/complaints",(req,res)=>{
res.json(complaints);
});

app.post("/complaints",(req,res)=>{
const c={
id:id++,
name:req.body.name||"NA",
email:req.body.email||"NA",
subject:req.body.subject||req.body.text||"NA",
description:req.body.description||req.body.text||"NA",
status:"pending"
};
complaints.push(c);
res.json(c);
});

app.put("/complaints/:id",(req,res)=>{
const c=complaints.find(x=>x.id==req.params.id);
if(c){c.status=req.body.status||c.status;}
res.json(c||{});
});

app.delete("/complaints/:id",(req,res)=>{
complaints=complaints.filter(x=>x.id!=req.params.id);
res.json({msg:"Deleted"});
});

app.listen(3000,()=>console.log("Server running on http://localhost:3000"));
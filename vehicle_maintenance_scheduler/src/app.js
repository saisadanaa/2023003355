const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req,res)=>{
   res.send("Vehicle Scheduler Running");
});

app.listen(3000,()=>{
   console.log("Server running on 3000");
});
const express = require('express')

const app = express();




app.listen(7777, ()=>{
    console.log("listening on port 7777...")
})
app.use("/",(req, res)=>{
    res.send("Hello")
})
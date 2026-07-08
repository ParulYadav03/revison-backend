require('dotenv').config()
const express = require('express')
const app = express()
const port = 3000

app.get('/' , (req,res) => {
    res.send('hello from app')
})
app.get('/twitter' , (req,res)=>{
    res.send('hitestdotcom')
})

app.listen(process.env.PORT,()=>{
    console.log(`example app listening on port, ${process.env.PORT}`)
})
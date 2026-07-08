require('dotenv').config()
const express = require('express')
const cors = require('cors') 
const app = express()
const port = 3000

app.use(cors())

app.get('/' , (req,res) => {
    res.send('hello from app')
})
app.get('/api/twitter' , (req,res)=>{
    res.json([
        {
            "id" : "1",
            "name" : "parul"
        },
        {
            "id" : "2",
            "name" : "satyam"
        }
    ])
})

app.listen(process.env.PORT,()=>{
    console.log(`example app listening on port, ${process.env.PORT}`)
})
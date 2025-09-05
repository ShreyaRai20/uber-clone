const express = require('express')
const app = express()
const connectToDb = require('./db/db.js')

connectToDb()

app.get('/',(req,res)=>{
    res.send('hello world')
})


module.exports = app
require("dotenv").config()
const bookRouter = require("./routes/books.routes")
const express = require("express")
const mongoose = require("mongoose")
const app = express()
const port = 3000
const connectionString = process.env.CONNECTION_STRING


app.use(express.json())
app.use("/books",bookRouter)
app.listen(port, ()=>{
    console.log(`App Listening at ${port}`);
})

mongoose.connect(connectionString)
    .then(()=>{
        console.log("connected to mongo db");
    }).catch((err)=>{
        console.log(err);
    })
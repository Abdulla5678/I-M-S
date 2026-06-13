const mongoose = require("mongoose")
const BookSchema = mongoose.Schema({
    bookName:{
        type:String,
        required:true
    },
    countInStock:{
        type:Number,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    image:{
        type:String,
        
    }
})

module.exports = mongoose.model("Book", BookSchema)
const express = require("express")
const router = express.Router() 
const BookModel = require("../models/book.model")
const {
    createBookValidation
    ,handleValidtionErrors
    ,idValidation
} = require("../validators/book.validation")
router.post("/",createBookValidation,handleValidtionErrors,async(req, res)=>{
        try{
            const newBook = await BookModel.create(req.body)
            res.status(201).json(newBook)
        }catch(err){
            res.status(500).json({message:err.message})
        }
    })

router.get("/", async(req, res)=>{
    try{
        const bookList = await BookModel.find()
        res.status(200).send(bookList)
    }catch(err){
        res.status(500).json({message:err.message})
    }
})

router.get("/:id",idValidation,handleValidtionErrors,async(req, res)=>{
    try{
        const id = req.params.id
        const book = await BookModel.findById(id)
        if(!book){
            return res.status(404).json({message:"Book not found"})
        }
        res.status(200).json(book)
    }catch(err){
        res.status(500).json({message:err.message})
    }
})

router.delete("/:id",idValidation,handleValidtionErrors,async(req, res)=>{
    try{
        const id = req.params.id
        const deletedBook = await BookModel.findByIdAndDelete(id)
        if(!deletedBook){
            return res.status(404).json({message:"Book not found"})
        }
        res.status(200).json({message:"Book deleted successfully"})
    }catch(err){
        res.status(500).json({message:err.message})
    }
})

router.put("/:id",idValidation,handleValidtionErrors,async(req, res)=>{
    try{
        const id = req.params.id
        const updatedBook = await BookModel.findByIdAndUpdate(
            id, req.body, {new:true}
        )
        if(!updatedBook){
            return res.status(404).json({message:"Book not found"})
        }
        res.status(200).json({message:"Book updated successfully",updatedBook})
    }catch(err){
        res.status(500).json({message:err.message})
    }
})

module.exports = router
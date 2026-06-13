const {body, validationResult, param} = require("express-validator")

const createBookValidation = [
    body("bookName")
    .notEmpty()
    .withMessage("book name is required")
    .isLength({min:2,max:100})
    ]

const handleValidtionErrors = (req,res,next)=>{
    const errors = validationResult(req)
    if(!errors.isEmpty()){
        return res.status(400).json({errors:errors.array()})
    }
    next()
}

const idValidation = [param("id").isMongoId().withMessage("invalid id")] 

module.exports = {
    createBookValidation,
    handleValidtionErrors,
    idValidation
}
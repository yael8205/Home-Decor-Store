const mongoose = require("mongoose")

const prosuctSchema = new mongoose.Schema({
    nameProduct: {
        type: String,
        required: true
    },
    costProduct: {
        type: Number,
        required: true,

    }
    ,
    categoryProduct: {
        type: String,
        required: true
    },
    existProduct:{
       type:String,
       default:"INSTOCK"

    },
    detailsProduct:{
        type:String

    },
       imageProduct:{
        type:String,
   

    }}    
    ,{
        timestamps:true
    }

)
module.exports=mongoose.model('Product',prosuctSchema)
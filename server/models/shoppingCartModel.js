const mongoose = require("mongoose") 
const shoppingCartSchema = new mongoose.Schema({
    productId: {
        type: mongoose.Schema.Types.ObjectId,ref:'Product',
        required: true
    },
     userId: {
        type: mongoose.Schema.Types.ObjectId,ref:'User',
        required: true,
    }
   ,
    qty:{
        type:Number,
        required: true
    }
     }
    ,{
        timestamps:true
    }
)
module.exports=mongoose.model('ShoppingCart',shoppingCartSchema)
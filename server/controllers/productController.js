const Product=require("../models/productModel")
const getProducts =async (req,res)=>{
  const products=await Product.find().lean()
  if(products.length===0)
  {
    return res.status(400).json("not find products")
  }
  res.json(products)
}
const updateProduct=async (req,res)=>{
  const {_id,nameProduct,costProduct,categoryProduct,existProduct,detailsProduct,imageProduct}=req.body
 if( !_id || !nameProduct || !costProduct || !categoryProduct)
 {
  return res.status(400).json("missing required fields")
 }
 const updateproduct= await Product.findById(_id)
 if(!updateproduct)
 {
  return res.status(400).json("not found product")
 }
         updateproduct.nameProduct=nameProduct
         updateproduct.costProduct=costProduct
          updateproduct.categoryProduct=categoryProduct
         updateproduct.detailsProduct=detailsProduct
         updateproduct.existProduct=existProduct
         updateproduct.imageProduct=imageProduct

        const updateproduct2= await updateproduct.save() 
          res.json(`'${updateproduct2._id} ' updated suceeded`)

}
const addProduct= async(req,res)=>{
  const {nameProduct,costProduct,categoryProduct,existProduct,detailsProduct,imageProduct}=req.body
   if(!nameProduct || !costProduct || !categoryProduct  )
{
    return res.status(400).json("missing requires fields")
}
const newProduct=await Product.create({nameProduct,costProduct,categoryProduct,existProduct,detailsProduct,imageProduct})
   if(newProduct)
   {
      return res.status(201).json("new product added")
   }
   else
   {
     return res.status(400).json("invalid product")
   }
}
const ShoppingCart = require("../models/shoppingCartModel")
const deleteProduct= async (req,res)=>{
  const {id}=req.params

      const product=await Product.findById(id)

    if(!product)
      {
         return res.status(400).json({message:"not found product"})
      }
      const deleteShoppingCart=await ShoppingCart.deleteMany({productId:id})
      const deleteproduct=await product.deleteOne()
      if(deleteproduct)
      {
         res.json(`product ${id} deleted`)
      }
}
const getById= async (req,res)=>{
  const {id}=req.params
  const singleProduct=await Product.findById(id).lean()
  if(!singleProduct)
  {
     return res.status(400).json({message:"not found product"})
  }
  res.json(singleProduct)
 
}
module.exports={addProduct,getProducts,updateProduct,deleteProduct,getById}
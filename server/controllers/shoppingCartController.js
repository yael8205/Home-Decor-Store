const ShoppingCart = require("../models/shoppingCartModel")

const getShoppingCartProducts = async (req, res) => {
   const idOfUser = req.user._id
   const shoppingCartProducts = await ShoppingCart.find({ userId: idOfUser }).populate('productId', 'nameProduct imageProduct costProduct').lean()


   if (shoppingCartProducts.length === 0) {
      return res.json([])
   }
   return res.status(200).json(shoppingCartProducts)
}

const addProductToShopping = async (req, res) => {
   const { id } = req.params
   const {newqty}=req.body
   const idOfUser = req.user._id
   const product = await ShoppingCart.findOne({ userId: idOfUser, productId: id }).exec()
   if (product) {
      product.qty = product.qty + newqty
      if(product.qty===0)
      {
         const delet=product.deleteOne()
         return res.status(200).json("The product deleted from your shoppingCart")
      }
      const product2 = await product.save()
        return res.status(201).json("The product in your shoppingCart updated")
   }

   else {
      const newProduct = await ShoppingCart.create({ productId: id, userId: idOfUser, qty: newqty })
      if (newProduct) {
         return res.status(201).json("new product added to your shopping cart")
      }
      else {
         return res.status(400).json("can't add a product")
      }
   }
}
const deleteProduct = async (req, res) => {
   console.log("deleteProduct");
   const { id } = req.params
   const idOfUser = req.user._id
   const shoppingCartProducts = await ShoppingCart.findOne({ userId: idOfUser,_id:id })
   console.log("shoppingCartProductss"+shoppingCartProducts);
   // const product = await ShoppingCart.findOne({ userId: idOfUser, productId: id })
   if (!shoppingCartProducts) {
      return res.send("Product not exist")
   }
   else {
const product2=await shoppingCartProducts.deleteOne()
return res.status(200).json("The product deleted from your shoppingCart")
   }
}

// const deleteProductFromShopping = async (req, res) => {
//    const { id } = req.params
//    const idOfUser = req.user._id
//    const product = await ShoppingCart.findOne({ userId: idOfUser, _id: id })
//    if (!product) {
//        return res.status(400).json("product not exist")
//    }


//    else {
//        const deleteProduct = await product.deleteOne()
//        return res.status(200).json("delete this product from shoppingCart")

//    }
// }
module.exports = { getShoppingCartProducts, addProductToShopping, deleteProduct }
const express=require("express")
const verifyJWT=require("../middleware/verifyJWT")
const router=express.Router()
const shoppingCartController=require("../controllers/shoppingCartController")
router.use(verifyJWT)

router.get("/",verifyJWT,shoppingCartController.getShoppingCartProducts)
router.post("/:id",verifyJWT,shoppingCartController.addProductToShopping)
router.delete("/:id",verifyJWT,shoppingCartController.deleteProduct)
module.exports=router
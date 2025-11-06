const express=require("express")
const router=express.Router()
const productController=require("../controllers/productController")
const verifyJWTAdmin=require("../middleware/verifyJWTAdmin")
router.get("/",productController.getProducts)
router.get("/:id",productController.getById)
router.post("/",verifyJWTAdmin,productController.addProduct)
router.put("/",verifyJWTAdmin,productController.updateProduct)
router.delete("/:id",verifyJWTAdmin,productController.deleteProduct)


module.exports=router
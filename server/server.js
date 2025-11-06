require("dotenv").config()
const express=require("express")
const cors=require("cors")
const corsOption=require("./config/corsOptions")
const PORT=process.env.PORT || 1400
const connectDB=require("./config/dbConn")
const { default: mongoose } = require("mongoose")
const app=express()
connectDB()


app.use(cors(corsOption))
app.use(express.json())
app.get("/",(req,res)=>{
    res.send("hello")
})
mongoose.connection.once('open',()=>{
    console.log("succeed to connect to DB")
    app.listen(PORT,()=>console.log(`server running on port ${PORT}`));

})
mongoose.connection.on('error',err=>{
    console.log(err);
    
})
app.use("/api/product",require("./routes/productRoute"))
app.use("/api/user",require("./routes/userRouth"))
app.use("/api/shoppingCart",require("./routes/shoppingCartRoute"))
const jwt=require("jsonwebtoken")

const verifyJWTAdmin=(req,res,next)=>{


const authHeader=req.headers.Authorization || req.headers.authorization 
if(!authHeader?.startsWith("Bearer "))
{
    return res.status(401).json("unauthorized")
}
 const token=authHeader.split(" ")[1]
 
 jwt.verify(
    token,process.env.ACCESS_TOKEN_SECRET,
    (err,decode)=>{
     if(err)
     {
        return res.status(401).json("Forbidden")
     }
     req.user=decode
     if(req.user.role==="Admin")
     {
         next()
     }
     else
     {
        return res.status(401).json("You dont have a permission")
     }
    }

 )
}
module.exports=verifyJWTAdmin
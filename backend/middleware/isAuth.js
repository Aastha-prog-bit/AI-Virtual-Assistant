import jwt from "jsonwebtoken"

export const isAuth= async (req, res, next)=>{
    try{
         const token=req.cookies.token
         if(!token){
            return res.status(401).json
            ({message:"token not found"})
         }
         const verifyToken=await jwt.verify(token, process.env.JWT_SECRET)
         if (!verifyToken) {
            return res.status(401).json({
                message: "Invalid token"
            });
        }
        req.userId=verifyToken.userId
        next();
        
    }
    catch(error){
        console.log(error)
        return res.status(401).json({message:"is Auth error"}, {error:error.message})
    }
}

//jwt sceret se jwt token ko verify karengaa or user ki id niklagaa token ami se


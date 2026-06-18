import jwt from "jsonwebtoken"
import dotenv from "dotenv";
dotenv.config();
export const verifytoken= async(req,res,next)=>{
    try {
        const token=req.cookies.token;
        if(!token){
            return res.status(403).json({message:"must be login"})
        }
            const secret_key=process.env.JWT_SECRET_KEY
            const decode=jwt.verify(token,secret_key)
            if(!decode){
                res.status(403).json({message:"not autrised"})
            }
            req.user=decode;
            next();
    } catch (error) {
        console.log("Not working");
    }
}
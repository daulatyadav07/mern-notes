import jwt from "jsonwebtoken"
import dotenv from "dotenv";
dotenv.config();
export const verifytoken= async(req,res,next)=>{
    try {
        // Check for token in cookies (for backward compatibility) or Authorization header
        let token = req.cookies.token;
        
        if (!token) {
            const authHeader = req.headers.authorization;
            if (authHeader && authHeader.startsWith('Bearer ')) {
                token = authHeader.substring(7);
            }
        }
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
        res.status(403).json({message:"Invalid token"})
    }
}
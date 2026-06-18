import { usercollection } from "../models/user.model.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
export const createUser= async(req,res)=>{
    const {username,email,password}=req.body
    const userFile=req.file
   const hashPassword= await bcrypt.hash(password,10);
    try {
        const user= await new usercollection({
          username:username,email:email,password:hashPassword,
          userProfileImage:userFile?`http://localhost:3000/${userFile.filename}`:null
           });
        user.save();
        res.status(200).json({message:"data created",userdata:{user}});
    } catch (error) {
        res.status(500).json({message:"server error"});
    }
};
export const loginUser=async(req,res)=>{
 try {
      const{username,password}=req.body;
      if(!username){
        return res.status(403).json({message:"username is Invalid"});
      }
      const user=await usercollection.findOne({username});
      if(!user){
        return res.status(403).json({message:"user not found"});
      }
      const hashPassword=user.password;
     const matchpassword= await bcrypt.compare(password,hashPassword);
     if(!matchpassword){
       return res.status(403).json({message:"incorect password"});
     }
     //generate jwt token and cookie
     const secret_key=process.env.JWT_SECRET_KEY
     const token=jwt.sign({id:user._id},secret_key,{expiresIn:"3d"})
     if(token){
      res.cookie("token",token,{httpOnly:true})
     }
      res.status(200).json({message:" loggedin Successfull",userdata:user});
 } catch (error) {
    res.status(500).json({message:"server error"})
 }
}
export const logoutUser=(req,res)=>{
  try {
   res.clearCookie("token");
    res.status(200).json({message:"logout successfull"})
  } catch (error) {
    res.status(500).json({message:"server error"})
  }
}
export const getUser=async(req,res)=>{
   try {
    const userid=req.user.id;
    const userdata=await usercollection.findById(userid);
   
    res.status(200).json({message:"user data fetched",user:userdata});
   } catch (error) {
    res.status(500).json({message:"failed to get user data"})
   }
}
export const updateUser=async(req,res)=>{
  try {
    const {username,email,password}=req.body;
    const userProfileImage=req.file;
    const hashPassword= await bcrypt.hash(password,10)
    const userId=req.user.id;
    await usercollection.findByIdAndUpdate(userId,{$set:{username,email,
    password:hashPassword,userProfileImage:userProfileImage?`http://localhost:3000/${userProfileImage.filename}`:null}},{new:true});
    res.status(200).json({message:"user data updated"})
  } catch (error) {
    res.status(500).json({message:"failed to updte"})
  }
}
import mongoose from "mongoose";
const userschema=mongoose.Schema({
        username:{
            type:String,
            required:true
    },
    email:{
             type:String,
            required:true
    },
    password:{
         type:String,
            required:true
    },
    userProfileImage:{
             type:String,
    },
},{timestamps:true});

export const usercollection=mongoose.model("usercollections",userschema);
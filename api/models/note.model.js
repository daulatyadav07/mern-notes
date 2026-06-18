import mongoose from "mongoose";
const noteSchema=mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    content:{
         type:String,
    },
    tags:[{
         type:String,
    }
    ],
    pinned:{
      type:Boolean,
      default:false
    },
    archived:{
     type:Boolean,
     default:false
    },
    userId:{
      type:mongoose.Schema.Types.ObjectId,
      ref:"usercollection"
    }
},{timestamps:true});
export const notecollection=mongoose.model("notecollection",noteSchema);
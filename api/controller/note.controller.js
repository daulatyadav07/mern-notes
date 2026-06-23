import { notecollection } from "../models/note.model.js";
export const createNote= async(req,res)=>{
    const {title,content,tags,pinned,archived}=req.body;
 try {
    const tokenUserId=req.user.id;
    const note= await new notecollection({
        title:title,
        content:content,
        tags:tags,
        pinned:pinned,
        archived:archived,
        userId:tokenUserId
    });
     await note.save();
    res.status(200).json({message:"note created",data:note});
 } catch (error) {
    res.status(500).json({message:"server error"})
 }
};
export const getNotes=async(req,res)=>{
   try {
      const userId=req.user.id;
      const activenotes=await notecollection.find({userId,archived:false}).sort({pinned:-1,createdAt:-1});
      const Archivednotes= await notecollection.find({userId,archived:true}).sort({createdAt:-1});
      res.status(200).json({activenotes:activenotes,Archived:Archivednotes})
   } catch (error) {
      res.status(500).json({message:"server error"})
   }
};
export const updateNote=async(req,res)=>{
   try {
      const {id}=req.params;
      const{title,content,tags,pinned,archived}=req.body;
      const note=await notecollection.findByIdAndUpdate(id,{$set:{title,content,tags,pinned,archived}},{new:true});
      res.status(200).json({message:"note updated",note})
   } catch (error) {
      res.status(500).json({message:"sever error"})
   }
}
export const deleteNote=async(req,res)=>{
   try {
      const{id}=req.params;
      await notecollection.findByIdAndDelete(id);
      res.status(200).json({message:"note deleted"});
   } catch (error) {
      res.status(500).json({message:""})
   }
}
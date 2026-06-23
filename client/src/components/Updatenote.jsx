import React, { useContext } from 'react';
import { Notecontextobj } from '../Context/NoteCcontext';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
const Updatenote = () => {
    const { note } = useContext(Notecontextobj);
    const {register,handleSubmit,formState:{errors}}=useForm();
    const navigate=useNavigate();
    const updateNote=async(e)=>{
        const noteId=note._id;
        try {
           const res= await axios.put(`${import.meta.env.VITE_API_URL}/api/note/${noteId}`,
            {title:e.title,
            content:e.content,
            tags:e.tags.split(",").map((tag)=>tag.trim()),
            pinned:e.pinned,
            archived:e.archived,
            },{withCredentials:true});
            console.log(res.data.note);
            navigate("/")
        } catch (error) {
            console.log(error.response.data.message);
        }
    }
  return (
<div className="flex justify-center items-center min-h-screen ">
  <form 
    onSubmit={handleSubmit(updateNote)} 
    className=" shadow-md rounded-lg p-6 w-full max-w-md space-y-4"
  >
    {/* Title */}
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
      <input 
        {...register("title",{required:"title is required"})}
        className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      {errors.title && (
        <span className="text-red-500 text-sm">{errors.title.message}</span>
      )}
    </div>

    {/* Content */}
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
      <textarea {...register("content",{required:"content is required"})}
        className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
    </div>

    {/* Tags */}
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Tags</label>
      <input  {...register("tags",{required:"tags are required"})}
        className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
    </div>
    {/* Pinned */}
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Pinned</label>
      <select 
        {...register("pinned")}
        className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="false">Not pinned</option>
        <option value="true">Pinned</option>
      </select>
    </div>
    {/* Archived */}
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Archived</label>
      <select 
        {...register("archived")}
        className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="false">Unarchived</option>
        <option value="true">Archived</option>
      </select>
    </div>
    {/* Submit Button */}
    <button 
      type="submit" 
      className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
    >
      Update
    </button>
  </form>
</div>

  )
}

export default Updatenote
import React from 'react'
import {useForm} from "react-hook-form"
import axios from "axios"
import { useNavigate } from 'react-router-dom'
const Newnote = () => {
  const {register,handleSubmit,formState:{errors}}=useForm();
  const navigate=useNavigate();
  const handledata=async(data)=>{
    try{
 await axios.post("http://localhost:3000/api/note",{
  title:data.title,
  content:data.content,
 tags:data.tags.split(",").map((tag)=>tag.trim()),
  pinned:data.pinned,
  archived:data.archived,
},{withCredentials:true})
navigate("/")
console.log(data.pinned);
    }
    catch(err){
     alert(err.response.data.message)
     navigate("/login")
    }
  }
  return (
  <div className="flex justify-center items-center min-h-screen">
  <form
    onSubmit={handleSubmit(handledata)}
    className=" shadow-lg rounded-xl p-10 w-full max-w-2xl space-y-6"
  >
    <input
      {...register("title", { required: "Title is required" })}
      placeholder="Enter title"
      className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
    {errors.title&&<p className='text-red-500'>{errors.title.message}</p>}
    <textarea
      {...register("content")}
      placeholder="Enter your content"
      className="w-full border border-gray-300 rounded-md p-7 h-24 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
    <input
      {...register("tags")}
      placeholder="Enter tags"
      className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />

    <select
      {...register("pinned")}
      className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      <option value="false">Not pinned</option>
      <option value="true">Pinned</option>
    </select>
    <select
      {...register("archived")}
      className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      <option value="false">Unarchived</option>
      <option value="true">Archived</option>
    </select>
    {/* Submit Button */}
    <button
      type="submit"
      className="w-full bg-blue-600 text-white font-semibold py-2 rounded-md hover:bg-blue-700 transition"
    >
     Add Note
    </button>
  </form>
</div>

  )
}
export default Newnote;
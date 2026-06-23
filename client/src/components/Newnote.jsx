import React from 'react'
import { useForm } from 'react-hook-form';
import axiosInstance from '../lib/axiosInstance';
const Newnote = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const handledata = (data) => {
   await axiosInstance.post('/notes',{title:data.title,content:data.content,tags:data.tags,pinned:data.pinned,archived:data.archived},{withCredentials:true});
  };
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
import { useForm } from 'react-hook-form'
import { useContext,useState } from 'react';
import { Userinfo } from '../Context/AuthContext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
const Updateprofile = () => {
    const {register,handleSubmit,formState:{errors}}=useForm();
    const {user}=useContext(Userinfo);
    const navigate=useNavigate();
    const [userimage,setUserImage]=useState(null);
    const handleUpdate= async(para)=>{
      try {
        console.log(para.username);
        const formdata=new FormData();
        formdata.append("username",para.username)
        formdata.append("email",para.email)
        formdata.append("password",para.password)
         if(userimage){
          formdata.append("upload_img",userimage)
         }
        const res=await axios.put(`${import.meta.env.VITE_API_URL}/api/user`,formdata,{withCredentials:true});
        console.log(res.data.message);
        navigate("/")
      } catch (error) {
        console.log(error);
      }
    }
  return (
  <div className="flex justify-center items-center p-6">
  <form onSubmit={handleSubmit(handleUpdate)} className="w-full max-w-md space-y-4">
    <div>
      <label htmlFor="username" className="block text-sm font-medium text-gray-700"> Name:
      </label>
      <input defaultValue={user?.username}{...register("username",{required:"username is required"})}id="username"
        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 
        focus:ring focus:ring-blue-200 focus:ring-opacity-50"/>
        {errors?.username&&<span className='text-red-500 text-sm'>{errors.username.message}</span>}
    </div>
    <div>
      <label htmlFor="emailId" className="block text-sm font-medium text-gray-700">
        Email:
      </label>
      <input defaultValue={user?.email} {...register("email",{required:"email is required"})}id="emailId"
        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 
        focus:ring focus:ring-blue-200 focus:ring-opacity-50"/>
        {errors?.email&&<span  className='text-red-500 text-sm'>{errors.email.message}</span>}
    </div>
    <div>
      <label htmlFor="password" className="block text-sm font-medium text-gray-700">
        Password:
      </label>
      <input {...register("password",{required:"password is required"})}id="password"placeholder='password is requied' type="password"
        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500
         focus:ring focus:ring-blue-200 focus:ring-opacity-50"/>
         {errors.password&&<span className='text-red-500 text-sm'>{errors.password.message}</span>}
    </div>
    <span>for profile image</span>
    <input onChange={(e)=>setUserImage(e.target.files[0])} name='upload_img' type='file'
   className=" text-sm border border-gray-300 rounded-md px-3 py-2 cursor-pointer 
   focus:outline-none focus:ring-2 focus:ring-blue-500"/>
    <button type="submit" className="w-full rounded-md border border-blue-500 text-blue-600 font-semibold 
    px-4 py-2 hover:bg-blue-50 transition">
      Update
    </button>
  </form>
  
</div>
  )
}
export default Updateprofile;
import {useContext, useState}from 'react'
import { useForm } from 'react-hook-form'
import { Link,useNavigate } from 'react-router-dom';
import axios from "axios"
import { Userinfo } from '../Context/AuthContext';
const Login = () => {
    const {register,handleSubmit,formState:{errors}}=useForm();
    const [usererror,seterror]=useState(null);
    const navigate=useNavigate();
    const {setuser}=useContext(Userinfo);
    const handleData=async(e)=>{
      const {username,password}=e;
      try{
      const res= await axios.post(`${import.meta.env.VITE_API_URL}/api/user/login`,{username,password},{withCredentials:true});
      localStorage.setItem("token", res.data.token);
      setuser(res.data.userdata);
      navigate("/")
      }
      catch(error){
       console.log(error.response.data.message);
       seterror(error.response.data.message);
      }
    }
  return (
  <div className="flex justify-center items-center min-h-screen ">
  <div className=" shadow-md rounded-lg p-8 w-full max-w-sm">
    {usererror&&<div>
      <p className="mb-4 text-red-600 font-semibold text-center">{usererror}</p>
      </div>}
    <form onSubmit={handleSubmit(handleData)}>
    {/* Username */}
    <div className="mb-4">
      <input
        {...register("username", { required: "name required" })}
        type="text"
        placeholder="Username"
        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-transparent"
      />
      {errors?.username && (
        <span className="text-red-500 text-sm mt-1 block">
          {errors.username.message}
        </span>
      )}
    </div>
    {/* Password */}
    <div className="mb-6">
      <input
        {...register("password", { required: "password required" })}
        type="password"
        placeholder="Password"
        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-transparent"
      />
      {errors?.password && (
        <span className="text-red-500 text-sm mt-1 block">
          {errors.password.message}
        </span>
      )}
    </div>
    <button  className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
       type='submit'>Login</button>
</form>
    {/* Link */}
    <div className="text-center">
      <Link
        to="/register"
        className="text-blue-600 hover:text-blue-800 text-sm font-medium"
      >
        You don’t have an account?
      </Link>
    </div>
  </div>
</div>

  )
}

export default Login;
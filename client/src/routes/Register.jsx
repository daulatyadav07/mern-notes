import { useForm } from 'react-hook-form';
import axios from "axios";
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
const Register = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [uploadimg, setUploadImg] = useState(null);
 const navigate=useNavigate();
  const handleRegister = async (data) => {
    try {
      const formdata = new FormData();
      // append text fields
      formdata.append("username", data.username);
      formdata.append("email", data.email);
      formdata.append("password", data.password);
      // append file if selected
      if (uploadimg) {
        formdata.append("upload_img", uploadimg);
      }
      await axios.post(`${import.meta.env.VITE_API_URL}/api/user`, formdata);
      console.log("Data sent successfully");
      navigate("/login")
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <form onSubmit={handleSubmit(handleRegister)} className="shadow-md rounded-lg p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-white">Register</h2>

        {/* Username */}
        <div className="mb-4">
          <input
            {...register("username", { required: "username is required" })}
            type="text"
            placeholder="Username"
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.username && (
            <span className="text-red-500 text-sm mt-1 block">
              {errors.username.message}
            </span>
          )}
        </div>
        {/* Email */}
        <div className="mb-4">
          <input
            {...register("email", { required: "email is required" })}
            type="email"
            placeholder="Email"
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.email && (
            <span className="text-red-500 text-sm mt-1 block">
              {errors.email.message}
            </span>
          )}
        </div>
        {/* Password */}
        <div className="mb-6">
          <input
            {...register("password", { required: "password is required" })}
            type="password"
            placeholder="Password"
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.password && (
            <span className="text-red-500 text-sm mt-1 block">
              {errors.password.message}
            </span>
          )}
        </div>
        <span>for profile Image:-</span>
         {/* File Upload */}
      <input type="file"name="upload_img"onChange={(e) => setUploadImg(e.target.files[0])}/>
        {/* Submit Button */}
        <button type="submit"className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
          Sign Up
        </button>
      </form>
     
    </div>
  );
};
export default Register;

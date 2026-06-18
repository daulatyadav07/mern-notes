import { useContext} from 'react'
import { useNavigate } from 'react-router-dom'
import { Userinfo } from '../Context/AuthContext'
const UserProfile = () => {
  const navigate=useNavigate();
  const {user}=useContext(Userinfo);
  const handleUpdate=()=>{
   navigate("/updateprofile")
  }
  return ( 
  <div className="flex items-center justify-center min-h-screen">
   <div className="shadow-lg rounded-xl p-8 w-full max-w-md space-y-6"> 
      {/* Profile Image */}
  <div className="flex justify-center">
  <img src={user?.userProfileImage || "noavtar.webp"} alt="Profile" 
  className="w-32 h-32 rounded-full border-4 border-blue-500 object-cover" /> 
  </div> 
  {/* Name */} 
  <div className="flex items-center space-x-2">
  <label className="text-sm font-semibold ">Name:</label> 
   <span className="font-medium">{user?.username}</span>
  </div>
     {/* Email */}
  <div className="flex items-center space-x-2">
  <label className="text-sm font-semibold ">Email:</label> 
   <span className="font-medium">{user?.email}</span> 
   </div>
    {/* Update Button */}
    <div className="flex justify-center">
    <button onClick={handleUpdate} 
    className="px-6 py-2 text-white bg-blue-600 rounded-lg shadow hover:bg-blue-700 focus:outline-none 
    focus:ring-2 focus:ring-blue-400 transition duration-300" >
    Update Profile </button> 
    </div> 
    </div> 
    </div> 
    );
}
export default UserProfile;
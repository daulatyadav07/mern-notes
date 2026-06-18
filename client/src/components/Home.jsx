import { useState,useEffect } from 'react'
import Card from './Card'
import { useNavigate,Link } from 'react-router-dom'
import axios from 'axios'
import { useContext } from 'react'
import { Notecontextobj } from '../Context/NoteCcontext.jsx'
const Home = () => {
  const navigate=useNavigate();
  const {notedata,setnotedata}=useContext(Notecontextobj);
  const getNotes=async()=>{
    try {
      const res=await axios.get("http://localhost:3000/api/note",{withCredentials:true});
    setnotedata(res.data.activenotes)
    } catch (error) {
      console.log(error.response.data.message);
    }
  }
useEffect(()=>{getNotes()},[]);
return(
 <div className="flex flex-col items-center mt-10">
  <h1 className="text-2xl font-bold mb-4">Active Notes</h1>
  <button onClick={() => navigate("/newNote")}
    className="bg-blue-500 hover:bg-blue-700 text-white px-4 py-2 font-bold rounded mb-3">
    Create New Note
  </button>
  <Link to="/archived"
    className="text-blue-600 hover:underline mb-6">
    View Archived Notes →
  </Link>
  <div className="flex flex-wrap gap-6 justify-center p-6">
    {notedata.map((e, index) => (
      <Card key={index} item={e} />
    ))}
  </div>
</div>
)
}
export default Home;
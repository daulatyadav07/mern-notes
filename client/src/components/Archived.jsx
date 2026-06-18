import { useEffect, useState } from 'react'
import Card from './Card'
import axios from 'axios';
const Archived = () => {
  const [archivedNote, setArchived] = useState([]);
  const getArchived=async()=>{
    try {
      const res=await axios.get("http://localhost:3000/api/note",{withCredentials:true });
      setArchived(res.data.Archived);
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    }
  };
  useEffect(() => {
    getArchived();
  }, []);
  return (
    <div className="min-h-screen  flex flex-col items-center p-6">
      {/* Page Heading */}
      <h1 className="text-2xl font-bold mb-6">Archived Notes</h1>
      {/* Notes Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
        {archivedNote?.length > 0 ? (
          archivedNote.map((e, index) => (
            <Card key={index} item={e}
              className="bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition-shadow duration-300"/>
          ))
        ):(<p className="col-span-full text-center"> No archived notes available</p>
        )}
      </div>
    </div>
  );
};
export default Archived;

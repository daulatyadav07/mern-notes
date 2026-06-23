import React, { useContext } from 'react';
import { Notecontextobj } from '../Context/NoteCcontext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
export const Note = () => {
  const { note,setnote } = useContext(Notecontextobj);
  if (!note || !note.title) {
    return <p className="text-gray-500 text-center">No note selected</p>;
  }
  const navigate=useNavigate();
  const handleEdit=()=>{
    try {
      console.log(note._id);
      navigate("/updatenote")
    } catch (error) {
      console.log(error);
    }
  }
  const deleteNote=async()=>{
    try {
      const noteId=note._id;
      await axios.delete(`${import.meta.env.VITE_API_URL}/api/note/${noteId}`,{withCredentials:true});
      navigate("/")
    } catch (error) {
      console.log(error.response.data.message);
    }
  }
  const handlePin=()=>{
    try{
    const noteId=note._id;
    axios.put(`${import.meta.env.VITE_API_URL}/api/note/${noteId}`,{pinned:!note.pinned},{withCredentials:true});
    setnote({...note,pinned:!note.pinned})
    }
    catch(err){
      console.log(err.response.data.message);
    }
  }
  return (
  <div className="flex justify-center items-center min-h-screen ">
    <div
      className="
        p-8 max-w-xl w-full rounded-xl 
        shadow-lg  border border-gray-700
        transition-transform duration-300 ease-in-out
        hover:scale-105 hover:shadow-2xl hover:border-blue-500">
      
      {/* Title */}
      <h1 className="text-4xl font-extrabold mb-6 text-center text-blue-400">
        {note.title}
      </h1>
      
      {/* Content */}
      <div className="mb-6 whitespace-pre-wrap text-gray-200 text-lg leading-relaxed">
        {note.content}
      </div>
      
      {/* Tags */}
      <div className="mb-6 flex flex-wrap justify-center gap-3">
        {note.tags?.map((e, index) => (
          <span key={index}
            className="inline-block bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full font-medium shadow-sm">
            #{e}
          </span>
        ))}
      </div>
      {/* Pin Button */}
      <div className="text-center mb-6">
        {note.pinned ? (
          <button
            className="px-5 py-2 border border-yellow-400 text-yellow-500 font-semibold rounded-lg hover:bg-yellow-500 hover:text-white transition"
            onClick={handlePin}>
            📌 Unpin
          </button>
        ) : (
          <button
            className="px-5 py-2 border border-yellow-400 text-yellow-500 font-semibold rounded-lg hover:bg-yellow-500 hover:text-white transition"
            onClick={handlePin}>
            📌 Pin
          </button>
        )}
      </div>
      <div className="flex justify-center gap-4">
        <button
          className="bg-blue-600 text-white hover:bg-blue-700 px-4 py-2 rounded-lg shadow-md transition"
          onClick={handleEdit}>
          ✏️ Edit
        </button>
        <button
          className="bg-red-600 text-white hover:bg-red-700 px-4 py-2 rounded-lg shadow-md transition"
          onClick={deleteNote}>
          🗑️ Delete
        </button>
      </div>
    </div>
  </div>
);
};
export default Note;

import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Notecontextobj } from "../Context/NoteCcontext";
const Card = ({ item }) => {
  const navigate = useNavigate();
  const { setnote } = useContext(Notecontextobj);
  const openNote = () => {
    setnote(item);
    navigate("/note");
  };
  return (
    <div
      className="
        card bg-base-100 w-96 shadow-sm cursor-pointer
        border border-gray-200
        hover:border-blue-500
        hover:shadow-lg
        hover:scale-105
        transition-transform duration-200 ease-in-out
      "
    >
      <div className="card-body" onClick={openNote}>
        <h2 className="card-title flex justify-between" >
          {item.title}
          {item.pinned && <span>📌</span>}
        </h2>
        <p className="text-sm text-gray-600">
          {item.content.substring(0,70)}...
        </p>
        <div className="flex flex-wrap gap-2 mt-2">
          {item.tags.map((e,index)=>(<span key={index} className="badge badge-outline">{e}</span>))}
        </div>
        <div className="flex justify-between text-xs text-gray-400 mt-2">
          <span>{ new Date(item.createdAt).toLocaleDateString()}</span>
         <div className="flex gap-x-4">
</div>
          <span>⋮</span>
        </div>
      </div>
    </div>
  );
};

export default Card;

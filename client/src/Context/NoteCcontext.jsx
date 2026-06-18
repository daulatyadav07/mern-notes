import React, { createContext, useState } from 'react'
export const Notecontextobj=createContext();
const NoteCcontext = ({children}) => {
const [note,setnote]=useState({});
const [notedata,setnotedata]=useState([]);
  return (
   <>
  <Notecontextobj.Provider value={{note,setnote,notedata,setnotedata}}>
    {children}
  </Notecontextobj.Provider>
   </>
  )
}
export default NoteCcontext;
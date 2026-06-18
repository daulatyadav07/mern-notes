import React, { useState,useEffect,createContext } from 'react'
export const Userinfo=createContext();
import axios from 'axios';
const AuthContext = ({children}) => {
const [user,setuser]=useState();
const getuserdata= async()=>{
      try{
       const res=await axios.get("http://localhost:3000/api/user",{withCredentials:true});
       console.log(res.data.user);
       setuser(res.data.user)
      }
      catch(err){
    console.log(err.response.data.message);
      }
    }
    useEffect(()=>{getuserdata()},[]);
  return (
    <Userinfo.Provider value={{user,setuser}}>
    {children}
    </Userinfo.Provider>
  )
}
export default AuthContext;
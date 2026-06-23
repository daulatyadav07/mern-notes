import React, { useState,useEffect,createContext } from 'react'
export const Userinfo=createContext();
import axiosInstance from '../lib/axiosInstance';
import axios from 'axios';
const AuthContext = ({children}) => {
const [user,setuser]=useState();
const getuserdata= async()=>{
      try{
       const res=await axiosInstance.get(`/api/user`);
       console.log(res.data.user);
       setuser(res.data.user)
      }
      catch(err){
    console.log(err.response?.data?.message);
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
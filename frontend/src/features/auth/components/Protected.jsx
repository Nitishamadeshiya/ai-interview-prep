import {useAuth} from '../hooks/useAuth.js';
import React from 'react';
 import { Navigate } from 'react-router-dom';
 const Protected=({children})=>{
    const {user,loading}=useAuth();
    

    if(loading){
        return <div>Loading...</div>;
    }
    if(!user){
       return <Navigate to={"/login"}/>;
    }
    return children;

 }
 export default Protected;
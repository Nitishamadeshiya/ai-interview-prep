import { useContext, useEffect} from "react";
import { AuthContext } from "../auth.context";
import {login, register,logout,getMe} from '../services/auth.api';

export const useAuth=()=>{
    const context=useContext(AuthContext);
    const {user,setUser,loading,setLoading}=context;
    
    const handleLogin=async({email,password})=>{
        setLoading(true);
        try{
            await login({email,password});
            const data=await getMe();
            setUser(data.user);
        }catch(error){
            console.error('Login failed:', error);
            throw error;
        }finally{
            setLoading(false);
        }
    }

    const handleRegister=async({email,password,name})=>{
        setLoading(true);
        try{
            await register({email,password,name});
            // Register should not create a logged-in session.
            setUser(null);
        }catch(error){
            console.error('Register failed:', error);
            throw error;
        }finally{
            setLoading(false);
        }
    }

    const handleLogout=async()=>{
        setLoading(true);
        try{
            await logout();
            setUser(null);
        }catch(error){
            console.error('Logout failed:', error);
            throw error;
        }finally{
            setLoading(false);
        }
    }

    const handleGetMe=async()=>{
        setLoading(true);
        try{
            const data=await getMe();
            setUser(data.user);
        }catch(error){
            console.error('Get me failed:', error);
            throw error;
        }finally{
            setLoading(false);
        }
    }
useEffect(()=>{
    const checkUser = async () => {
        try {
            const data=await getMe();
            setUser(data.user);
        } catch (error) {
            // No active session on first load is expected.
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    checkUser();
}, []);
    return {user,setUser,loading,setLoading,handleLogin,handleRegister,handleLogout,handleGetMe};
}

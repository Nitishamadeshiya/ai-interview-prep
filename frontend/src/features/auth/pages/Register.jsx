import React from "react";
import '../auth.form.scss';
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth.js";
function Register(){
    const {loading, handleRegister}=useAuth();
const navigate=useNavigate();
    const [name,setName]=useState('');
    const [email,setEmail]=React.useState('');
    const [password,setPassword]=React.useState('');

    const handleSubmit=async (e)=>{
        e.preventDefault();
        // Handle registration logic here
        await handleRegister({name,email,password});
        navigate('/login');
    };

    return(
        <div className="auth-page">
            <section className="auth-card">
            <h2>Register</h2>
            <form className="auth-form" onSubmit={handleSubmit}>
                <div className="auth-field">
                    <label htmlFor="name">Name</label>
                    <input onChange={(e)=>setName(e.target.value)} type="text" id="name" placeholder="Your full name" />
                </div>
                <div className="auth-field">
                    <label htmlFor="email">Email</label>
                    <input onChange={(e)=>setEmail(e.target.value)} type="email" id="email" placeholder="name@example.com" />
                </div>
                <div className="auth-field">
                    <label htmlFor="password">Password</label>
                    <input onChange={(e)=>setPassword(e.target.value)} type="password" id="password" placeholder="Create a password" />
                </div>
                <button className="auth-button" type="submit" disabled={loading}>
                    {loading ? "Registering..." : "Register"}
                </button>
            </form>
            <p>Already have an account? <Link to="/login">Login</Link></p>
            </section>
        </div>
    );
}

export default Register;
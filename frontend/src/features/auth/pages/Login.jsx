import React from "react";
import {useState} from "react";
import '../auth.form.scss';
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";
const Login=()=>{
        const {loading, handleLogin}=useAuth();
        const navigate=useNavigate();

        const [email,setEmail]=React.useState('');
        const [password,setPassword]=React.useState('');

        if(loading){
            return <div className="auth-page"><p>Loading...</p></div>;
        }
    return(
        <div className="auth-page">
            <section className="auth-card">
            <h2>Login</h2>
            <form className="auth-form" onSubmit={async (e)=>{
                e.preventDefault();
                await handleLogin({email,password});
                navigate('/');
            }}>
                <div className="auth-field">
                    <label htmlFor="email">Email</label>
                    <input onChange={(e)=>setEmail(e.target.value)} type="email" id="email" placeholder="name@example.com" />
                </div>
                <div className="auth-field">
                    <label htmlFor="password">Password</label>
                    <input onChange={(e)=>setPassword(e.target.value)} type="password" id="password" placeholder="Enter your password" />
                </div>
                <button className="auth-button" type="submit" disabled={loading}>
                    {loading ? "Logging in..." : "Login"}
                    </button>
            </form>
            <p>Don't have an account? <Link to="/register">Register</Link></p>
            </section>
        </div>
    );
};

export default Login;
const userModel=require('../models/user.model');
const bcrypt=require('bcryptjs');
const jwt = require('jsonwebtoken');
const blacklistModel=require('../models/blacklist.model');






async function registerUser(req,res){
    try{
        const {name,email,password}=req.body;
        console.log('Register request received:', {name,email,password:'***'});
        
        if(!name || !email || !password){
            console.log('Missing fields', {name, email, password});
            return res.status(400).json({message:'All fields are required'});
        }
        
        const existingUser=await userModel.findOne({email});
        if(existingUser){
            console.log('User already exists:', email);
            return res.status(400).json({message:'Email already exists'});
        }
        
        const hashedPassword=await bcrypt.hash(password,12);
        console.log('Password hashed successfully');

        const newUser=await userModel.create({name,email,password:hashedPassword});
        console.log('User saved to database:', newUser);

        const safeUser = {
            _id: newUser._id,
            name: newUser.name,
            email: newUser.email,
        };

        res.status(201).json({message:'User registered successfully',user:safeUser});
    }catch(error){
        console.error('Registration error:', error);
        res.status(500).json({message:'Registration failed', error: error.message});
    }
}

async function loginUser(req,res){
    const {email,password}=req.body;
    if(!email || !password){
        return res.status(400).json({message:'All fields are required'});
    }
    const user=await userModel.findOne({email});
    if(!user){
        return res.status(400).json({message:'Invalid credentials'});
    }
    const isMatch=await bcrypt.compare(password,user.password);
    if(!isMatch){
        return res.status(400).json({message:'Invalid credentials'});
    }
    const token=jwt.sign({userId:user._id},process.env.jwt_secret,{expiresIn:'1d'});

    res.cookie("token", token, {
        httpOnly: true,
        sameSite: 'lax',
    });

    const safeUser = {
        _id: user._id,
        name: user.name,
        email: user.email,
    };

    res.status(200).json({message:'User logged in successfully',user:safeUser,token});
}

async function logoutUser(req,res){
    const token=req.cookies.token;
    if(!token){
        return res.status(400).json({message:'No token found'});
    }
    await blacklistModel.create({token});
    res.clearCookie("token");
    res.status(200).json({message:'User logged out successfully'});
}

async function getMe(req,res){
    const userId=req.user.userId;
    const user=await userModel.findById(userId).select('-password');
    if(!user){
        return res.status(404).json({message:'User not found'});
    }
    res.status(200).json({message:'User found',user});
}
module.exports={registerUser,loginUser,logoutUser,getMe};
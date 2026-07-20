const jwt=require('jsonwebtoken');
const blacklistModel=require('../models/blacklist.model');
async function authMiddleware(req,res,next){
    const token=req.cookies.token;
    if(!token){
        return res.status(401).json({message:'No token found'});
    }
    const blacklisted=await blacklistModel.findOne({token});
    if(blacklisted){
        return res.status(401).json({message:'Token is blacklisted'});
    }
    jwt.verify(token,process.env.jwt_secret,(err,decoded)=>{
        if(err){
            return res.status(401).json({message:'Invalid token'});
        }
        req.user=decoded;
        next();
    });
}
module.exports={authMiddleware};
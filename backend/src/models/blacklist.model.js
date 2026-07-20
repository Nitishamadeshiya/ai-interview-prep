const mongoose=require('mongoose');
//what is blacklisting -> when we want to invalidate a token before its expiry time, we can add it to the blacklist collection in the database. So, whenever a user tries to access a protected route with a token, we can check if the token is present in the blacklist collection. If it is present, we can deny access to the protected route.



const blacklistSchema=new mongoose.Schema({
    token:{
        type:String,
        required:[true,'Token is required']
    }}
    ,{
        timestamps:true
    }
);
const blacklistModel=mongoose.model('Blacklist',blacklistSchema);
module.exports=blacklistModel;
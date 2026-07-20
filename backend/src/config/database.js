const mongoose=require('mongoose');



async function connectToDB(){
    try{
        console.log('Attempting to connect to MongoDB...');
        console.log('MONGO_URI:', process.env.MONGO_URI ? 'Set ✓' : 'NOT SET ✗');
        
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✓ Connected to MongoDB successfully');
    }catch(error){
        console.error('✗ MongoDB connection error:', error.message);
        throw error;
    }
}

module.exports=connectToDB;
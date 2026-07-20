require('dotenv').config();
const app=require('./src/app');
const connectToDB=require('./src/config/database');
// const {resume, selfdescription, jobdescription}=require('./src/services/temp');
// const {generateInterviewReport}=require('./src/services/ai.service');
async function startServer(){
    try{
        await connectToDB();
        app.listen(3000,()=>{
            console.log('Server is running at http://localhost:3000');
        });
    }catch(error){
        console.error('Failed to start server:',error.message);
        process.exit(1);
    }
}

startServer();
// generateInterviewReport({resume,selfdescription,jobdescription}).catch((error)=>{
//     console.error('Failed to generate interview report:', error.message);
// });
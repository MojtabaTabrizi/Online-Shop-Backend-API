const express=require('express');
const dotenv=require('dotenv');
const connectDB=require('./config/db');
const morgan=require('morgan');
const users=require('./routes/users');

dotenv.config({path:'./config/config.env'});
connectDB();
const app=express();
app.use(express.json());
if(process.env.NODE_ENV==='development'){
    app.use(morgan('dev'));
}
app.use('/api/v1/users',users);
const PORT=process.env.PORT||3000;
const server = app.listen(PORT,console.log(`server running mode ${process.env.NODE_ENV} on port ${PORT}`));
process.on('unhandledRejection' , (err,Promise)=>{
    console.log(`Error: ${err.message}`);
    server.close(()=>process.exit(1));
});


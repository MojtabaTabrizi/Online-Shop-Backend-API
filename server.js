const express=require('express');
const dotenv=require('dotenv');
const connectDB=require('./config/db');
//
const morgan=require('morgan');
const users=require('./routes/users');
const auth = require("./routes/auth");
const store = require('./routes/store');
const cookieParser=require('cookie-parser');
const colors=require('colors');
const errorHandler=require('./middleware/error');

dotenv.config({path:'./config/config.env'});
connectDB();
const app=express();

// Body Parser
app.use(express.json());

//Cookie Parser
app.use(cookieParser());

// dev logging middleware
if(process.env.NODE_ENV==='development'){
    app.use(morgan('dev'));
}

//
app.use('/api/v1/users',users);
app.use('/api/v1/auth',auth);
app.use('/api/v1/store', store);

app.use(errorHandler);

const PORT=process.env.PORT||3000;

const user=require('./models/user');

const server = app.listen(PORT,console.log(`server running mode ${process.env.NODE_ENV} on port ${PORT}`.blue));
process.on('unhandledRejection' , (err,Promise)=>{
    console.log(`Error: ${err.message}`);
    server.close(()=>process.exit(1));
});

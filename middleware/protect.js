const jwt=require('jsonwebtoken');
const asyncHandler=require('./async');
const ErrorResponse=require('../utils/errorResponse');
const user=require('../models/user');

const protect = asyncHandler( async (req,res,next)=>{
    let token;
    if(req.headers.authorization && req.headers.authorization.startsWith('Bearer')){
        token=req.headers.authorization.split(' ')[1];
    }
    if(!token){
        return next(new ErrorResponse('not authorized', 401));
    }
    try{
        const decoded=jwt.verify(token , process.env.JWT_SECRET);
        const currentUser=await user.findById(decoded.id);
        if(!currentUser){
            return next(new ErrorResponse('user no longer exists',401));
        }
        req.user={
            id:currentUser._id};
            next();
        }
        catch(err){
            return next(new ErrorResponse('token is invalid', 401));
        }
});

module.exports={protect};
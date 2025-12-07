const jwt=require('jsonwebtoken');
const asyncHandler=require('./async');
const ErrorResponse=require('../utils/errorResponse');
const user=require('../models/user');

// protect routes
const protect = asyncHandler( async (req,res,next)=>{
    let token;
    if(req.headers.authorization && req.headers.authorization.startsWith('Bearer')){
        token=req.headers.authorization.split(' ')[1];
    }

    //else if(req.cookies.token){
    //    token = req.cookies.token;
    //}

    if(!token){
        return next(new ErrorResponse('not authorized to access this route', 401));
    }
    try{
        const decoded=jwt.verify(token , process.env.JWT_SECRET);
        const currentUser=await user.findById(decoded.id);
        if(!currentUser){
            return next(new ErrorResponse('user no longer exists',401));
        }
        req.user=currentUser;
            next();
    } catch(err){
            return next(new ErrorResponse('token is invalid', 401));
    }
});

// grant access to specific roles
const authorize=(...roles)=>{
    return(req,res,next)=>{
        if(!roles.includes(req.user.role)){
            return next(new ErrorResponse(`user role ${req.user.role} is not authorized to access this route` , 403));
        }
        next();
    }
}

module.exports={protect , authorize};
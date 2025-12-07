const user = require('../models/user');
const asyncHandler=require('../middleware/async');
const errorResponse=require('../utils/errorResponse');

//Users:Customer
module.exports.updateUserProfile = asyncHandler( async (req,res,next)=>{

    const user_acc = await user.findByIdAndUpdate(req.params.id , req.body,{
    new:true,
    runValidators:true
    });

    if(!user_acc){
        return next (new errorResponse(`user not found with id ${req.params.id}` , 404));   
    }

    res.status(200).json({success:true,data:user_acc});
});

module.exports.deleteUserAccount = asyncHandler ( async (req,res,next)=>{ 
    
    const user_acc = await user.findByIdAndDelete(req.params.id);

        if(!user_acc){
        return next (new errorResponse(`user not found with id ${req.params.id}` , 404));
        }

        res.status(200).json({success:true,data:{}})
});

//Users:Manager

module.exports.getAllUsers = asyncHandler( async(req,res,next)=>{
    
    const users = await user.find();

    res.status(200).json({successs:true,count:users.length,data:users});

});

module.exports.getUserByID = asyncHandler (async (req,res,next)=>{
   
    const user_acc=await user.findById(req.params.id);

    if(!user_acc){
        return next (new errorResponse(`user not found with id ${req.params.id}` , 404));
    }

    res.status(200).json({successs:true , data:user_acc});
  
});


// 
module.exports.createUser = asyncHandler( async (req,res,next)=>{
   
    const user_acc=await user.create(req.body);

    res.status(201).json({
        success:true,
        data: user_acc
    });
});




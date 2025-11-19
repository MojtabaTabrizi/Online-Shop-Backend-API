const user = require('../models/user');
const errorResponse=require('../utils/errorResponse');

//Users:Customer
module.exports.updateUserProfile = async (req,res,next)=>{
    try {
        const user_acc=await user.findByIdAndUpdate(req.params.id , req.body,{
        new:true,
        runValidators:true
        });
        if(!user_acc){
            return next (new errorResponse(`user not found with id ${req.params.id}` , 404));   
        }
        res.status(200).json({success:true,data:user_acc});

    } catch (error) {
        next (error);
    }
};

module.exports.deleteUserAccount =async (req,res,next)=>{ 
    try {
        const user_acc =await user.findByIdAndDelete(req.params.id);
         if(!user_acc){
            return next (new errorResponse(`user not found with id ${req.params.id}` , 404));
         }
         res.status(200).json({success:true,data:{}})

    } catch (error) {
        next (error);
    }  
    
};

//Users:Manager

module.exports.getAllUsers = async(req,res,next)=>{
    try {
        const users=await user.find();
        res.status(200).json({successs:true,data:users});
    } catch (error) {
        next (error);
    }
};

module.exports.getUserByID = async (req,res,next)=>{
   try {
        const user_acc=await user.findById(req.params.id);
        if(!user_acc){
            return next (new errorResponse(`user not found with id ${req.params.id}` , 404));
        }
        res.status(200).json({successs:true , data:user_acc});
   } catch (error) {
        next (error);
   }
};


// 
exports.createUser =async (req,res,next)=>{
    try {
        const user_acc=await user.create(req.body);

        res.status(201).json({
            success:true,
            data: user_acc
        });
        
    } catch (error) {
        next (error);
    }
    
};




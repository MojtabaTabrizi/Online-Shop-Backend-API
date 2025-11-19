const user = require('../models/user');

//Users:Customer
module.exports.updateUserProfile = async (req,res,next)=>{
    try {
        const user_acc=await user.findByIdAndUpdate(req.params.id , req.body,{
        new:true,
        runValidators:true
        });
        if(!user){
            return res.status(404).json({success:false});   
        }
        res.status(200).json({success:true,data:user_acc});

    } catch (error) {
        res.status(400).json({success:false});
    }
};

module.exports.deleteUserAccount =async (req,res,next)=>{ 
    try {
        const user_acc =await user.findByIdAndDelete(req.params.id);
         if(!user_acc){
            res.status(404).json({success:false});
         }
         res.status(200).json({success:true,data:{}})

    } catch (error) {
        res.status(400).json({success:false});
    }  
    
};

//Users:Manager

module.exports.getAllUsers = async(req,res,next)=>{
    try {
        const users=await user.find();
        res.status(200).json({successs:true,data:users});
    } catch (error) {
        res.status(400).json({successs:false});
    }
};

module.exports.getUserByID = async (req,res,next)=>{
   try {
        const user_acc=await user.findById(req.params.id);
        res.status(200).json({successs:true , data:user_acc});
   } catch (error) {
        user.status(400).json({successs:false});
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
        
    } catch (err) {
        res.status(400).json({success:false});
    }
    
};




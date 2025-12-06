const user=require('../models/user');
const ErrorResponse=require('../utils/errorResponse');
const asyncHandler=require('../middleware/async');


function generateOTP(){
    return Math.floor(100000 + Math.random() * 900000).toString();
}

function getOtpExpire(){
    return new Date(Date.now() +  3 * 60 * 1000 );
}

module.exports.loginUser= asyncHandler(async(req,res,next)=>{

    const { phone } = req.body;

    if (!phone) {
        return res.status(400).json({ message: 'Phone is required' });
    }

    // generate otp 
    const otp = generateOTP();
    console.log(otp);
    const otpExpire= getOtpExpire();
    let user_acc=await user.findOne({phone});

    if(user_acc){
        user_acc.otp=otp;
        user_acc.otpExpire=otpExpire;
        await user_acc.save();
        return res.status(200).json({
            message: `OTP ${otp} sent for login with otpexpire: ${otpExpire}`,
            phone
        });
    }   
    else {
        user_acc=await user.create({phone , otp , otpExpire});
        return res.status(200).json({
            message:`OTP ${otp} sent for register with otpexpire: ${otpExpire}`,
            phone
        });
    }   
        
});

module.exports.verifyOTP = async (req,res,next)=>{
    const {phone , otp} = req.body;
    if(!phone || !otp){
        return res.status(400).json({message: 'phone and otp are required'});
    }
    const user_acc=await user.findOne({phone});
    if(!user_acc){
        return res.status(400).json({message :'user not found'});
    }
    if(user_acc.otp!=otp){
        return res.status(400).json({message:'invalid otp'});
    }
    if(user_acc.otpExpire<new Date()){
        res.status(400).json({message:'otp expired'});
    }
    user_acc.otp=undefined;
    user_acc.otpExpire=undefined;
    await user_acc.save();
    const token = user_acc.getSignedJwtToken();

    res.status(200).json({
        success:true,
        message:'otp verified successfully',
        token,
        user: user_acc
    });
   
};

/*
module.exports.registerUser =asyncHandler(async (req,res,next)=>{
    const {phone} = req.body ;
    if (!phone ) {
        return res.status(400).json({ message: "Phone is required" });
    }
    const user_exist = await user.findOne({ phone });
    if (user_exist){
        
        return res.status(400).json({ message: "You are already registered" });
    }
    const user_acc =await user.create({phone});

    // create token 
    const token = user_acc.getSignedJwtToken();

    res.status(201).json({
        success:true,
        message: "User registered successfully",
        user_acc,
        token
    });
});

module.exports.sendOTP = asyncHandler( async (req,res,next)=>{
    
});
*/
module.exports.logoutUser = asyncHandler( async (req,res,next)=>{
    res.status(200).json({
        success:true,
        message:"logged out successfully"
    });
});

module.exports.completeRequiredProfileInfo= asyncHandler(async (req, res , next)=>{
    const userId= req.user.id;
    const { username , email , address}=req.body;
    if(!username || !email || !address){
        return next(new ErrorResponse('please complete all required fields',400));
    }

    const user_acc = await user.findById(userId);
    if(!user_acc){
        return next(new ErrorResponse('user not found', 401));
    }

    user_acc.userName=username;
    user_acc.email=email;
    user_acc.address=address;

    if(address){
        try {
            const loc = await geocoder.geocode(address);
            if(loc.length>0){
                user_acc.address=loc[0].formattedAddress;
                user_acc.city=loc[0].city;
                user_acc.street=loc[0].streetName ||loc[0].extra?.road;
            }
            
        } catch (error) {
            console.log('geocoding failed: ', error.message);
        }
    }

    user_acc.profile_completed=true;
    await user_acc.save();
    res.status(200).json({
        success:true,
        message:'profile completed successfully',
    user_acc
    });
});

module.exports.completeOptionalProfileInfo= asyncHandler(async (req, res , next)=>{
    
});
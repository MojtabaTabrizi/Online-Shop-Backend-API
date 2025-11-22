const user=require('../models/user');
const errorResponse=require('../utils/errorResponse');
const asyncHandler=require('../middleware/async');


function generateOTP(){
    return Math.floor(100000 + Math.random() * 900000).toString();
}

function getOtpExpire(){
    return new Date(Date.now() +  3 * 60 * 1000 );
}

module.exports.sendOTP= asyncHandler(async(req,res,next)=>{

    const { phone } = req.body;
    
    if (!phone) {
        return res.status(400).json({ message: "Phone is required" });
    }

    // generate otp 
    const otp = generateOTP();
    console.log(otp);
    const otpExpire= getOtpExpire();

    if(await user.exists({phone})){
        return res.status(200).json({
            message: `OTP ${otp} sent for login with otpexpire: ${otpExpire}`,
            phone
        });
    }   
    else {
        return res.status(200).json({
            message:`OTP ${otp} sent for register with otpexpire: ${otpExpire}`,
            phone
        });
    }   
        
});

module.exports.verifyOTP = async (req,res,next)=>{
   
};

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
    res.status(201).json({
        success:true,
        message: "User registered successfully",
        user_acc,
    });
});

module.exports.loginUser = async (req,res,next)=>{
    /*try {
        const { email, password } = req.body;

        const user = await User.findOne({ email }).select("+password");
        if (!user || !(await user.comparePassword(password))) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        res.status(200).json({
            message: "Logged in",
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            },
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }*/
};

module.exports.logoutUser = async (req,res,next)=>{
    
    
};
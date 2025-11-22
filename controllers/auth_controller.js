const user=require('../models/user');
const errorResponse=require('../utils/errorResponse');
const asyncHandler=require('../middleware/async');

module.exports.sendOTP= asyncHandler(async(req,res,next)=>{

    /*console.log('sendotp called');
    const { phone } = req.body;
    
    if (!phone) {
        return res.status(400).json({ message: "Phone is required" });
    }
    // generate otp 
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    console.log(otp);
    
    const user =  User({phone , otp , otpExpire: (Date.now() * 3 * 60 * 1000 ).toString()});
    console.log(user); await user.save();
    
    
    res.status(200).send({
        message: `OTP sent ${otp}`,
        phone
    });*/
});

module.exports.verifyOTP = async (req,res,next)=>{
   
};

module.exports.registerUser =async (req,res,next)=>{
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
    /*try {
        const { phone, username } = req.body;

        if (!phone || !username) {
            return res.status(400).json({ message: "Phone and username are required" });
        }

        const user = await User.findOne({ phone });

        if (!user) {
            return res.status(404).json({ message: "Phone not verified" });
        }
        if (user.username) {
            return res.status(400).json({ message: "You are already registered" });
        }
        user.username = username;
        await user.save();

        res.status(201).json({
            message: "User registered successfully",
            user,
            token: generateToken(user._id)
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }*/
};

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
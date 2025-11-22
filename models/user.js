const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    userName:{
        type:String,
        //required:true,
        //unique:true,
        trim:true
    },
    otp:String,
    otpExpire: Date,
    firstName:{
        type :String,
        //required:[true,'please add a first name'],
        trim:true,
        maxlenght:[15,'first name can not be more than 50 characters']
          
    },
    lastName:{
        type :String,
        //required :[true,'please add a last name'],
        trim:true,
        maxlenght:[20,'last name can not be more than 50 characters']
    },
    slug:String,
    role:{
        type:String,
        enum:[
            'customer',
            'admin',
            'seller'

        ],
        default:'customer'
    },
    phone:{
        type:String,
        required:[true, 'please add a phone number'],
        match:[/^[0-9]{10,15}$/ ,'please add a valid phone number']
        
    },
    email:{
        type:String,
        //unique:true,
        //required:[true,'please add an email address'],
        match:[/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,'please add a valid email address']

    },
    address:{
        type:String,
        //required:true

    },
    location:{
        type:{
            type:String,
            enum:['Point'],
            //required:true

        },
        coordinates:{
            type:[Number],
            //required:true,
            index:'2dsphere'
        },
        formattedAddress :String,
        street:String,
        city:String,
        states:String,
        zipcode:String,
        country:String
    },
    avatar:{
        type:String,
        default:'no-photo.jpg'
    },
    isActive:{
        type:Boolean,
        default:true
    },
}, {timestamps:true});





module.exports=mongoose.model('User',UserSchema);
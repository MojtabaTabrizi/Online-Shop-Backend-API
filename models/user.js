
const mongoose = require('mongoose');
const slugify=require('slugify');

const UserSchema = new mongoose.Schema({
    fisrtName:{
        type :String,
        required :[true,'please add a name'],
        trim:true,
        maxlenght:[15,'first name can not be more than 50 characters']
          
    },
    lastName:{
        type :String,
        required :[true,'please add a name'],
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
    password:{
        type:[String , 'please add a password'],
        minlenght:[8,'password must be at least 8 characters'],
        maxlenght:[20,'password can not be more than 20 characters'],
        select :false
       
    },
    phone:{
        type:String,
        required:[true, 'please add a phone number'],
        match:[/^[0-9]{10,15}$/ ,'please add a valid phone number']
        
    },
    email:{
        type:String,
        unique:true,
        required:[true,'please add an email address'],
        match:[/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,'please add a valid email address']

    },
    address:{
        type:String,
        required:true

    },
    location:{
        type:{
            type:String,
            enum:['Point'],
            required:true

        },
        coordinates:{
            type:[Number],
            required:true,
            index:'2dsphere'
        },
        formattedAddress :String,
        street:String,
        city:String,
        states:String,
        zipcode:String,
        country:String
    },
    carts:[{
        type:mongoose.Schema.Types.ObjectId , ref:'Cart'
    }],
    orders:[{
        type:mongoose.Schema.Types.ObjectId , ref:'Order'

    }],
    avatar:{
        type:String,
        default:'no-photo.jpg'
    },
    isActive:{
        type:Boolean,
        default:true
    },
    createdAt:{
        type:Date,
        default:Date.now
    }
});


UserSchema.pre('save',function(next){
    if(this.isModified('name')){
        this.slug =slugify(this.name , {
            lower:true , strict:true });
    }
})

module.exports=mongoose.model('User',UserSchema);
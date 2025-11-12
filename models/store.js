const mongoose = require('mongoose');
const slugify=require('slugify');

const StoreSchema = new mongoose.Schema({
    name:{
        type :String,
        required :[true,'store name is required'],
        unique:true,
        trim:true,
        maxlenght:[50,'name can not be more than 50 characters']
          
    },
    slug:String,
    description:{
        type :String,
        required :[true,'please add a description'],
        maxlenght:[500,'description can not be more than 500 characters']
    },
    owner:{
        type:mongoose.Schema.Types.ObjectId , ref:'User' ,
        required:true
    },
    phone:{
        type:String,
        required:true
        
    },
    email:{
        type:String,
        unique:true,
        required:true,
        match:[/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,'please add a valid email']

    },
    address: {
        street: { type: String },
        city: { type: String },
        location: {
            type: {
                type: String,
                enum: ['Point'],
                default: 'Point'
            },
            coordinates: {
                type: [Number], 
                required: true,
                index:'2dsphere'
            }
        }
    },
    categories:[{
        type:String
    }],
    rating: {
        type: Number,
        default: 0,
        min: 0,
        max: 5
    },
    products: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product' 
    }],
    avatar:{
        type:String,
        default:'default-store.png'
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

StoreSchema.pre('save',function(next){
    if(this.isModified('name')){
        this.slug =slugify(this.name , {
            lower:true , strict:true });
    }
});

module.exports=mongoose.model('Store',StoreSchema);

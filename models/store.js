const mongoose = require('mongoose');
const slugify=require('slugify');

const StoreSchema = new mongoose.Schema({
    uid: { //uuid
        type: String,
        required: true,
    },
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
        //required:true
    },
    contactPhone:{
        type:String,
        required:true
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
                //required: true,
                index:'2dsphere'
            }
        }
    },
    rating: {
        type: Number,
        default: 0,
        min: 0,
        max: 10
    },
    avatar:{
        type:String,
        default:'default-store.png'
    },
    isActive:{
        type:Boolean,
        default:true
    },
} , {timestamps:true});

StoreSchema.pre('save',function(next){
    if(this.isModified('name')){
        this.slug =slugify(this.name , 
        {
            lower:true , strict:true 
        });
    }
    next();
});

module.exports=mongoose.model('Store',StoreSchema);

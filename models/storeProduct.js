const mongoose=require('mongoose');

const storeProductSchema = new mongoose.Schema({
    storeUId:{
        type:mongoose.Schema.ObjectId,
        ref:'Store',
        required:true
    },uid: String,
    productproUID:{
        type:mongoose.Schema.ObjectId,
        ref:'ProductPro',
        required:true
    },
    price:{
        type:Number,
        require:true
    },
    discount:{
        type:Number,
        default:0
    },
    discountType:{
        type:String,
        enum:['percent', 'fixed'],
        default:'percent'
    },
    discountExpire:{
        type:Date
    },
    isActive:
    {
        type:Boolean,
        default:true
    }
},{timestamps:true});

module.exports=mongoose.model('StoreProduct' , storeProductSchema);
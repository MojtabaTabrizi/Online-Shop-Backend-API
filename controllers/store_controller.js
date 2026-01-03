const asyncHandler=require('../middleware/async');
const ErrorResponse=require('../utils/errorResponse');
const store=require('../models/store');
const storeProduct=require('../models/storeProduct');
const productCategory = require('../models/productCategory');
const product=require('../models/product');

module.exports.getStoreByID = asyncHandler(async (req , res , next)=>{
    const shop_page=await store.findById(req.params.storeId);

    if(!shop_page){
        return next (new ErrorResponse(`store not found with id ${req.params.storeId}` , 404));
    }

    res.status(200).json({successs:true , data:shop_page});
});

module.exports.getStoreCategories = asyncHandler (async(req, res , next)=>{
    const categories= await productCategory.find({storeUId : req.params.storeId});
    if (!categories || categories.length === 0) {
        return next(new ErrorResponse(`No categories found for store ${req.params.storeId}`, 404));
    }
    res.status(200).json({
        success: true,
        count: categories.length,
        data: categories
    });
});

module.exports.getAllStores = asyncHandler (async (req , res , next)=>{
  const stores= await store.find();

  res.status(200).json({
    success:true,
    count:stores.length,
    data:stores
  });

});

module.exports.createStore = asyncHandler(async (req, res, next) => {

  const shop_page=await store.create(req.body);
  
      res.status(201).json({
          success:true,
          data: shop_page
      });

});
module.exports.getProducts=asyncHandler(async(req,res,next)=>{
    let query;
    let queryStr=JSON.stringify(req.query);
    queryStr = queryStr.replace(/\b(gt|gte|lt|lte|in)\b/g , match => `$${match}`);
    query=product.find(JSON.parse(queryStr));
    const products=await query;
    res.status(200).json({success:true,count:products.length,data:products});
});
module.exports.getStoreProducts=asyncHandler(async(req,res,next)=>{

});
module.exports.getProductsByCategory = asyncHandler(async(req, res , next)=>{
    
});

module.exports.getProductByID = asyncHandler(async(req,res,next)=>{
    
});
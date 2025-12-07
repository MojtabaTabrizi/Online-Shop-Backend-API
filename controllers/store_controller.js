const asyncHandler=require('../middleware/async');
const ErrorResponse=require('../utils/errorResponse');
const store=require('../models/store');
const storeProduct=require('../models/storeProduct');

module.exports.getStoreByID = asyncHandler(async (req , res , next)=>{
    
    const shop_page=await store.findById(req.params.storeId);

    if(!shop_page){
        return next (new ErrorResponse(`store not found with id ${req.params.storeId}` , 404));
    }

    res.status(200).json({successs:true , data:shop_page});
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

  const storeww=await store.create(req.body);
  
      res.status(201).json({
          success:true,
          data: storeww
      });

});
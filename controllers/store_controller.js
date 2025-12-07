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
    const storeProducts = await storeProduct.find({ storeId: req.params.storeId }).populate({
    path: 'productproID',
    select: 'productUID'
  });

  // 2️⃣ جمع‌آوری productUID ها
  const productIds = storeProducts.map(sp => sp.productproID.productUID);

  // 3️⃣ پیدا کردن دسته‌بندی‌ها
  const products = await product.find({ uid: { $in: productIds } });
  const categoryIds = [...new Set(products.flatMap(p => p.catIDList))];

  // 4️⃣ گرفتن اطلاعات دسته‌بندی‌ها
  const categories = await productCategory.find({ uid: { $in: categoryIds } });

  res.status(200).json({ success: true, count: categories.length, data: categories });
});

module.exports.getProductsByCategory = asyncHandler(async(req, res , next)=>{
  const { storeId, categoryId } = req.params;

  // 1️⃣ گرفتن همه محصولات فروشگاه
  const storeProducts = await StoreProduct.find({ storeId }).populate({
    path: 'productproID',
    select: 'productUID'
  });

  // 2️⃣ جمع‌آوری productUID ها
  const productIds = storeProducts.map(sp => sp.productproID.productUID);

  // 3️⃣ فیلتر محصولات بر اساس دسته‌بندی
  const products = await Product.find({
    uid: { $in: productIds },
    catIDList: categoryId
  });

  // 4️⃣ پاسخ
  res.status(200).json({ success: true, count: products.length, data: products });
});

module.exports.getStoreProducts = asyncHandler(async(req,res,next)=>{
    const storeId = req.params.storeId;
    
    const storeProducts = await storeProduct.find({ storeId: storeId, isActive: true })
        .populate({
            path: 'productproID',
            populate: { path: 'productUID' }
        });

    if (!storeProducts || storeProducts.length === 0) {
        return next(new ErrorResponse('No products found for this store', 404));
    }

    res.status(200).json({
        success: true,
        count: storeProducts.length,
        data: storeProducts
    });
});

module.exports.getProductByID = asyncHandler(async(req,res,next)=>{
    const { storeId, productId } = req.params;

    const StoreProduct = await storeProduct.findOne({
        storeId: storeId,
        productproID: productId,
        isActive: true
    }).populate({
        path: 'productproID',
        populate: { path: 'productUID' } // اطلاعات محصول کلی
    });

    if (!StoreProduct) {
        return next(new ErrorResponse('Product not found in this store', 404));
    }

    res.status(200).json({
        success: true,
        data: StoreProduct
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
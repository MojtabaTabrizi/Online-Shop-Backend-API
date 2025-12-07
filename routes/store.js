const express=require('express');

const {
    getAllStores,
    getStoreByID,
    getProductByID,
    getStoreProducts,
    getProductsByCategory,
    getStoreCategories,
    createStore

} = require('../controllers/store_controller')

const router =express.Router();

router
    .route('/')
    .post(createStore)
    .get(getAllStores);
router
    .route('/:storeId')
    .get(getStoreByID)
    
router
    .route('/:storeId/categories')
    .get(getStoreCategories);

router
    .route('/:storeId/categories/:categiryId/products')
    .get(getProductsByCategory)

router
    .route('/:storeId/products')
    .get(getStoreProducts);

router
    .route('/:storeId/products/:productId')
    .get(getProductByID);
      
module.exports= router;
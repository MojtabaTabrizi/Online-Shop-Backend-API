const express=require('express');

const {
    getAllStores,
    getStoreByID,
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

      
module.exports= router;
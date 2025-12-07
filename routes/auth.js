const express=require('express');

const {
    loginUser,
    logoutUser,
    completeOptionalProfileInfo,
    completeRequiredProfileInfo,
    verifyOTP,
    getMe

} = require('../controllers/auth_controller')

const router =express.Router();

const {protect , authorize}=require('../middleware/protect');
router
    .route('/completeRequiredProfileInfo')
    .put(protect , completeRequiredProfileInfo);

router
    .route('/verifyOTP')
    .post(verifyOTP);

router
    .route('/loginUser')
    .post(loginUser);

router
    .route('/logoutUser')
    .post(logoutUser);

router
    .route('/completeOptionalProfileInfo')
    .post(completeOptionalProfileInfo);

router
    .route('/getMe')
    .get(protect , authorize('customer') , getMe);
    
  
module.exports= router;

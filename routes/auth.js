const express=require('express');

const {
    loginUser,
    logoutUser,
    registerUser,
    sendOTP,
    verifyOTP

} = require('../controllers/auth_controller')

const router =express.Router();

router
    .route('/sendOTP')
    .post(sendOTP);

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
    .route('/registerUser')
    .post(registerUser);
    
  
module.exports= router;

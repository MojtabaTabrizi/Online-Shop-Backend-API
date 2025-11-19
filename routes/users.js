const express=require('express');

const {
    getAllUsers,
    updateUserProfile,
    getUserByID,
    deleteUserAccount,
    createUser,

} = require('../controllers/user_controller')

const router =express.Router();

router
    .route('/')
    .get(getAllUsers)
    .post(createUser);

router
    .route('/:id')
    .put(updateUserProfile)
    .get(getUserByID)
    .delete(deleteUserAccount);
    
    
  
module.exports= router;


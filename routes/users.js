const express=require('express');

const {
    getAllUsers,
    updateUserByAdmin,
    updateUserProfile,
    getUserByID,
    deleteUserByAdmin,
    deleteUserAccount,
    GetUserProfile

} = require('../controllers/user_controller')

const router =express.Router();

router
    .route('/')
    .get(getAllUsers);

router
    .route('/:id')
    .put(updateUserByAdmin)
    .put(updateUserProfile)
    .get(getUserByID)
    .delete(deleteUserByAdmin)
    .delete(deleteUserAccount)
    .get(GetUserProfile);
    
  
module.exports= router;


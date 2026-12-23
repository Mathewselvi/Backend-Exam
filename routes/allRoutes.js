const express=require('express')
const userController=require('../controllers/userController')
const profileController=require('../controllers/profileController')
const authMiddleware=require('../middlewares/authMiddleware')
const multerMiddleware=require('../middlewares/multerMiddleware')
const router=new express.Router()

//register
router.post('/register',userController.registerController)

//login
router.post('/login',userController.loginController)

//create profile
router.post('/profile',authMiddleware,multerMiddleware.single('profileImage'),profileController.createProfileController)

//get all profiles
router.get('/profiles',authMiddleware,profileController.getAllProfilesController)

//get single profile
router.get('/profile/:id',authMiddleware,profileController.getProfileController)

//update profile
router.put('/profile/:id',authMiddleware,multerMiddleware.single('profileImage'),profileController.updateProfileController)

//delete profile
router.delete('/profile/:id',authMiddleware,profileController.deleteProfileController)

module.exports=router

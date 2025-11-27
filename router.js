const express = require("express")
const router = express.Router()
const jwtMiddleware = require('./jwtMiddleware')
const multerMiddleware = require('./multerMiddleware')
const adminController = require('./adminController')
const roomController = require('./roomController')
router.post('/register',adminController.registerController)
router.post('/login',adminController.loginController)
router.post('/add-room',jwtMiddleware,multerMiddleware.single('image'),roomController.addRoomController)
router.get('/get-room',roomController.getRoomController)
router.get('/get-Oneroom/:id',roomController.getRoombyIdController)
router.delete('/delete-room/:id',jwtMiddleware,roomController.deleteRoomController)


module.exports = router
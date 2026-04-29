import express from 'express'
import { getUsers } from '../controllers/userController.js'
import { getUserById } from '../controllers/userController.js'
import { createUser } from '../controllers/userController.js'
import { deleteUser } from '../controllers/userController.js'
import { updateUser } from '../controllers/userController.js'
import { verifyToken } from '../middleware/authMiddleware.js'

const userRouter = express.Router()

userRouter.get('/', verifyToken, getUsers)

userRouter.get('/:id', verifyToken, getUserById)

userRouter.post('/', verifyToken, createUser)

userRouter.delete('/:id', verifyToken, deleteUser)

userRouter.put('/:id', verifyToken, updateUser)

export default userRouter
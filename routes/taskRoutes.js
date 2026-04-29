import express from 'express'
import { getTasks } from '../controllers/taskController.js'
import { createTask } from '../controllers/taskController.js'
import { deleteTask } from '../controllers/taskController.js'
import { updateTask } from '../controllers/taskController.js'

const taskRouter = express.Router()

taskRouter.get('/', getTasks)

taskRouter.post('/', createTask)

taskRouter.delete('/:id', deleteTask)

taskRouter.put('/:id', updateTask)

export default taskRouter
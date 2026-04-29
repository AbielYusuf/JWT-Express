import express from 'express'
import userRouter from './routes/userRoutes.js'
import taskRouter from './routes/taskRoutes.js'
import authRouter from './routes/authRoutes.js'

const app = express()
const port = 6767

app.use(express.json())

app.use("/api/login", authRouter)
app.use("/api/users", userRouter)
app.use("/api/create-user", userRouter)
app.use("/api/delete-user", userRouter)
app.use("/api/update-user", userRouter)


app.use("/api/tasks", taskRouter)
app.use("/api/create-task", taskRouter)
app.use("/api/delete-task", taskRouter)
app.use("/api/update-task", taskRouter)



app.listen(port, () => {
  console.log(`Server running on port ${port}`)
})

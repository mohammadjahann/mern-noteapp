import express from "express"
import notesRouter from "./routes/notes.router.js"
import todoRouter from "./routes/todos.router.js"
import cors from 'cors'

const App = express()

App.use(cors({
    origin: ['http://localhost:5173']
}))

App.use(express.json())

App.get('/', (req, res) => {
    res.json('Home Page')
})

App.use("/api/notes", notesRouter)

App.use("/api/todos", todoRouter)


export default App
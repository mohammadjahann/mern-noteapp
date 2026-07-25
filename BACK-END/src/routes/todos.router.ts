import { Router } from "express";
import { createTodo, getTodos } from "../controller/todos.controller.js";


const todoRouter = Router()

todoRouter.get('/', getTodos)

todoRouter.post('/create', createTodo)





export default todoRouter
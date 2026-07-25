import type { Request, Response } from "express";
import { Note } from "../model/Note.js";
import { Todo } from "../model/Todo.js";




export const getTodos = async (req: Request, res: Response) => {

    try {

        const todos = await Todo.find()

        return res.json(todos)

    } catch (error) {

        return res.status(500).json({
            message: "Internal server error"
        })
    }
}
export const createTodo = async (req: Request, res: Response) => {

    try {

        const { title, descrption } = req.body

        const newTodo = new Todo({ title, descrption })

        newTodo.save()

    } catch (error) {

        res.status(500).json({
            message: "Internal server error"
        })

    }
}
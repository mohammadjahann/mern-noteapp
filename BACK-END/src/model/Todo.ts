import mongoose from "mongoose";
import { title } from "node:process";


const todoSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    descrption: {
        type: String,
        required: true
    }
})

export const Todo = mongoose.model('Todo', todoSchema)
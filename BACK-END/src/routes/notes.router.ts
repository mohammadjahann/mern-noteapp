import { Router } from "express"
import { createNote, deleteNoteById, getNoteById, getNotes, updateNote } from "../controller/notes.controller.js"

const notesRouter = Router()

notesRouter.get('/', getNotes)

notesRouter.get('/:id', getNoteById)


notesRouter.post('/create', createNote)

notesRouter.put('/update/:id', updateNote)

notesRouter.delete('/delete/:id', deleteNoteById)

export default notesRouter
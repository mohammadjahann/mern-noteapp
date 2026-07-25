import type { Request, Response } from "express";
import notesData from "../data/notes.js";
import { Note } from "../model/Note.js";




export const getNotes = async (req: Request, res: Response) => {

    try {
        const notes = await Note.find()
        res.json(notes)

    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        })
    }
}

export const createNote = async (req: Request, res: Response) => {

    try {
        const { title, content } = req.body
        const newNote = new Note({ title, content })

        await newNote.save()

        res.status(201).json({
            message: "Note created succsessfuly"
        })

    } catch (error) {
        res.status(500).json({
            message: "Internal server error in creating"
        })
    }
}

export const updateNote = async (req: Request, res: Response) => {

    console.log('start updating');


    try {
        const { title, content } = req.body;
        const { id } = req.params;

        // 1. تغییر findById به findByIdAndUpdate
        // 2. اضافه کردن { new: true } برای دریافت داده‌ی آپدیت‌شده
        const updatedNote = await Note.findByIdAndUpdate(
            id,
            { title, content },
            { new: true }
        );

        // اگر یادداشتی با این ID پیدا نشد
        if (!updatedNote) {
            return res.status(404).json({ message: 'Note not found' });
        }

        res.status(200).json({
            message: 'Note Updated',
            data: updatedNote
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({ message: 'Server error', error });
    }
}
export const getNoteById = async (req: Request, res: Response) => {

    const { id } = req.params

    try {

        const noteData = await Note.findById(id)

        if (!noteData) return res.status(404).json({ message: "Note not found" })

        res.json(noteData)

    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }


}

export const deleteNoteById = async (req: Request, res: Response) => {

    const { id } = req.params

    try {

        const deletedNote = await Note.findByIdAndDelete(id)

        if (!deletedNote) return res.status(404).json({
            message: "Note Not Found"
        })

        res.json({
            message: "Note deleted succesfully"
        })

    } catch (error) {

        res.status(500).json({
            message: "Internal Server Error",
            error
        })

    }

}



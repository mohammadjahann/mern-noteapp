import { Link } from "react-router"
import type { Note } from "../Types"
import { PenBoxIcon, Trash2Icon } from "lucide-react"
import { formatDate } from "../lib/utils"
import axios from "axios"
import toast from "react-hot-toast"
import type { Dispatch, SetStateAction } from "react"


type Props = {
    noteData: Note,
    setNotes: Dispatch<SetStateAction<Note[]>>
}

const NoteCard = ({ noteData, setNotes }: Props) => {

    const deleteBtnHandler = async (e: React.MouseEvent<HTMLButtonElement>, id: string) => {
        e.preventDefault()
        try {

            await axios.delete(`http://localhost:3000/api/notes/delete/${id}`)

            setNotes(prev => prev.filter(note => note._id !== id))

            toast.success("Note deleted Successfully")

        } catch (error) {

            console.log(error);

            toast.error("Erro in deleting Note")

        }

    }

    return (
        <Link to={`/note/${noteData._id}`}
            className=" card bg-base-100 hover:shadow-lg transition-all duration-200 border-t-4 border-solid border-[#00ff9d]">

            <div className=" card-body">
                <h3 className=" card-title text-base-content">
                    {noteData.title}
                </h3>
                <p className=" text-base-content/70 line-clamp-3">
                    {noteData.content}
                </p>
                <div className=" card-actions justify-between items-center mt-4">
                    <span className=" text-sm text-base-content/60">
                        {formatDate(new Date(noteData.createdAt))}
                    </span>
                    <div className=" flex items-center gap-1">
                        <PenBoxIcon className=" size-4" />
                        <button className=" btn btn-ghost btn-xs text-error" onClick={(e) => deleteBtnHandler(e, noteData._id)}>
                            <Trash2Icon className=" size-4" />
                        </button>

                    </div>

                </div>
            </div>

        </Link>
    )
}

export default NoteCard
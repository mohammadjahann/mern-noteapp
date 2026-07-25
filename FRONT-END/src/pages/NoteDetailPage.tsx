import { useEffect, useState } from "react"
import type { Note } from "../Types"
import { Link, useNavigate, useParams } from "react-router"
import axios from "axios"
import toast from "react-hot-toast"
import { ArrowLeftIcon, LoaderIcon, Trash2Icon } from "lucide-react"

const NoteDetailPage = () => {

    const [note, setNote] = useState<Note | null>(null)
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)

    const { id } = useParams()

    const navigate = useNavigate()

    useEffect(() => {

        const getNoteById = async () => {


            try {

                const { data } = await axios.get(`http://localhost:3000/api/notes/${id}`)

                setNote(data)


            } catch (error) {

                console.log(error);


                toast.error("Error in loading note")

            } finally {
                setLoading(false)
            }



        }

        getNoteById()

    }, [])

    const deleteBtnHandler = async () => {

        try {

            await axios.delete(`http://localhost:3000/api/notes/delete/${id}`)

            toast.success("Note deleted successfully!")

            navigate('/')



        } catch (error) {

            console.log(error);

            toast.error("Error in deleting note!")
        }

    }

    const saveBtnHandler = async () => {

        if (!note?.title.trim() || !note.title.trim()) {

            toast.error("Please add title or content")
            return
        }

        setSaving(true)

        try {

            await axios.put(`http://localhost:3000/api/notes/update/${id}`, note)

            toast.success("Note Updated successfully!")

            navigate('/')

        } catch (error) {

            console.log(error);

            toast.error("Error in updating note")


        } finally {
            setSaving(false)
        }
    }

    if (loading) {
        return (
            <div className=" min-h-screen bg-base-200 flex items-center justify-center">
                <LoaderIcon className=" animate-spin size-10" />
            </div>
        )
    }

    if (!note) {
        return <div>Note not found</div>
    }

    return (
        <div className=" min-h-screen bg-base-200">

            <div className=" container mx-auto px-4 py-8">
                <div className=" max-w-2xl mx-auto">

                    <div className=" flex items-center justify-between mb-6">
                        <Link to={'/'} className=" btn btn-ghost">
                            <ArrowLeftIcon className="size-5" />
                            Back to Notes
                        </Link>
                        <button onClick={deleteBtnHandler} className=" btn btn-error btn-outline">
                            <Trash2Icon className="size-5" />
                            Delete Note

                        </button>

                    </div>

                    <div className="card bg-base-100">

                        <div className=" card-body">
                            <div className=" form-control mb-4">
                                <label className=" label">
                                    <span className=" label-text">
                                        Title
                                    </span>
                                </label>
                                <input
                                    type="text"
                                    placeholder="Note Title"
                                    className=" input input-bordered"
                                    value={note?.title}
                                    onChange={(e) => setNote({ ...note, title: e.target.value })} />

                            </div>

                            <div className=" form-control mb-4">
                                <label className=" label">
                                    <span className=" label-text">
                                        Content
                                    </span>
                                </label>
                                <textarea
                                    placeholder="Write your note here..."
                                    className=" textarea textarea-bordered h-32"
                                    value={note.content}
                                    onChange={(e) => setNote({ ...note, content: e.target.value })} />

                            </div>

                            <div className=" card-actions justify-end">

                                <button className=" btn btn-primary" disabled={saving} onClick={saveBtnHandler}>
                                    {saving ? "Saving..." : "Save Changes"}

                                </button>

                            </div>

                        </div>

                    </div>


                </div>
            </div>

        </div>
    )
}

export default NoteDetailPage
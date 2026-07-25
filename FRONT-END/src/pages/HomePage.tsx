import { useEffect, useState } from "react"
import type { Note } from "../Types"
import axios from "axios"
import Navbar from "../components/Navbar"
import Loading from "../components/Loading"
import NoteCard from "../components/NoteCard"

const HomePage = () => {

    const [notes, setNotes] = useState<Note[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {

        const fetchNotes = async () => {

            try {

                const { data } = await axios.get('http://localhost:3000/api/notes')

                console.log(data);


                setNotes(data)

                setLoading(false)


            } catch (error) {

                console.log(error);


            }

        }

        fetchNotes()

    }, [])


    return (
        <div className=' min-h-screen'>

            <Navbar />

            <div
                className="
                max-w-7xl mx-auto p-4 mt-6">

                {loading && <Loading />}

                {notes.length !== 0 && (
                    <div
                        className="
                        grid grid-cols-1 gap-5
                        md:grid-cols-2
                        lg:grid-cols-3">

                        {notes.map(note => <NoteCard key={note._id} noteData={note} setNotes={setNotes} />)}

                    </div>
                )}

            </div>



        </div>
    )
}

export default HomePage


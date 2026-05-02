import type { Task } from "@/types";
import AddNoteForm from "./AddNoteForm";
import NoteDetail from "./NoteDetail";
import useAuth from "@/hooks/useAuth";
import LoadingMessage from "../LoadingMessage";

type Props = {
    notes: Task["notes"];
}

export default function NotesPanel({ notes }: Props) {
    const { user, isLoading } = useAuth();

    if (isLoading) return <LoadingMessage />

    if (user) return (
        <>
            <div className="divide-y divide-gray-100 mb-10">
                {notes.length > 0 ?
                    <>
                        <p className="font-bold text-2xl text-slate-600 text-center my-6">
                            Notas:
                        </p>

                        {notes.map((note) => (typeof note !== "string") &&
                            <NoteDetail key={note._id} note={note} user={user} />
                        )}
                    </>
                    :
                    <p className="text-gray-500 text-center pt-3">
                        No Hay Notas
                    </p>
                }
            </div>

            <AddNoteForm />
        </>
    )
}

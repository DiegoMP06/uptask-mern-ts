import { deleteNote } from "@/api/NoteAPI";
import type { Note, User } from "@/types"
import { formatDate } from "@/utils";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useMemo } from "react";
import { useLocation, useParams } from "react-router";
import { toast } from "react-toastify";

type Props = {
    note: Note;
    user: User;
}

export default function NoteDetail({ note, user }: Props) {
    const queryClient = useQueryClient();
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const taskId = queryParams.get('view-task') || '';
    const params = useParams();
    const projectId = params.projectId || '';

    const canDelete = useMemo(() => user?._id === note.createdBy._id, [user, note]);

    const { mutate } = useMutation({
        mutationFn: deleteNote,
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['task', taskId] });
            toast.success(data);
        },
        onError: (error) => {
            toast.error(error.message);
        }
    });

    return (
        <div className="p-3 flex justify-between items-center">
            <div>
                <p>
                    {note.content}
                    <span className="font-bold block text-sm">- Por {note.createdBy.name}</span>
                </p>
                <p className="text-xs text-slate-500">
                    {formatDate(note.createdAt)}
                </p>
            </div>

            {canDelete &&
                <button
                    type="button"
                    className="bg-red-400 hover:bg-red-500 p-2 text-xs text-white font-bold cursor-pointer transition-colors"
                    onClick={() => mutate({
                        noteId: note._id,
                        projectId,
                        taskId
                    })}
                >
                    Eliminar
                </button>
            }
        </div>
    )
}

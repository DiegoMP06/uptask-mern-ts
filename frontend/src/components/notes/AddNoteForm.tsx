import type { NoteFormData } from "@/types";
import { type SubmitHandler, useForm } from "react-hook-form"
import ErrorMessage from "../ErrorMessage";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createNote } from "@/api/NoteAPI";
import { toast } from "react-toastify";
import { useLocation, useParams } from "react-router";

export default function AddNoteForm() {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const taskId = queryParams.get('view-task') || '';
    const params = useParams();
    const projectId = params.projectId || '';
    const queryClient = useQueryClient();

    const initialValues: NoteFormData = {
        content: '',
    };

    const { handleSubmit, register, formState: { errors }, reset } = useForm({
        defaultValues: initialValues
    });

    const { mutate } = useMutation({
        mutationFn: createNote,
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ['task', taskId],
            })
            reset()
            toast.success(data);
        },
        onError: (error) => {
            toast.error(error.message);
        }
    });

    const handleAddNote: SubmitHandler<NoteFormData> = (data) =>
        mutate({
            data,
            projectId,
            taskId
        });

    return (
        <form
            className="space-y-3"
            onSubmit={handleSubmit(handleAddNote)}
        >
            <div className="flex flex-col gap-2">
                <label htmlFor="content" className="font-bold">
                    Crear Nota:
                </label>

                <input
                    type="text"
                    id="content"
                    className="w-full p-3 border border-gray-300"
                    placeholder="Contenido de la Nota"
                    {...register("content", { required: "El Contenido de la Nota es Obligatorio" })}
                />

                {errors.content &&
                    <ErrorMessage>{errors.content.message}</ErrorMessage>
                }
            </div>
            <input
                type="submit"
                value="Crear Nota"
                className="bg-fuchsia-600 hover:bg-fuchsia-700 w-full text-white font-black cursor-pointer p-2"
            />
        </form>
    )
}

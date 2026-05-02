import { addUserToProject } from "@/api/TeamAPI";
import type { TeamMember } from "@/types"
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useParams } from "react-router";
import { toast } from "react-toastify";

type Props = {
    user: TeamMember;
    resetData: () => void;
}

export default function SearchResult({ user, resetData }: Props) {
    const queryClient = useQueryClient();
    const params = useParams();
    const projectId = params.projectId || '';

    const { mutate } = useMutation({
        mutationFn: addUserToProject,
        onSuccess(data) {
            resetData();
            toast.success(data)
            queryClient.invalidateQueries({
                queryKey: ['project-team', projectId]
            })
        },
        onError(error) {
            toast.error(error.message)
        },
    });

    const handleAddUserToProject = () =>
        mutate({ id: user._id, projectId })

    return (
        <>
            <p className="mt-10 text-center font-bold">
                Resultado:
            </p>

            <div className="flex justify-between items-center">
                <p className="">
                    {user.name}
                </p>

                <button
                    onClick={handleAddUserToProject}
                    type="button"
                    className="text-purple-600 hover:bg-purple-100 px-10 py-3 font-bold cursor-pointer transition-colors"
                >
                    Agregar al Proyecto
                </button>
            </div>
        </>
    )
}

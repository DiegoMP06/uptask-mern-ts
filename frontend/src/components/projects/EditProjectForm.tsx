import { Link, useNavigate } from "react-router";
import ProjectForm from "./ProjectForm";
import { type SubmitHandler, useForm } from "react-hook-form";
import type { ProjectFormData } from "@/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateProject } from "@/api/ProjectAPI";
import { toast } from "react-toastify";

type Props = {
    data: ProjectFormData;
    projectId: string;
}

export default function EditPrpjectForm({ data, projectId }: Props) {
    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors } } = useForm<ProjectFormData>({
        defaultValues: {
            client_name: data.client_name,
            project_name: data.project_name,
            description: data.description,
        }
    });

    const queryClient = useQueryClient();

    const { mutate } = useMutation({
        mutationFn: updateProject,
        onSuccess(message) {
            queryClient.invalidateQueries({
                queryKey: ['projects']
            });
            queryClient.invalidateQueries({
                queryKey: ['edit-project', projectId],
            });
            toast.success(message);
            navigate('/');
        },
        onError(error) {
            toast.error(error.message);
        }
    });

    const handleForm: SubmitHandler<ProjectFormData> = async (data) => mutate({
        data,
        id: projectId
    })

    return (
        <div className=" max-w-3xl mx-auto">
            <h1 className="text-5xl font-black">
                Editar Proyecto
            </h1>

            <p className="text-2xl font-light text-gray-500 mt-5">
                Llena el siguiente formulario para crear un nuevo proyecto
            </p>

            <nav className="my-5">
                <Link className="bg-purple-400 hover:bg-purple-500 px-10 py-2 text-white  text-xl font-bold cursor-pointer transition-colors" to="/">
                    Volver a Proyectos
                </Link>
            </nav>

            <form className="mt-10 bg-white shadow-lg p-10 rounded-lg " onSubmit={handleSubmit(handleForm)}>
                <ProjectForm register={register} errors={errors} />

                <input type="submit" value="Guardar Cambios" className="bg-fuchsia-600 w-full p-3 text-white uppercase hover:bg-fuchsia-700 font-bold cursor-pointer transition-colors" />
            </form>
        </div>
    )
}

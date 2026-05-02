import { createProject } from "@/api/ProjectAPI";
import ProjectForm from "@/components/projects/ProjectForm";
import type { ProjectFormData } from "@/types";
import { useMutation } from "@tanstack/react-query";
import { type SubmitHandler, useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { toast } from "react-toastify";

export default function CreateProjectView() {
    const navigate = useNavigate();

    const initialValues: ProjectFormData = {
        client_name: '',
        project_name: '',
        description: '',
    };

    const { register, handleSubmit, formState: { errors } } = useForm({
        defaultValues: initialValues
    });

    const { mutate } = useMutation({
        mutationFn: createProject,
        onError(error) {
            toast.error(error.message);
        },
        onSuccess(message) {
            toast.success(message);
            navigate('/');
        }
    });

    const handleForm: SubmitHandler<ProjectFormData> = async (data) =>
        mutate({ data });

    return (
        <div className=" max-w-3xl mx-auto">
            <h1 className="text-5xl font-black">
                Crear Proyecto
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

                <input type="submit" value="Crear Proyecto" className="bg-fuchsia-600 w-full p-3 text-white uppercase hover:bg-fuchsia-700 font-bold cursor-pointer transition-colors" />
            </form>
        </div>
    )
}

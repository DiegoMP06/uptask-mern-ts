import type { FieldErrors, UseFormRegister } from "react-hook-form";
import ErrorMessage from "../ErrorMessage";
import { type ProjectFormData } from "@/types";

type Props = {
    register: UseFormRegister<ProjectFormData>;
    errors: FieldErrors<ProjectFormData>
}

export default function ProjectForm({ errors, register }: Props) {
    return (
        <>
            <div className="mb-5 space-y-3">
                <label htmlFor="project_name" className="text-sm uppercase font-bold">
                    Nombre del Proyecto
                </label>
                <input
                    id="project_name"
                    className="w-full p-3  border border-gray-200"
                    type="text"
                    placeholder="Nombre del Proyecto"
                    {...register("project_name", {
                        required: "El Titulo del Proyecto es obligatorio",
                    })}
                />

                {errors.project_name && (
                    <ErrorMessage>{errors.project_name.message}</ErrorMessage>
                )}
            </div>

            <div className="mb-5 space-y-3">
                <label htmlFor="client_name" className="text-sm uppercase font-bold">
                    Nombre Cliente
                </label>
                <input
                    id="client_name"
                    className="w-full p-3  border border-gray-200"
                    type="text"
                    placeholder="Nombre del Cliente"
                    {...register("client_name", {
                        required: "El Nombre del Cliente es obligatorio",
                    })}
                />

                {errors.client_name && (
                    <ErrorMessage>{errors.client_name.message}</ErrorMessage>
                )}
            </div>

            <div className="mb-5 space-y-3">
                <label htmlFor="description" className="text-sm uppercase font-bold">
                    Descripción
                </label>
                <textarea
                    id="description"
                    className="w-full p-3  border border-gray-200 h-72 resize-none"
                    placeholder="Descripción del Proyecto"
                    {...register("description", {
                        required: "Una descripción del proyecto es obligatoria"
                    })}
                />

                {errors.description && (
                    <ErrorMessage>{errors.description.message}</ErrorMessage>
                )}
            </div>
        </>
    )
}
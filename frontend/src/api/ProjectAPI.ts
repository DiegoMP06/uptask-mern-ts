import api, { isApiError } from "@/lib/api";
import {
    DashboardProjectSchema,
    EditProjectSchema,
    type NotificationAPI,
    type Project,
    type ProjectFormData,
    ProjectSchema,
} from "@/types";

type ProjectAPI = {
    data: ProjectFormData;
    id: Project["_id"];
};

export async function createProject({ data }: Pick<ProjectAPI, "data">) {
    try {
        const response = await api.post<NotificationAPI>("/projects", data);
        return response.message;
    } catch (error) {
        if (isApiError(error)) {
            throw new Error(error.message, { cause: error });
        }
        throw new Error("Hubo un error", { cause: error });
    }
}

export async function getProjects() {
    try {
        const data = await api.get("/projects");
        const response = DashboardProjectSchema.safeParse(data);
        if (!response.success) {
            throw new Error("Error de validación de datos");
        }
        return response.data;
    } catch (error) {
        if (isApiError(error)) {
            throw new Error(error.message, { cause: error });
        }
        throw new Error("Hubo un error", { cause: error });
    }
}

export async function getProjectById({ id }: Pick<ProjectAPI, "id">) {
    try {
        const data = await api.get(`/projects/${id}`);
        const response = EditProjectSchema.safeParse(data);

        if (!response.success) {
            throw new Error("Error de validación de datos");
        }
        return response.data;
    } catch (error) {
        if (isApiError(error)) {
            throw new Error(error.message, { cause: error });
        }
        throw new Error("Hubo un error", { cause: error });
    }
}

export async function getFullProject({ id }: Pick<ProjectAPI, "id">) {
    try {
        const data = await api.get(`/projects/${id}`);
        const response = ProjectSchema.safeParse(data);

        if (!response.success) {
            throw new Error("Error de validación de datos");
        }
        return response.data;
    } catch (error) {
        if (isApiError(error)) {
            throw new Error(error.message, { cause: error });
        }
        throw new Error("Hubo un error", { cause: error });
    }
}

export async function updateProject({
    data,
    id,
}: Pick<ProjectAPI, "data" | "id">) {
    try {
        const response = await api.put<NotificationAPI>(
            `/projects/${id}`,
            data,
        );
        return response.message;
    } catch (error) {
        if (isApiError(error)) {
            throw new Error(error.message, { cause: error });
        }
        throw new Error("Hubo un error", { cause: error });
    }
}

export async function deleteProject({ id }: Pick<ProjectAPI, "id">) {
    try {
        const data = await api.delete<NotificationAPI>(`/projects/${id}`);
        return data.message;
    } catch (error) {
        if (isApiError(error)) {
            throw new Error(error.message, { cause: error });
        }
        throw new Error("Hubo un error", { cause: error });
    }
}

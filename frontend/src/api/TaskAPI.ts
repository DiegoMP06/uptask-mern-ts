import axios, { isApiError } from "@/lib/api";
import {
    TaskSchema,
    type NotificationAPI,
    type Project,
    type Task,
    type TaskFormData,
} from "@/types";

type TaskAPI = {
    data: TaskFormData;
    projectId: Project["_id"];
    taskId: Task["_id"];
    status: Task["status"];
};

export async function createTask({
    data,
    projectId,
}: Pick<TaskAPI, "data" | "projectId">) {
    try {
        const response = await axios.post<NotificationAPI>(
            `/projects/${projectId}/tasks`,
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

export async function getTaskById({
    projectId,
    taskId,
}: Pick<TaskAPI, "projectId" | "taskId">) {
    try {
        const data = await axios.get(`/projects/${projectId}/tasks/${taskId}`);
        const response = TaskSchema.safeParse(data);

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

export async function updateTask({
    projectId,
    taskId,
    data,
}: Pick<TaskAPI, "projectId" | "taskId" | "data">) {
    try {
        const response = await axios.put<NotificationAPI>(
            `/projects/${projectId}/tasks/${taskId}`,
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

export async function deleteTask({
    projectId,
    taskId,
}: Pick<TaskAPI, "projectId" | "taskId">) {
    try {
        const response = await axios.delete<NotificationAPI>(
            `/projects/${projectId}/tasks/${taskId}`,
        );

        return response.message;
    } catch (error) {
        if (isApiError(error)) {
            throw new Error(error.message, { cause: error });
        }
        throw new Error("Hubo un error", { cause: error });
    }
}

export async function updateStatusTask({
    projectId,
    taskId,
    status,
}: Pick<TaskAPI, "projectId" | "taskId" | "status">) {
    try {
        const response = await axios.post<NotificationAPI>(
            `/projects/${projectId}/tasks/${taskId}/status`,
            { status },
        );

        return response.message;
    } catch (error) {
        if (isApiError(error)) {
            throw new Error(error.message, { cause: error });
        }
        throw new Error("Hubo un error", { cause: error });
    }
}

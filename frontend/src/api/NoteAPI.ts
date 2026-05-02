import api, { isApiError } from "@/lib/api";
import type {
    Note,
    NoteFormData,
    NotificationAPI,
    Project,
    Task,
} from "@/types";
type NoteAPIType = {
    projectId: Project["_id"];
    taskId: Task["_id"];
    noteId: Note["_id"];
    data: NoteFormData;
};

export async function createNote({
    data,
    projectId,
    taskId,
}: Pick<NoteAPIType, "data" | "projectId" | "taskId">) {
    try {
        const response = await api.post<NotificationAPI>(
            `/projects/${projectId}/tasks/${taskId}/notes`,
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

export async function deleteNote({
    projectId,
    taskId,
    noteId,
}: Pick<NoteAPIType, "noteId" | "projectId" | "taskId">) {
    try {
        const response = await api.delete<NotificationAPI>(
            `/projects/${projectId}/tasks/${taskId}/notes/${noteId}`,
        );

        return response.message;
    } catch (error) {
        if (isApiError(error)) {
            throw new Error(error.message, { cause: error });
        }
        throw new Error("Hubo un error", { cause: error });
    }
}

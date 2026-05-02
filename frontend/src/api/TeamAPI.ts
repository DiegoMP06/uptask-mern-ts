import axios, { isApiError } from "@/lib/api";
import {
    TeamMemberSchema,
    TeamMembersSchema,
    type NotificationAPI,
    type Project,
    type TeamMember,
    type TeamMemberForm,
} from "@/types";

export async function findUserByEmail({
    projectId,
    data,
}: {
    projectId: Project["_id"];
    data: TeamMemberForm;
}) {
    try {
        const result = await axios.post(
            `/projects/${projectId}/team/find`,
            data,
        );

        const response = TeamMemberSchema.safeParse(result);

        if (response.success) {
            return response.data;
        }
        
        throw new Error("Error de validación de datos");
    } catch (error) {
        if (isApiError(error)) {
            throw new Error(error.message, { cause: error });
        }
        throw new Error("Hubo un error", { cause: error });
    }
}

export async function addUserToProject({
    projectId,
    id,
}: {
    projectId: Project["_id"];
    id: TeamMember["_id"];
}) {
    try {
        const data = await axios.post<NotificationAPI>(
            `/projects/${projectId}/team`,
            {
                id,
            },
        );

        return data.message;
    } catch (error) {
        if (isApiError(error)) {
            throw new Error(error.message, { cause: error });
        }
        throw new Error("Hubo un error", { cause: error });
    }
}

export async function getProjectTeam(projectId: Project["_id"]) {
    try {
        const data = await axios.get(`/projects/${projectId}/team`);

        const response = TeamMembersSchema.safeParse(data);

        if (response.success) {
            return response.data;
        }

        throw new Error("Error de validación de datos");
    } catch (error) {
        if (isApiError(error)) {
            throw new Error(error.message, { cause: error });
        }
        throw new Error("Hubo un error", { cause: error });
    }
}

export async function removeUserToProject({
    projectId,
    userId,
}: {
    projectId: Project["_id"];
    userId: TeamMember["_id"];
}) {
    try {
        const data = await axios.delete<NotificationAPI>(
            `/projects/${projectId}/team/${userId}`,
        );

        return data.message;
    } catch (error) {
        if (isApiError(error)) {
            throw new Error(error.message, { cause: error });
        }
        throw new Error("Hubo un error", { cause: error });
    }
}

import axios, { isApiError } from "@/lib/api";
import type {
    NotificationAPI,
    UpdateCurrentUserPasswordForm,
    UserProfileForm,
} from "@/types";

export async function updateProfile(data: UserProfileForm) {
    try {
        const response = await axios.put<NotificationAPI>(
            `/auth/profile`,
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

export async function changePassword(data: UpdateCurrentUserPasswordForm) {
    try {
        const response = await axios.post<NotificationAPI>(
            `/auth/update-password`,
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

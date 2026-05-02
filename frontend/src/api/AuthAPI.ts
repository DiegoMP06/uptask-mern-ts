import api, { isApiError } from "@/lib/api";
import {
    UserSchema,
    type CheckPasswordForm,
    type ConfirmToken,
    type ForgotPasswordForm,
    type NewPasswordForm,
    type NotificationAPI,
    type RequestConfirmationCodeForm,
    type UserLoginForm,
    type UserRegistrationForm,
} from "@/types";

export async function createAccount(data: UserRegistrationForm) {
    try {
        const response = await api.post<NotificationAPI>(
            "/auth/create-account",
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

export async function confirmAccount(data: ConfirmToken) {
    try {
        const response = await api.post<NotificationAPI>(
            "/auth/confirm-account",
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

export async function requestConfirmationCode(
    data: RequestConfirmationCodeForm,
) {
    try {
        const response = await api.post<NotificationAPI>(
            "/auth/request-code",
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

export async function authenticateUser(data: UserLoginForm) {
    try {
        const { token } = await api.post<{ token: string }>(
            "/auth/login",
            data,
        );

        localStorage.setItem("AUTH_TOKEN", token);

        return token;
    } catch (error) {
        if (isApiError(error)) {
            throw new Error(error.message, { cause: error });
        }
        throw new Error("Hubo un error", { cause: error });
    }
}

export async function forgotPassword(data: ForgotPasswordForm) {
    try {
        const response = await api.post<NotificationAPI>(
            "/auth/forgot-password",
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
export async function validateToken(data: ConfirmToken) {
    try {
        const response = await api.post<NotificationAPI>(
            "/auth/validate-token",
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

export async function updatePasswordWithToken({
    token,
    data,
}: {
    token: ConfirmToken["token"];
    data: NewPasswordForm;
}) {
    try {
        const response = await api.post<NotificationAPI>(
            `/auth/update-password/${token}`,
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

export async function getUser() {
    try {
        const data = await api.get("/auth/user");
        const response = UserSchema.safeParse(data);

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

export async function checkPassword(data: CheckPasswordForm) {
    try {
        const response = await api.post<NotificationAPI>(
            "/auth/check-password",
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

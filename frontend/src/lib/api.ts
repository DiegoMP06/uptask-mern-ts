const BASE_URL =
    (import.meta.env.VITE_API_URL?.replace(/\/$/, "") || "") + "/api";

export class ApiError extends Error {
    public status: number;
    public statusText: string;
    public data: unknown;

    constructor(
        status: number,
        statusText: string,
        message: string,
        data: unknown = {},
    ) {
        super(message);
        this.name = "ApiError";
        this.status = status;
        this.statusText = statusText;
        this.data = data;
    }
}

export const isApiError = (error: unknown): error is ApiError =>
    error instanceof ApiError;

interface FetchOptions extends Omit<RequestInit, "body"> {
    body?: unknown;
    params?: Record<string, string | number | boolean>;
    timeout?: number;
}

const globalHeaders = new Headers({
    Accept: "application/json",
    "X-Requested-With": "XMLHttpRequest",
});

const api = {
    setHeader(key: string, value: string) {
        globalHeaders.set(key, value);
    },
    removeHeader(key: string) {
        globalHeaders.delete(key);
    },

    async request<T>(
        endpoint: string,
        options: FetchOptions = {},
        baseUrl = BASE_URL,
    ): Promise<T> {
        const { params, timeout = 8000, body, ...customOptions } = options;
        const cleanEndpoint = endpoint.startsWith("/")
            ? endpoint
            : `/${endpoint}`;
        const urlObj = new URL(`${baseUrl}${cleanEndpoint}`);

        if (params) {
            Object.entries(params).forEach(([key, value]) => {
                urlObj.searchParams.append(key, String(value));
            });
        }

        const controller = new AbortController();
        const id = setTimeout(() => controller.abort(), timeout);

        const headers = new Headers(globalHeaders);
        if (customOptions.headers) {
            new Headers(customOptions.headers).forEach((value, key) => {
                headers.set(key, value);
            });
        }

        const token = localStorage.getItem("AUTH_TOKEN");
        if (token) {
            headers.set("Authorization", `Bearer ${token}`);
        }

        let finalBody: BodyInit | null = null;

        if (body !== undefined && body !== null) {
            if (body instanceof FormData) {
                headers.delete("Content-Type");
                finalBody = body;
            } else {
                if (!headers.has("Content-Type")) {
                    headers.set("Content-Type", "application/json");
                }
                finalBody =
                    typeof body === "object"
                        ? JSON.stringify(body)
                        : String(body);
            }
        }

        try {
            const response = await fetch(urlObj.toString(), {
                ...customOptions,
                headers,
                body: finalBody,
                signal: controller.signal,
            });

            clearTimeout(id);

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                const errorMessage =
                    errorData.message ||
                    errorData.error ||
                    `Error HTTP: ${response.status}`;

                throw new ApiError(
                    response.status,
                    response.statusText,
                    errorMessage,
                    errorData,
                );
            }

            if (
                response.status === 204 ||
                response.headers.get("content-length") === "0"
            ) {
                return {} as T;
            }

            return await response.json();
        } catch (error: unknown) {
            clearTimeout(id);

            if (error instanceof Error) {
                if (error.name === "AbortError") {
                    throw new Error(
                        `La petición a ${cleanEndpoint} tardó más de ${timeout}ms y fue cancelada.`,
                        error,
                    );
                }

                if (error instanceof ApiError) {
                    throw error;
                }
            }

            throw error;
        }
    },

    get<T>(
        endpoint: string,
        options?: Omit<FetchOptions, "body">,
        baseUrl?: string,
    ) {
        return this.request<T>(
            endpoint,
            { ...options, method: "GET" },
            baseUrl,
        );
    },

    post<T>(
        endpoint: string,
        body?: unknown,
        options?: Omit<FetchOptions, "body">,
        baseUrl?: string,
    ) {
        return this.request<T>(
            endpoint,
            { ...options, method: "POST", body },
            baseUrl,
        );
    },

    put<T>(
        endpoint: string,
        body?: unknown,
        options?: Omit<FetchOptions, "body">,
        baseUrl?: string,
    ) {
        return this.request<T>(
            endpoint,
            { ...options, method: "PUT", body },
            baseUrl,
        );
    },

    delete<T>(
        endpoint: string,
        options?: Omit<FetchOptions, "body">,
        baseUrl?: string,
    ) {
        return this.request<T>(
            endpoint,
            { ...options, method: "DELETE" },
            baseUrl,
        );
    },
};

export default api;

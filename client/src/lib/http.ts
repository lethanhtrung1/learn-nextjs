import envConfig from "@/config";

type CustomOption = Omit<RequestInit, "method"> & {
    baseUrl?: string | undefined;
};

const AUTHENTICATION_ERROR_STATUS = 401;

class HttpError extends Error {
    status: number;
    payload: any;

    constructor({ status, payload }: { status: number; payload: any }) {
        super("Http Error");
        this.status = status;
        this.payload = payload;
    }
}

class ExpiresAccessToken {
    private _expires = new Date().toISOString();
    get expires() {
        return this._expires;
    }
    set expires(expires: string) {
        this._expires = expires;
    }
}
export const expiresAccessToken = new ExpiresAccessToken();

export const isClient = () => typeof window !== "undefined";

const request = async <Response>(
    method: "GET" | "POST" | "PUT" | "DELETE",
    url: string,
    options?: CustomOption | undefined
) => {
    const body = options?.body ? JSON.stringify(options.body) : undefined;

    const baseHeaders = {
        "Content-type": "application/json",
    };
    const baseUrl = options?.baseUrl === undefined ? envConfig.NEXT_PUBLIC_API_ENDPOINT : options?.baseUrl;

    const fullUrl = url.startsWith("/") ? `${baseUrl}${url}` : `${baseUrl}/${url}`;

    const res = await fetch(fullUrl, {
        ...options,
        headers: {
            ...baseHeaders,
            ...options?.headers,
        },
        body,
        method,
        credentials: options?.credentials ?? "include",
    });

    let payload: Response | null = null;
    try {
        payload = await res.json();
    } catch {
        payload = null;
    }
    const data = {
        status: res.status,
        payload,
    };

    // Interceptor
    if (!res.ok) {
        if (res.status === AUTHENTICATION_ERROR_STATUS) {
            if (isClient()) {
                await fetch("api/auth/logout", {
                    method: "POST",
                    body: JSON.stringify({ force: true }),
                    headers: {
                        ...baseHeaders,
                    },
                });
                // expiresAccessToken.expires = new Date().toISOString();
                location.href = "/login";
            } else {
                // Handle logout on next server
            }
        } else {
            throw new HttpError(data);
        }
    }

    // if (isClient()) {
    //     if (["/auth/login", "/auth/register"].some((item) => item === normalizePath(url))) {
    //         expiresAccessToken.expires = (payload as LoginResType).data.expires;
    //     } else if ("/auth/logout" === normalizePath(url)) {
    //         expiresAccessToken.expires = new Date().toISOString();
    //     }
    // }
    return data;
};

const http = {
    get<Response>(url: string, options?: Omit<CustomOption, "body"> | undefined) {
        return request<Response>("GET", url, options);
    },
    post<Response>(url: string, body: any, options?: Omit<CustomOption, "body"> | undefined) {
        return request<Response>("POST", url, { ...options, body });
    },
    put<Response>(url: string, body: any, options?: Omit<CustomOption, "body"> | undefined) {
        return request<Response>("PUT", url, { ...options, body });
    },
    delete<Response>(url: string, options?: Omit<CustomOption, "body"> | undefined) {
        return request<Response>("DELETE", url, { ...options });
    },
};

export default http;

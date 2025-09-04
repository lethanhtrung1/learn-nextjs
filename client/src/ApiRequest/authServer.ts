import http from "@/lib/http";
import { RefreshTokenResType } from "@/schemaValidations/auth.schema";
import { cookies } from "next/headers";

const authServerApiRequest = {
    logoutFromNextServerToServer: async () => {
        const cookieStore = await cookies();
        const cookieHeader = cookieStore
            .getAll()
            .map((c) => `${c.name}=${c.value}`)
            .join("; ");
        return http.post<boolean>("/api/auth/logout", null, {
            headers: {
                Cookie: cookieHeader,
            },
        });
    },

    refreshTokenFromNextServerToServer: async () => {
        const cookieStore = await cookies();
        const cookieHeader = cookieStore
            .getAll()
            .map((c) => `${c.name}=${c.value}`)
            .join("; ");
        return http.post<RefreshTokenResType>("/api/auth/refresh-token", null, {
            headers: {
                Cookie: cookieHeader,
            },
        });
    },
};

export default authServerApiRequest;

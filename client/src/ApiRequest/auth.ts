import http from "@/lib/http";
import {
    LoginBodyType,
    LoginResType,
    RefreshTokenResType,
    RegisterBodyType,
    RegisterResType,
} from "@/schemaValidations/auth.schema";
import { MessageResType } from "@/schemaValidations/common.schema";

const authApiRequest = {
    login: (body: LoginBodyType) => http.post<LoginResType>("/api/auth/login", body),

    register: (body: RegisterBodyType) => http.post<RegisterResType>("/api/auth/register", body),

    logoutFromNextClientToNextServer: () =>
        http.post<boolean>("/api/auth/logout", null, {
            baseUrl: "",
        }),

    refreshTokenFromNextClientToNextServer: () => {
        return http.post<RefreshTokenResType>("/api/auth/refresh-token", {}, { baseUrl: "" });
    },

    auth: (body: { accessToken: string; expires: string }) =>
        http.post<MessageResType>("/api/auth", body, { baseUrl: "" }),
};

export default authApiRequest;

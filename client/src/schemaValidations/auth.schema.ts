import z from "zod";

export const RegisterBody = z
    .object({
        username: z
            .string()
            .trim()
            .min(2, { message: "Username phải có ít nhất 2 ký tự" })
            .max(256, { message: "Username không được vượt quá 256 ký tự" }),
        email: z.email({ message: "Email không hợp lệ" }),
        password: z
            .string()
            .min(6, { message: "Mật khẩu phải ít nhất 6 ký tự" })
            .max(100, { message: "Mật khẩu không được vượt quá 100 ký tự" }),
        confirmPassword: z.string().nonempty("Vui lòng nhập confirm password"),
    })
    .strict()
    .superRefine(({ confirmPassword, password }, ctx) => {
        if (confirmPassword !== password) {
            ctx.addIssue({
                code: "custom",
                message: "Mật khẩu không khớp",
                path: ["confirmPassword"],
            });
        }
    });

export type RegisterBodyType = z.TypeOf<typeof RegisterBody>;

export const RegisterRes = z.object({
    data: z.object({
        accessToken: z.string(),
        expires: z.string(),
        id: z.string(),
        username: z.string(),
        email: z.string(),
        role: z.string(),
    }),
    message: z.string(),
});

export type RegisterResType = z.TypeOf<typeof RegisterRes>;

export const LoginBody = z
    .object({
        email: z.email({ message: "Email không hợp lệ" }),
        password: z
            .string()
            .min(6, { message: "Mật khẩu phải ít nhất 6 ký tự" })
            .max(100, { message: "Mật khẩu không được vượt quá 100 ký tự" }),
    })
    .strict();

export type LoginBodyType = z.TypeOf<typeof LoginBody>;

export const LoginRes = RegisterRes;

export type LoginResType = z.TypeOf<typeof LoginRes>;
export const SlideSessionBody = z.object({}).strict();

export type RefreshTokenBodyType = z.TypeOf<typeof SlideSessionBody>;
export const RefreshTokenRes = RegisterRes;

export type RefreshTokenResType = z.TypeOf<typeof RefreshTokenRes>;

"use client";

import React, { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { LoginBody, LoginBodyType, LoginResType } from "@/schemaValidations/auth.schema";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import authApiRequest from "@/ApiRequest/auth";
import Link from "next/link";
import { expiresAccessToken } from "@/lib/http";

export default function LoginForm() {
    const [isLoading, setLoading] = useState(false);
    const form = useForm<LoginBodyType>({
        resolver: zodResolver(LoginBody),
        defaultValues: {
            email: "",
            password: "",
        },
    });

    async function onSubmit(values: LoginBodyType) {
        if (isLoading) return;
        setLoading(true);
        try {
            // call api login
            const result = await authApiRequest.login(values);

            // expiresAccessToken.expires = (result.payload as LoginResType).data.expires;

            toast("Login success");
            location.href = "/";
        } catch (error: unknown) {
            const e = error as any;
            toast(e.payload.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="flex justify-center items-center bg-white-50 dark:bg-gray-950 px-4 pt-15">
            <Card className="w-full max-w-md shadow-xl rounded-2xl border border-gray-200 dark:border-gray-800">
                <CardHeader className="text-center space-y-2 pb-2">
                    <CardTitle className="text-3xl font-bold text-gray-900 dark:text-white">
                        Đăng nhập
                    </CardTitle>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        Vui lòng nhập email và mật khẩu để tiếp tục
                    </p>
                </CardHeader>

                <CardContent className="pt-4">
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5" noValidate>
                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-sm font-medium">Email</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Nhập email"
                                                type="email"
                                                {...field}
                                                className="h-11 rounded-lg"
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="password"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-sm font-medium">Mật khẩu</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Nhập mật khẩu"
                                                type="password"
                                                {...field}
                                                className="h-11 rounded-lg"
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <Button
                                className="w-full mt-4 h-11 text-base font-semibold rounded-lg"
                                type="submit"
                            >
                                Đăng nhập
                            </Button>
                            <div className="flex justify-between items-center text-sm mt-3 text-gray-600 dark:text-gray-400">
                                Bạn chưa có tài khoản?
                                <Link href="/register" className="text-red-600 transition-colors">
                                    Đăng ký
                                </Link>
                                {/* <a href="/forgot-password" className="hover:text-red-600 transition-colors">
                                    Quên mật khẩu?
                                </a> */}
                            </div>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </div>
    );
}

"use client";

import React, { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { RegisterBody, RegisterBodyType, RegisterResType } from "@/schemaValidations/auth.schema";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import authApiRequest from "@/ApiRequest/auth";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { expiresAccessToken } from "@/lib/http";

export default function RegisterForm() {
    const form = useForm<RegisterBodyType>({
        resolver: zodResolver(RegisterBody),
        defaultValues: {
            username: "",
            email: "",
            password: "",
            confirmPassword: "",
        },
    });

    const router = useRouter();
    const [isLoading, setLoading] = useState(false);

    async function onSubmit(values: RegisterBodyType) {
        if (isLoading) return;
        setLoading(true);
        try {
            // Call api register
            const result = await authApiRequest.register(values);

            // // set token to context api
            // expiresAccessToken.expires = (result.payload as RegisterResType).data.expires;

            toast("Register success");
            router.push("/");
        } catch (error: any) {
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
                        Đăng ký
                    </CardTitle>
                </CardHeader>

                <CardContent className="pt-4">
                    <Form {...form}>
                        <form
                            onSubmit={form.handleSubmit(onSubmit)}
                            className="space-y-4 max-w-[500] flex-shrink-0 w-full"
                            noValidate
                        >
                            <FormField
                                control={form.control}
                                name="username"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Username</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Username" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Email</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Email" type="email" {...field} />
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
                                        <FormLabel>Password</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Password" type="password" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="confirmPassword"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Confirm Password</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Conform Password"
                                                type="password"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <Button className="w-full !mt-8" type="submit">
                                Submit
                            </Button>
                            <div className="flex justify-between items-center text-sm mt-3 text-gray-600 dark:text-gray-400">
                                Bạn đã có tài khoản?
                                <Link href="/login" className="text-red-600 transition-colors">
                                    Đăng nhập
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

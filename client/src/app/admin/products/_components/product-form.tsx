"use client";

import React, { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import {
    CreateProductBody,
    CreateProductBodyType,
    ProductResType,
    UpdateProductBodyType,
} from "@/schemaValidations/product.schema";
import productApiRequest from "@/ApiRequest/product";
import { Textarea } from "@/components/ui/textarea";
import Link from "next/link";

type Product = ProductResType["data"];

export default function ProductForm({ product }: { product?: Product }) {
    const [isLoading, setLoading] = useState(false);
    const router = useRouter();

    const form = useForm<CreateProductBodyType>({
        resolver: zodResolver(CreateProductBody) as any,
        defaultValues: {
            name: product?.name ?? "",
            price: product?.price ?? 0,
            description: product?.description ?? "",
            stock: product?.stock ?? 0,
            imageUrl: product?.imageUrl ?? "https://imageplaceholder.net/600x400",
        },
    });

    const createProduct = async (values: CreateProductBodyType) => {
        setLoading(true);

        try {
            const result = await productApiRequest.post(values);

            toast.success(result.payload?.message || "Thêm sản phẩm thành công");
            router.push("/admin/products");
            router.refresh();
        } catch (error: unknown) {
            const e = error as any;
            toast.error(e?.payload?.message || "Thêm sản phẩm thất bại");
        } finally {
            setLoading(false);
        }
    };

    const updateProduct = async (values: UpdateProductBodyType) => {
        if (!product) return;
        setLoading(true);

        try {
            const result = await productApiRequest.put(product.id, values);

            toast.success(result.payload?.message || "Chỉnh sửa sản phẩm thành công");
            // router.push("/admin/products");
        } catch (error: unknown) {
            const e = error as any;
            toast.error(e?.payload?.message || "Chỉnh sửa sản phẩm thất bại");
        } finally {
            setLoading(false);
        }
    };

    async function onSubmit(values: CreateProductBodyType) {
        if (isLoading) return;
        if (product) {
            await updateProduct(values);
        } else {
            await createProduct(values);
        }
    }

    return (
        <>
            <div className="mb-1">
                <Link href="/admin/products" className="text-blue-600 hover:underline text-sm">
                    &larr; Quay lại
                </Link>
            </div>
            <Card className="w-full shadow-lg border border-gray-200 dark:border-gray-800 rounded-xl">
                <CardHeader className="pb-2">
                    <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white text-center">
                        {product ? "Chỉnh sửa sản phẩm" : "Thêm sản phẩm"}
                    </CardTitle>
                </CardHeader>

                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" noValidate>
                            <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-sm font-medium">Tên sản phẩm</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Nhập tên sản phẩm"
                                                type="text"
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
                                name="price"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-sm font-medium">Giá</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Nhập giá sản phẩm"
                                                type="number"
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
                                name="description"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-sm font-medium">Mô tả</FormLabel>
                                        <FormControl>
                                            <Textarea
                                                placeholder="Nhập mô tả sản phẩm"
                                                {...field}
                                                rows={8}
                                                className="w-full rounded-lg resize-none h-36"
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="stock"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-sm font-medium">Số lượng tồn</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Nhập số lượng"
                                                type="number"
                                                {...field}
                                                className="h-11 rounded-lg"
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            {/* Hidden image url */}
                            <FormField
                                control={form.control}
                                name="imageUrl"
                                render={({ field }) => (
                                    <FormItem className="hidden">
                                        <FormControl>
                                            <Input type="hidden" {...field} />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />

                            {/* Submit button */}
                            <Button
                                type="submit"
                                className="w-full h-11 text-base font-semibold rounded-lg"
                                disabled={isLoading}
                            >
                                {product ? "Cập nhật sản phẩm" : "Thêm sản phẩm"}
                            </Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </>
    );
}

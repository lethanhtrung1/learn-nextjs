"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Product = {
    id: string;
    name: string;
    price: number;
    description: string;
    stock: number;
    imageUrl: string;
};

export default function ProductDetailPage({ product }: { product: Product }) {
    return (
        <div className="container mx-auto py-10">
            <Card className="p-6 rounded-2xl shadow-lg">
                {/* Breadcrumb */}
                <div className="mb-4">
                    <Link href="/" className="text-blue-600 hover:underline text-sm">
                        &larr; Quay lại
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="relative w-full h-64 md:h-80">
                        <Image
                            src={product.imageUrl}
                            alt={product.name}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover rounded-xl"
                        />
                    </div>

                    <CardContent className="flex flex-col justify-between">
                        <CardHeader className="p-0 mb-4">
                            <CardTitle className="text-2xl md:text-3xl font-bold">{product.name}</CardTitle>
                        </CardHeader>

                        <p className="text-gray-600 mb-4 line-clamp-3">{product.description}</p>
                        <p className="text-sm text-gray-500 mb-2">Tồn kho: {product.stock}</p>
                        <p className="text-xl md:text-2xl font-bold text-red-600 mb-6">
                            {product.price.toLocaleString("vi-VN")} đ
                        </p>

                        <Button className="w-full" disabled={product.stock === 0}>
                            {product.stock === 0 ? "Hết hàng" : "Thêm vào giỏ"}
                        </Button>
                    </CardContent>
                </div>
            </Card>
        </div>
    );
}

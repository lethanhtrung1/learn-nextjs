"use client";

import Image from "next/image";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import Link from "next/link";
import { CreateCartBodyType } from "@/schemaValidations/cart.schema";
import { useAppContext } from "@/Context/AppProvider";
import cartApiRequest from "@/ApiRequest/cart";
import { toast } from "sonner";

export default function Homepage(props: { data: any }) {
    const { user } = useAppContext();
    const parsedData = JSON.parse(props.data);
    const products = parsedData.payload.data;

    const handleAddItemToCart = async (productId: string) => {
        const request: CreateCartBodyType = {
            userId: user?.id!,
            productId: productId,
            quantity: 1,
        };
        await cartApiRequest.addToCart(request);
        toast("Thêm sản phẩm vào giở hàng thành công!");
    };

    return (
        <div className="container mx-auto py-6">
            <h1 className="text-2xl font-bold mb-6">Danh sách sản phẩm</h1>

            {products.length === 0 ? (
                <p className="text-gray-500">Không có sản phẩm nào.</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {products.map((product: any) => (
                        <Link key={product.id} href={`/products/${product.id}`} className="block">
                            <Card className="rounded-2xl shadow-md hover:shadow-lg transition overflow-hidden cursor-pointer">
                                {/* Hình ảnh */}
                                <div className="relative w-full h-48">
                                    <Image
                                        src={product.imageUrl}
                                        alt={product.name}
                                        fill
                                        sizes="(max-width: 640px) 100vw,
                                               (max-width: 1024px) 50vw,
                                               (max-width: 1280px) 25vw,
                                               25vw"
                                        className="object-cover"
                                    />
                                </div>

                                <CardHeader>
                                    <CardTitle className="text-lg font-semibold">{product.name}</CardTitle>
                                </CardHeader>

                                <CardContent>
                                    {/* <p className="text-gray-600 mb-2 line-clamp-2">{product.description}</p> */}
                                    <p className="text-sm text-gray-500 mb-2">Tồn kho: {product.stock}</p>
                                    <p className="text-base font-bold text-red-500 mb-4">
                                        {product.price.toLocaleString("vi-VN")} đ
                                    </p>
                                    <Button
                                        className="w-full"
                                        disabled={product.stock === 0}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            e.stopPropagation();
                                            handleAddItemToCart(product.id);
                                        }}
                                    >
                                        {product.stock === 0 ? "Hết hàng" : "Thêm vào giỏ"}
                                    </Button>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}

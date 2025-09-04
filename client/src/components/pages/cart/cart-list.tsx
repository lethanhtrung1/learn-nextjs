"use client";

import cartApiRequest from "@/ApiRequest/cart";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useAppContext } from "@/Context/AppProvider";
import { UpdateCartBodyType } from "@/schemaValidations/cart.schema";
import Link from "next/link";
import { useEffect, useState } from "react";
import { PiMinus, PiPlus, PiTrash } from "react-icons/pi";
import { toast } from "sonner";

type CartItem = {
    productId: string;
    productName: string;
    price: number;
    quantity: number;
};

export default function CartList() {
    const { user } = useAppContext();
    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    const [totalPrice, setTotalPrice] = useState<number>(0);
    const [isLoading, setIsLoading] = useState(true);

    const fetchCartItem = async () => {
        if (!user) return;
        const res = await cartApiRequest.get(user?.id!);

        const items: CartItem[] =
            res.payload?.data?.items.map((i: any) => ({
                productId: i.productId,
                productName: i.productName,
                price: i.price,
                quantity: i.quantity,
            })) || [];
        setCartItems(items);
        setTotalPrice(res.payload?.data?.totalPrice || 0);

        setIsLoading(false);
    };

    useEffect(() => {
        fetchCartItem();
    }, []);

    const handleIncrease = async (productId: string) => {
        if (!user) return;
        try {
            var req: UpdateCartBodyType = {
                userId: user?.id!,
                productId: productId,
            };
            await cartApiRequest.plus(req);

            const res = await cartApiRequest.get(user.id);
            const items: CartItem[] =
                res.payload?.data?.items.map((i: any) => ({
                    productId: i.productId,
                    productName: i.productName,
                    price: i.price,
                    quantity: i.quantity,
                })) || [];

            setCartItems(items);
            setTotalPrice(res.payload?.data?.totalPrice || 0);

            toast("Cập nhật số lượng thành công!");
        } catch (error) {
            toast("Cập nhật số lượng thất bại");
        }
    };

    const handleDecrease = async (productId: string) => {
        if (!user) return;
        try {
            await cartApiRequest.minus({ userId: user.id, productId });

            const res = await cartApiRequest.get(user.id);
            const items: CartItem[] =
                res.payload?.data?.items.map((i: any) => ({
                    productId: i.productId,
                    productName: i.productName,
                    price: i.price,
                    quantity: i.quantity,
                })) || [];

            setCartItems(items);
            setTotalPrice(res.payload?.data?.totalPrice || 0);
            toast.success("Cập nhật số lượng thành công!");
        } catch (error) {
            toast.error("Cập nhật số lượng thất bại");
        }
    };

    const handleDelete = async (productId: string) => {
        if (!user) return;
        try {
            var res = await cartApiRequest.delete(user.id, productId);

            // const res = await cartApiRequest.get(user.id);
            const items: CartItem[] =
                res.payload?.data?.items.map((i: any) => ({
                    productId: i.productId,
                    productName: i.productName,
                    price: i.price,
                    quantity: i.quantity,
                })) || [];

            setCartItems(items);
            setTotalPrice(res.payload?.data?.totalPrice || 0);
            toast.success("Xóa sản phẩm thành công");
        } catch (error) {
            toast.error("Xóa sản phẩm thất bại");
        }
    };

    if (isLoading) {
        return <p className="text-center py-10">Đang tải giỏ hàng...</p>;
    }

    if (!cartItems.length) {
        return (
            <div className="text-center py-10">
                <p className="text-gray-600 mb-2">Không có sản phẩm trong giỏ hàng</p>
                <Link href="/" className="text-indigo-600 underline">
                    Xem các sản phẩm
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto py-6">
            <div className="flex flex-col lg:flex-row gap-8">
                <div className="flex-1 overflow-x-auto">
                    <Table className="min-w-[600px]">
                        <TableHeader>
                            <TableRow className="bg-gray-50">
                                <TableHead>Sản phẩm</TableHead>
                                <TableHead className="w-[220px] text-center">Số lượng</TableHead>
                                <TableHead className="text-right">Giá</TableHead>
                                <TableHead className="text-center">Xóa</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {cartItems.map((item) => (
                                <TableRow key={item.productId} className="hover:bg-gray-50 transition">
                                    <TableCell className="font-medium">{item.productName}</TableCell>
                                    <TableCell>
                                        <div className="flex items-center justify-center gap-2">
                                            <Button
                                                size="icon"
                                                variant="secondary"
                                                className="cursor-pointer"
                                                onClick={() => {
                                                    handleDecrease(item.productId);
                                                }}
                                            >
                                                <PiMinus />
                                            </Button>
                                            <span className="w-16 text-center">{item.quantity}</span>
                                            <Button
                                                size="icon"
                                                variant="secondary"
                                                className="cursor-pointer"
                                                onClick={() => {
                                                    handleIncrease(item.productId);
                                                }}
                                            >
                                                <PiPlus />
                                            </Button>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right font-semibold text-red-500">
                                        {(item.price * item.quantity).toLocaleString("vi-VN")} đ
                                    </TableCell>
                                    <TableCell className="text-center">
                                        <Button
                                            size="icon"
                                            variant="destructive"
                                            className="cursor-pointer"
                                            onClick={() => {
                                                handleDelete(item.productId);
                                            }}
                                        >
                                            <PiTrash />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>

                <div className="w-full lg:w-[300px] flex flex-col gap-4 p-6 border rounded-xl shadow-sm h-fit sticky top-28">
                    <h2 className="text-lg font-semibold mb-2">Tổng giá</h2>
                    <div className="flex justify-between text-gray-700 font-medium">
                        <span>Tổng giá:</span>
                        <span>{totalPrice.toLocaleString("vi-VN")} đ</span>
                    </div>
                    <Link href={"/checkout"}>
                        <Button size="lg" className="w-full mt-4 cursor-pointer">
                            Đặt hàng
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}

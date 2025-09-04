"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useEffect, useState } from "react";
import { useAppContext } from "@/Context/AppProvider";
import cartApiRequest from "@/ApiRequest/cart";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import orderApiRequest from "@/ApiRequest/order";
import { CreateOrderBody, CreateOrderBodyType } from "@/schemaValidations/order.schema";

type CartItem = {
    productId: string;
    productName: string;
    price: number;
    quantity: number;
};

export default function Checkout() {
    const { user } = useAppContext();
    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [totalPrice, setTotalPrice] = useState<number>(0);
    const router = useRouter();

    const form = useForm<CreateOrderBodyType>({
        resolver: zodResolver(CreateOrderBody),
        defaultValues: {
            userId: user?.id,
            username: user?.username,
            email: user?.email,
            phone: "",
            shippingAddress: "",
        },
    });

    useEffect(() => {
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
        fetchCartItem();
    }, []);

    async function onSubmit(values: CreateOrderBodyType) {
        if (!user) return;
        const res = await orderApiRequest.create(values);
        router.push(`/order/${res.payload?.data.id}`);
    }

    if (isLoading) {
        return <p className="text-center py-10">Loading...</p>;
    }

    return (
        <>
            <div className="mb-1">
                <Link href="/cart" className="text-blue-600 hover:underline text-sm">
                    &larr; Quay lại
                </Link>
            </div>

            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="flex flex-col lg:flex-row gap-8"
                    noValidate
                >
                    <div className="flex-1 border rounded-xl p-6 shadow-sm">
                        <h2 className="text-2xl font-semibold mb-6">Thông tin khách hàng</h2>

                        <div className="space-y-6">
                            <FormField
                                control={form.control}
                                name="userId"
                                render={({ field }) => (
                                    <FormItem className="hidden">
                                        <FormControl>
                                            <Input type="hidden" {...field} />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="username"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Họ và tên</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Nhập họ và tên"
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
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Email</FormLabel>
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
                                name="phone"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Số điện thoại</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Nhập số điện thoại"
                                                type="tel"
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
                                name="shippingAddress"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Địa chỉ</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Nhập địa chỉ nhận hàng"
                                                {...field}
                                                className="h-11 rounded-lg"
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                    </div>

                    <div className="w-full lg:w-[400px] border rounded-xl p-6 shadow-sm flex flex-col gap-4 h-fit sticky top-20">
                        <h2 className="text-2xl font-semibold mb-4">Đơn hàng của bạn</h2>
                        <div className="flex flex-col gap-2 max-h-[400px] overflow-y-auto">
                            {cartItems?.map((item) => (
                                <div
                                    key={item.productId}
                                    className="flex justify-between items-center border-b py-2"
                                >
                                    <span className="font-medium">{item.productName}</span>
                                    <span>
                                        {item.quantity} x {item.price.toLocaleString("vi-VN")} đ
                                    </span>
                                </div>
                            ))}
                        </div>
                        <div className="flex justify-between font-semibold text-lg mt-4">
                            <span>Tổng cộng:</span>
                            <span>{totalPrice.toLocaleString("vi-VN")} đ</span>
                        </div>

                        <Button type="submit" size="lg" className="w-full mt-4 cursor-pointer">
                            Xác nhận
                        </Button>
                    </div>
                </form>
            </Form>
        </>
    );
}

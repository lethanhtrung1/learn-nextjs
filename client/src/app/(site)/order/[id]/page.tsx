import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import React from "react";

type OrderItem = {
    productId: string;
    productName: string;
    price: number;
    quantity: number;
};

type Order = {
    id: string;
    userId: string;
    username: string;
    orderDate: string;
    orderStatus: string;
    totalPrice: number;
    phone: string;
    shippingAddress: string;
    paymentMethod: string;
    items: OrderItem[];
};

type OrderResponse = {
    data: Order;
    success: boolean;
    message?: string;
};

export default async function OrderPage(props: { params: Promise<{ id: string }> }) {
    const params = await props.params;
    const cookieStore = await cookies();
    const allCookies = cookieStore.getAll();
    const cookieHeader = allCookies.map((c) => `${c.name}=${c.value}`).join("; ");

    let order: Order | null = null;

    try {
        const orderRes = await fetch(`${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/order/${params.id}`, {
            headers: { Cookie: cookieHeader },
            cache: "no-store",
        });

        if (!orderRes.ok) {
            return redirect("/");
        }

        const json: OrderResponse = await orderRes.json();

        if (!json?.success || !json?.data) {
            return redirect("/");
        }

        order = json.data;
    } catch (err) {
        console.error("Error fetching order:", err);
        return redirect("/");
    }

    if (!order) {
        return redirect("/");
    }

    return (
        <div className="min-h-screen flex flex-col items-center justify-start py-14 px-4">
            <h1 className="text-5xl font-medium mb-8 text-center">Đặt hàng thành công</h1>

            <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="p-6 border rounded-xl shadow-sm bg-white space-y-4">
                    <h2 className="text-2xl font-semibold mb-4">Thông tin đơn hàng</h2>
                    <p>
                        <span className="font-medium">Mã đơn hàng:</span> {order.id}
                    </p>
                    <p>
                        <span className="font-medium">Ngày đặt:</span>{" "}
                        {new Date(order.orderDate).toLocaleString("vi-VN")}
                    </p>
                    <p className="font-bold text-red-500">
                        <span className="font-medium text-black">Trạng thái:</span> {order.orderStatus}
                    </p>
                    <p>
                        <span className="font-medium">Tên khách hàng:</span> {order.username}
                    </p>
                    <p>
                        <span className="font-medium">Số điện thoại:</span> {order.phone}
                    </p>
                    <p>
                        <span className="font-medium">Địa chỉ giao hàng:</span> {order.shippingAddress}
                    </p>
                    <p>
                        <span className="font-medium">Phương thức thanh toán:</span> {order.paymentMethod}
                    </p>
                </div>

                <div className="p-6 border rounded-xl shadow-sm bg-white">
                    <h2 className="text-2xl font-semibold mb-4">Sản phẩm trong đơn</h2>
                    <div className="divide-y">
                        {order?.items?.map((item) => (
                            <div key={item.productId} className="py-3 flex justify-between items-center">
                                <div>
                                    <p className="font-medium">{item.productName}</p>
                                    <p className="text-sm text-gray-500">Số lượng: {item.quantity}</p>
                                </div>
                                <p className="font-semibold text-red-500">
                                    {(item.price * item.quantity).toLocaleString("vi-VN")} đ
                                </p>
                            </div>
                        ))}
                    </div>
                    <div className="mt-4 flex justify-between items-center text-lg font-bold">
                        <span>Tổng cộng:</span>
                        <span className="text-red-600">{order.totalPrice.toLocaleString("vi-VN")} đ</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

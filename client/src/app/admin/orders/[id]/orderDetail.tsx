"use client";

import { useState } from "react";
import OrderActionButtons from "../_components/order-action-button";
import { Order } from "@/types/globalType";

export default function OrderDetailPageClient({ order }: { order: Order }) {
    const [status, setStatus] = useState(order.orderStatus);

    return (
        <>
            <div className="min-h-screen flex flex-col items-center justify-start py-4 px-4">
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
                        <p>
                            <span className="font-medium">Trạng thái:</span>{" "}
                            <span
                                className={`px-2 py-1 rounded text-sm font-medium
                                ${status === "Pending" ? "bg-yellow-100 text-yellow-800" : ""}
                                ${status === "Confirm" ? "bg-blue-100 text-blue-800" : ""}
                                ${status === "Complete" ? "bg-green-100 text-green-800" : ""}
                                ${status === "Cancel" ? "bg-red-100 text-red-800" : ""}`}
                            >
                                {status}
                            </span>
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
                            {order.items.map((item) => (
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

                        <OrderActionButtons
                            orderId={order.id}
                            initialStatus={status}
                            onStatusChange={setStatus}
                        />
                    </div>
                </div>
            </div>
        </>
    );
}

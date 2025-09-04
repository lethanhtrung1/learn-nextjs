import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import React from "react";
import OrderDetailPageClient from "./orderDetail";
import { Order } from "@/types/globalType";
import Link from "next/link";

type OrderResponse = {
    data: Order;
    success: boolean;
    message?: string;
};

export default async function OrderDetailPage(props: { params: Promise<{ id: string }> }) {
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
        const json: OrderResponse = await orderRes.json();
        order = json.data;
        console.log(order.orderStatus);
    } catch (err) {
        console.error("Error fetching order:", err);
        return redirect("/admin/orders");
    }
    if (!order) {
        return redirect("/admin/orders");
    }

    return (
        <>
            <div className="mb-1">
                <Link href="/admin/orders" className="text-blue-600 hover:underline text-sm">
                    &larr; Quay lại
                </Link>
            </div>
            <OrderDetailPageClient order={order} />
        </>
    );
}

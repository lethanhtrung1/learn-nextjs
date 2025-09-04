import userApiRequest from "@/ApiRequest/user";
import { OrderResType } from "@/schemaValidations/order.schema";
import { cookies } from "next/headers";
import OrderList from "./order-list";

async function fetchOrders(pageIndex: number, pageSize: number) {
    const cookieStore = await cookies();
    const allCookies = cookieStore.getAll();
    const username = cookieStore.get("X-Username");
    const cookieHeader = allCookies.map((c) => `${c.name}=${c.value}`).join("; ");

    var user = null;
    if (username) {
        const data = await userApiRequest.getByUsername(username.value);
        user = data.payload?.data ?? null;
    }

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/order/list/${user!.id}`, {
        cache: "no-store",
        headers: {
            Cookie: cookieHeader,
        },
    });

    const json: {
        data: OrderResType["data"][];
        success: boolean;
        message: string;
    } = await res.json();
    return json;
}

export default async function MyOrderPage() {
    const pageIndex = 1;
    const pageSize = 10;
    const data = await fetchOrders(pageIndex, pageSize);

    console.log(data);

    return (
        <div className="container mx-auto p-6">
            <div className="flex justify-between items-center mb-4">
                <h1 className="text-2xl font-semibold">Danh sách đơn hàng của bạn</h1>
            </div>
            <OrderList orders={data.data} />
        </div>
    );
}

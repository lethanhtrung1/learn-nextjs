import { OrderResType } from "@/schemaValidations/order.schema";
import { cookies } from "next/headers";
import OrderTable from "./_components/order-table";

async function fetchOrders(pageIndex: number, pageSize: number) {
    const cookieStore = await cookies();
    const allCookies = cookieStore.getAll();
    const cookieHeader = allCookies.map((c) => `${c.name}=${c.value}`).join("; ");

    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/order/paging?pageIndex=${pageIndex}&pageSize=${pageSize}`,
        {
            cache: "no-store",
            headers: {
                Cookie: cookieHeader,
            },
        }
    );
    const json: {
        data: {
            items: OrderResType["data"][];
            totalCount: number;
            pageIndex: number;
            pageSize: number;
        };
        success: boolean;
        message: string;
    } = await res.json();
    return json;
}

export default async function OrderPage() {
    const pageIndex = 1;
    const pageSize = 10;
    const data = await fetchOrders(pageIndex, pageSize);

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-4">
                <h1 className="text-2xl font-semibold">Danh sách đơn hàng</h1>
            </div>
            <OrderTable
                data={data.data.items}
                totalCount={data.data.totalCount}
                pageIndex={data.data.pageIndex}
                pageSize={data.data.pageSize}
            />
        </div>
    );
}

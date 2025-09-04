import http from "@/lib/http";
import {
    CreateOrderBodyType,
    OrderPagingBodyType,
    OrderResType,
    UpdateOrderStatusBodyType,
} from "@/schemaValidations/order.schema";

// type OrderPagingRes = {
//     data: {
//         items: OrderResType["data"][];
//         totalCount: number;
//         pageIndex: number;
//         pageSize: number;
//     };
//     success: boolean;
//     message: string;
// };

const orderApiRequest = {
    getById: (orderId: string) =>
        http.get<OrderResType>(`/api/order/${orderId}`, {
            credentials: "include",
        }),

    getListByUserId: (userId: string) =>
        http.get<OrderResType[]>(`/api/order/list/${userId}`, {
            credentials: "include",
        }),

    create: (body: CreateOrderBodyType) =>
        http.post<OrderResType>("/api/order", body, {
            credentials: "include",
        }),

    updateStatus: (body: UpdateOrderStatusBodyType) =>
        http.put<OrderResType>("/api/order", body, {
            credentials: "include",
        }),

    getPaging: (pageIndex: number, pageSize: number) =>
        http.get<OrderPagingBodyType>(`/api/order/paging?pageIndex=${pageIndex}&pageSize=${pageSize}`, {
            cache: "no-store",
        }),
};

export default orderApiRequest;

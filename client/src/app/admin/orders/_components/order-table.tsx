"use client";

import { Button } from "@/components/ui/button";
import {
    Table as ShadTable,
    TableBody,
    TableCell,
    TableCaption,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { OrderResType, UpdateOrderStatusBodyType } from "@/schemaValidations/order.schema";
import { useState } from "react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal } from "lucide-react";
import Link from "next/link";
import orderApiRequest from "@/ApiRequest/order";
import { toast } from "sonner";

type Order = OrderResType["data"];
type UpdateOrderReq = UpdateOrderStatusBodyType;

export default function OrderTable({
    data,
    totalCount,
    pageIndex: initialPage,
    pageSize,
}: {
    data: Order[];
    totalCount: number;
    pageIndex: number;
    pageSize: number;
}) {
    const [orders, setOrders] = useState(data);
    const [pageIndex, setPageIndex] = useState(initialPage);
    const [totalAmount, setTotalCount] = useState(totalCount);
    const totalPages = Math.ceil(totalCount / pageSize);
    const [isLoading, setIsLoading] = useState(false);

    const handleChangeStatus = async (orderId: string, action: "Confirm" | "Cancel" | "Complete") => {
        setIsLoading(true);
        try {
            const req: UpdateOrderReq = {
                orderId: orderId,
                status: action,
            };

            const res = await orderApiRequest.updateStatus(req);
            if (res.payload!.success) {
                toast("Cập nhật trạng thái đơn hàng thành công!");

                setOrders((prevOrders) =>
                    prevOrders.map((order) =>
                        order.id === orderId ? { ...order, orderStatus: action } : order
                    )
                );
            } else {
                toast("Cập nhật trạng thái đơn hàng thất bại!");
            }
        } catch (err) {
            console.error(err);
            toast("Cập nhật trạng thái đơn hàng thất bại!");
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading) {
        return <>Loading ...</>;
    }

    return (
        <>
            <ShadTable>
                <TableCaption>
                    Danh sách đơn hàng (Trang {pageIndex}/{totalPages})
                </TableCaption>
                <TableHeader>
                    <TableRow>
                        <TableHead>#</TableHead>
                        <TableHead>Tài khoản</TableHead>
                        <TableHead>Ngày đặt</TableHead>
                        <TableHead>Trạng thái</TableHead>
                        <TableHead>Tổng tiền</TableHead>
                        <TableHead>SĐT</TableHead>
                        <TableHead>Địa chỉ</TableHead>
                        <TableHead>Thanh toán</TableHead>
                        <TableHead className="text-right"></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {orders.map((order, index) => (
                        <TableRow key={order.id}>
                            <TableCell>{(pageIndex - 1) * pageSize + index + 1}</TableCell>
                            <TableCell>{order.username}</TableCell>
                            <TableCell>{new Date(order.orderDate).toLocaleString()}</TableCell>
                            <TableCell>
                                <span
                                    className={`px-2 py-1 rounded text-xs font-medium
                                    ${order.orderStatus === "Pending" ? "bg-yellow-100 text-yellow-800" : ""}
                                    ${order.orderStatus === "Confirm" ? "bg-blue-100 text-blue-800" : ""}
                                    ${order.orderStatus === "Complete" ? "bg-green-100 text-green-800" : ""}
                                    ${order.orderStatus === "Cancel" ? "bg-red-100 text-red-800" : ""}`}
                                >
                                    {order.orderStatus}
                                </span>
                            </TableCell>
                            <TableCell>{order.totalPrice.toLocaleString()} đ</TableCell>
                            <TableCell>{order.phone}</TableCell>
                            <TableCell className="max-w-[200px] truncate">{order.shippingAddress}</TableCell>
                            <TableCell>{order.paymentMethod}</TableCell>
                            <TableCell className="text-right">
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" className="h-8 w-8 p-0">
                                            <span className="sr-only">Open menu</span>
                                            <MoreHorizontal className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuLabel>Hành động</DropdownMenuLabel>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem>
                                            <Link href={`/admin/orders/${order.id}`}>Chi tiết</Link>
                                        </DropdownMenuItem>

                                        {order.orderStatus === "Pending" && (
                                            <>
                                                <DropdownMenuItem
                                                    onClick={() => handleChangeStatus(order.id, "Confirm")}
                                                >
                                                    Xác nhận
                                                </DropdownMenuItem>
                                                <DropdownMenuItem
                                                    className="text-red-600"
                                                    onClick={() => handleChangeStatus(order.id, "Cancel")}
                                                >
                                                    Hủy
                                                </DropdownMenuItem>
                                            </>
                                        )}
                                        {order.orderStatus === "Confirm" && (
                                            <DropdownMenuItem
                                                onClick={() => handleChangeStatus(order.id, "Complete")}
                                            >
                                                Hoàn thành
                                            </DropdownMenuItem>
                                        )}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </ShadTable>

            <div className="flex items-center justify-between mt-4">
                <Button
                    variant="outline"
                    disabled={pageIndex <= 1}
                    onClick={() => setPageIndex((prev) => Math.max(prev - 1, 1))}
                >
                    Prev
                </Button>
                <span>
                    {pageIndex}/{totalPages}
                </span>
                <Button
                    variant="outline"
                    disabled={pageIndex >= totalPages}
                    onClick={() => setPageIndex((prev) => Math.min(prev + 1, totalPages))}
                >
                    Next
                </Button>
            </div>
        </>
    );
}

"use client";

import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { vi } from "date-fns/locale";
import Link from "next/link";
import { OrderResType } from "@/schemaValidations/order.schema";

type Order = OrderResType["data"];

export default function OrderList({ orders }: { orders: Order[] }) {
    if (!orders || orders.length === 0) {
        return <p className="text-center py-6">Bạn chưa có đơn hàng nào.</p>;
    }

    const renderStatus = (status: Order["orderStatus"]) => {
        switch (status) {
            case "Pending":
                return <Badge className="bg-yellow-100 text-yellow-800">Chờ xác nhận</Badge>;
            case "Confirm":
                return <Badge className="bg-blue-100 text-blue-800">Đã xác nhận</Badge>;
            case "Complete":
                return <Badge className="bg-green-100 text-green-800">Hoàn thành</Badge>;
            case "Cancel":
                return <Badge className="bg-red-100 text-red-800">Đã hủy</Badge>;
            default:
                return status;
        }
    };

    return (
        <Card className="p-6">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>#</TableHead>
                        <TableHead>Ngày đặt</TableHead>
                        <TableHead>Trạng thái</TableHead>
                        <TableHead>Tổng tiền</TableHead>
                        <TableHead>Thanh toán</TableHead>
                        <TableHead>Thao tác</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {orders.map((order, index) => (
                        <TableRow key={order.id}>
                            <TableCell>{index + 1}</TableCell>
                            <TableCell>
                                {format(new Date(order.orderDate), "dd/MM/yyyy HH:mm", { locale: vi })}
                            </TableCell>
                            <TableCell>{renderStatus(order.orderStatus)}</TableCell>
                            <TableCell>{order.totalPrice.toLocaleString("vi-VN")} đ</TableCell>
                            <TableCell>{order.paymentMethod}</TableCell>
                            <TableCell>
                                <Link
                                    href={`/order/${order.id}`}
                                    className="text-blue-600 hover:underline text-sm"
                                >
                                    Chi tiết
                                </Link>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </Card>
    );
}

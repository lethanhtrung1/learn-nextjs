"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { UpdateOrderStatusBodyType } from "@/schemaValidations/order.schema";
import orderApiRequest from "@/ApiRequest/order";
import { toast } from "sonner";

type UpdateOrderReq = UpdateOrderStatusBodyType;

export default function OrderActionButtons({
    orderId,
    initialStatus,
    onStatusChange,
}: {
    orderId: string;
    initialStatus: string;
    onStatusChange: (newStatus: string) => void;
}) {
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState(initialStatus);

    const handleAction = async (action: "Confirm" | "Cancel" | "Complete") => {
        setLoading(true);
        try {
            const req: UpdateOrderReq = {
                orderId: orderId,
                status: action,
            };

            const res = await orderApiRequest.updateStatus(req);
            if (res.payload!.success) {
                setStatus(action);
                onStatusChange(action);
                toast("Cập nhật trạng thái đơn hàng thành công!");
            } else {
                toast("Cập nhật trạng thái đơn hàng thất bại!");
            }
        } catch (err) {
            console.error(err);
            toast("Cập nhật trạng thái đơn hàng thất bại!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="mt-6 flex gap-3 justify-end">
            {status === "Pending" && (
                <>
                    <Button
                        onClick={() => handleAction("Confirm")}
                        disabled={loading}
                        className="bg-green-600 hover:bg-green-700 text-white"
                    >
                        Xác nhận
                    </Button>
                    <Button
                        onClick={() => handleAction("Cancel")}
                        disabled={loading}
                        className="bg-red-600 hover:bg-red-700 text-white"
                    >
                        Hủy
                    </Button>
                </>
            )}

            {status === "Confirm" && (
                <Button
                    onClick={() => handleAction("Complete")}
                    disabled={loading}
                    className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                    Hoàn thành
                </Button>
            )}
        </div>
    );
}

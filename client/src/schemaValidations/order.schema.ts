import z from "zod";

export const OrderItemSchema = z.object({
    productId: z.string(),
    productName: z.string(),
    price: z.coerce.number(),
    quantity: z.number(),
});

export type OrderItemType = z.TypeOf<typeof OrderItemSchema>;

export const OrderSchema = z.object({
    id: z.string(),
    userId: z.string(),
    username: z.string(),
    orderDate: z.date(),
    orderStatus: z.string(),
    totalPrice: z.coerce.number(),
    phone: z.string(),
    shippingAddress: z.string(),
    paymentMethod: z.string(),
    items: z.array(OrderItemSchema),
});

export type OrderType = z.TypeOf<typeof OrderSchema>;

export const OrderRes = z.object({
    data: OrderSchema,
    success: z.boolean(),
    message: z.string().optional(),
});

export type OrderResType = z.TypeOf<typeof OrderRes>;

export const CreateOrderBody = z.object({
    userId: z.string(),
    username: z.string().min(1, "Vui lòng nhập họ và tên"),
    email: z.email("Email không hợp lệ"),
    shippingAddress: z.string().min(1, "Vui lòng nhập địa chỉ"),
    phone: z.string().min(1, "Vui lòng nhập số điện thoại"),
});

export type CreateOrderBodyType = z.TypeOf<typeof CreateOrderBody>;

export const UpdateOrderStatus = z.object({
    orderId: z.string(),
    status: z.string(),
});

export type UpdateOrderStatusBodyType = z.TypeOf<typeof UpdateOrderStatus>;

export const OrderPaging = z.object({
    items: z.array(OrderSchema),
    totalCount: z.number,
    pageIndex: z.number,
    pageSize: z.number,
});

export const OrderPagingRes = z.object({
    data: OrderPaging,
    success: z.boolean(),
    message: z.string(),
});

export type OrderPagingBodyType = z.TypeOf<typeof OrderPagingRes>;

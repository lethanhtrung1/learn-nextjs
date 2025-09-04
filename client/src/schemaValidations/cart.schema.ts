import z from "zod";

export const CreateCartBody = z.object({
    userId: z.string(),
    productId: z.string(),
    quantity: z.number(),
});

export type CreateCartBodyType = z.TypeOf<typeof CreateCartBody>;

export const CartItemsSchema = z.object({
    productId: z.string(),
    productName: z.string(),
    price: z.coerce.number(),
    quantity: z.number(),
});

export const CartSchema = z.object({
    userId: z.string(),
    totalPrice: z.coerce.number(),
    items: z.array(CartItemsSchema),
});

export const CartRes = z.object({
    data: CartSchema,
    message: z.string(),
});

export type CartResType = z.TypeOf<typeof CartRes>;

export const UpdateCartBody = z.object({
    userId: z.string(),
    productId: z.string(),
});

export type UpdateCartBodyType = z.TypeOf<typeof UpdateCartBody>;

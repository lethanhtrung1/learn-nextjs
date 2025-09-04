import z from "zod";

export const CheckoutBody = z.object({
    username: z.string(),
    email: z.string(),
    phone: z.string(),
    shippingAddress: z.string(),
});

export type CheckoutBodyType = z.TypeOf<typeof CheckoutBody>;

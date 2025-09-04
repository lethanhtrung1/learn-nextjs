import z from "zod";

export const CreateProductBody = z.object({
    name: z.string().min(1).max(256),
    price: z.coerce.number().positive(),
    description: z.string().max(10000),
    stock: z.coerce.number(),
    imageUrl: z.url(),
});

export type CreateProductBodyType = z.TypeOf<typeof CreateProductBody>;

export const ProductSchema = z.object({
    id: z.string(),
    name: z.string(),
    price: z.number(),
    description: z.string(),
    stock: z.number(),
    imageUrl: z.string(),
    isDeleted: z.boolean(),
});

export const ProductRes = z.object({
    data: ProductSchema,
    message: z.string(),
});

export type ProductResType = z.TypeOf<typeof ProductRes>;

export const ProductListRes = z.object({
    data: z.array(ProductSchema),
    message: z.string(),
});

export type ProductListResType = z.TypeOf<typeof ProductListRes>;

export const UpdateProductBody = CreateProductBody;
export type UpdateProductBodyType = CreateProductBodyType;
export const ProductParams = z.object({
    id: z.string(),
});
export type ProductParamsType = z.TypeOf<typeof ProductParams>;

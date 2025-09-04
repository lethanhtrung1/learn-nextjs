import z from "zod";

export const UserSchema = z.object({
    id: z.string(),
    username: z.string(),
    email: z.string(),
    role: z.string(),
    isActive: z.boolean(),
});

export const UserRes = z.object({
    data: UserSchema,
    message: z.string(),
});

export type USerResType = z.TypeOf<typeof UserRes>;

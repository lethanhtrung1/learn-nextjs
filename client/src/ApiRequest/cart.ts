import http from "@/lib/http";
import { CartResType, CreateCartBodyType, UpdateCartBodyType } from "@/schemaValidations/cart.schema";

const cartApiRequest = {
    get: (id: string) =>
        http.get<CartResType>(`/api/cart/${id}`, {
            credentials: "include",
        }),

    addToCart: (body: CreateCartBodyType) =>
        http.post("/api/cart", body, {
            credentials: "include",
        }),

    plus: (body: UpdateCartBodyType) =>
        http.put("/api/cart/plus", body, {
            credentials: "include",
        }),

    minus: (body: UpdateCartBodyType) =>
        http.put("/api/cart/minus", body, {
            credentials: "include",
        }),

    delete: (userId: string, productId: string) =>
        http.delete<CartResType>(`/api/cart?userId=${userId}&productId=${productId}`),
};

export default cartApiRequest;

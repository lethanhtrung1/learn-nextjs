import http from "@/lib/http";
import {
    CreateProductBodyType,
    ProductResType,
    UpdateProductBodyType,
} from "@/schemaValidations/product.schema";

type productPagingRes = {
    data: {
        items: ProductResType["data"][];
        totalCount: number;
        pageIndex: number;
        pageSize: number;
    };
    success: boolean;
    message: string;
};

const productApiRequest = {
    get: () => http.get("/api/product"),

    getPaging: (pageIndex: number, pageSize: number) =>
        http.get<productPagingRes>(`/api/product?pageIndex=${pageIndex}&pageSize=${pageSize}`, {
            cache: "no-store",
        }),

    getById: (id: string) =>
        http.get<ProductResType>(`/api/product/${id}`, {
            cache: "no-store",
        }),

    getAll: () => http.get("/api/product/all"),

    post: (body: CreateProductBodyType) =>
        http.post<ProductResType>("/api/product", body, {
            credentials: "include",
        }),

    put: (id: string, body: UpdateProductBodyType) =>
        http.put<ProductResType>(`/api/product/${id}`, body, {
            credentials: "include",
        }),

    delete: (id: string) =>
        http.delete(`/api/product/${id}`, {
            credentials: "include",
        }),
};

export default productApiRequest;

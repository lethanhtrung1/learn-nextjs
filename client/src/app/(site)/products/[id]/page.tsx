import productApiRequest from "@/ApiRequest/product";
import React from "react";
import ProductDetailPage from "./product-detail";

export default async function ProductDetail(props: { params: Promise<{ id: string }> }) {
    const params = await props.params;
    const { payload } = await productApiRequest.getById(params.id);

    if (!payload?.data) {
        return <div>Sản phẩm không tồn tại</div>;
    }

    return <ProductDetailPage product={payload?.data} />;
}

import React from "react";
import productApiRequest from "@/ApiRequest/product";
import ProductForm from "../../_components/product-form";

export default async function UpdateProductPage(props: { params: Promise<{ id: string }> }) {
    const params = await props.params;
    const { payload } = await productApiRequest.getById(params.id);

    if (!payload?.data) {
        return <div>Không tìm thấy sản phẩm</div>;
    }

    return <ProductForm product={payload.data} />;
}

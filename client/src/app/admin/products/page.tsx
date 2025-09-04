import { ProductResType } from "@/schemaValidations/product.schema";
import Table from "./_components/table";
// import productApiRequest from "@/ApiRequest/product";

async function fetchProducts(pageIndex: number, pageSize: number) {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/product?pageIndex=${pageIndex}&pageSize=${pageSize}`,
        {
            cache: "no-store",
            headers: {
                "Cache-Control": "no-cache",
            },
        }
    );
    const json: {
        data: {
            items: ProductResType["data"][];
            totalCount: number;
            pageIndex: number;
            pageSize: number;
        };
        success: boolean;
        message: string;
    } = await res.json();
    return json;
}

export default async function ProductPage() {
    const pageIndex = 1;
    const pageSize = 10;

    const json = await fetchProducts(pageIndex, pageSize);

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-4">
                <h1 className="text-2xl font-semibold">Danh sách sản phẩm</h1>
                <a href="/admin/products/add">
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 cursor-pointer">
                        + Thêm sản phẩm
                    </button>
                </a>
            </div>

            <Table
                data={json.data.items}
                totalCount={json.data.totalCount}
                pageIndex={json.data.pageIndex}
                pageSize={json.data.pageSize}
            />
        </div>
    );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
    Table as ShadTable,
    TableBody,
    TableCell,
    TableCaption,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { ProductResType } from "@/schemaValidations/product.schema";
import productApiRequest from "@/ApiRequest/product";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

type Product = ProductResType["data"];

export default function Table({
    data,
    totalCount,
    pageIndex: initialPage,
    pageSize,
}: {
    data: Product[];
    totalCount: number;
    pageIndex: number;
    pageSize: number;
}) {
    const [products, setProducts] = useState(data);
    const router = useRouter();
    const [pageIndex, setPageIndex] = useState(initialPage);
    const [totalAmount, setTotalCount] = useState(totalCount);

    const totalPages = Math.ceil(totalCount / pageSize);

    const handleDelete = async (id: string) => {
        try {
            await productApiRequest.delete(id);
            toast.success("Xóa sản phẩm thành công");
            router.refresh();
        } catch (error: unknown) {
            const e = error as any;
            toast.error(e?.payload?.message || "Xóa sản phẩm thất bại");
        }
    };

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await fetch(
                    `${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/product?pageIndex=${pageIndex}&pageSize=${pageSize}`,
                    { cache: "no-store" }
                );
                const json: {
                    data: {
                        items: Product[];
                        totalCount: number;
                        pageIndex: number;
                        pageSize: number;
                    };
                    success: boolean;
                    message: string;
                } = await res.json();
                setProducts(json.data.items);
                setTotalCount(json.data.totalCount);
            } catch (error) {
                toast.error("Lấy dữ liệu sản phẩm thất bại");
            }
        };

        fetchProduct();
    }, [pageIndex, pageSize]);

    return (
        <>
            <ShadTable>
                <TableCaption>
                    Danh sách sản phẩm (Trang {pageIndex}/{totalPages})
                </TableCaption>
                <TableHeader>
                    <TableRow>
                        <TableHead>#</TableHead>
                        <TableHead>Ảnh</TableHead>
                        <TableHead>Tên sản phẩm</TableHead>
                        <TableHead>Giá</TableHead>
                        <TableHead>Số lượng</TableHead>
                        <TableHead>Mô tả</TableHead>
                        <TableHead className="text-center">Đã xóa</TableHead>
                        <TableHead className="text-right">Hành động</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {products.map((product, index) => (
                        <TableRow key={product.id}>
                            <TableCell>{(pageIndex - 1) * pageSize + index + 1}</TableCell>
                            <TableCell>
                                <Image
                                    src={product.imageUrl}
                                    alt={product.name}
                                    width={80}
                                    height={56}
                                    className="rounded-md object-cover"
                                />
                            </TableCell>
                            <TableCell>{product.name}</TableCell>
                            <TableCell>{product.price.toLocaleString()} đ</TableCell>
                            <TableCell>{product.stock}</TableCell>
                            <TableCell className="max-w-[200px] truncate">{product.description}</TableCell>
                            <TableCell className="text-center">
                                {product.isDeleted ? String.fromCharCode(10003) : ""}
                            </TableCell>
                            <TableCell className="flex gap-2 justify-end">
                                <Link href={`/admin/products/update/${product.id}`}>
                                    <Button variant="outline" size="sm">
                                        Sửa
                                    </Button>
                                </Link>

                                <AlertDialog>
                                    <AlertDialogTrigger asChild>
                                        <Button variant="destructive" size="sm">
                                            Xóa
                                        </Button>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                        <AlertDialogHeader>
                                            <AlertDialogTitle>
                                                Bạn có chắc muốn xóa sản phẩm này không?
                                            </AlertDialogTitle>
                                            <AlertDialogDescription>
                                                Sản phẩm sẽ bị xóa vĩnh viễn!
                                            </AlertDialogDescription>
                                        </AlertDialogHeader>
                                        <AlertDialogFooter>
                                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                                            <AlertDialogAction onClick={() => handleDelete(product.id)}>
                                                Continue
                                            </AlertDialogAction>
                                        </AlertDialogFooter>
                                    </AlertDialogContent>
                                </AlertDialog>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </ShadTable>

            {/* Pagination */}
            <div className="flex items-center justify-between mt-4">
                <Button
                    variant="outline"
                    disabled={pageIndex <= 1}
                    onClick={() => setPageIndex((prev) => Math.max(prev - 1, 1))}
                >
                    Prev
                </Button>
                <span>
                    {pageIndex}/{totalPages}
                </span>
                <Button
                    variant="outline"
                    disabled={pageIndex >= totalPages}
                    onClick={() => setPageIndex((prev) => Math.min(prev + 1, totalPages))}
                >
                    Next
                </Button>
            </div>
        </>
    );
}

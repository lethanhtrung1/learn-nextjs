import CartList from "@/components/pages/cart/cart-list";
import React from "react";

export default function CartPage() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-start py-14 px-4">
            <h1 className="text-5xl font-medium mb-8 text-center">Giỏ hàng</h1>
            <div className="w-full max-w-6xl">
                <CartList />
            </div>
        </div>
    );
}

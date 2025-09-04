import Checkout from "@/components/pages/cart/checkout";
import React from "react";

export default async function CheckoutPage() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-start py-14 px-4">
            <h1 className="text-5xl font-medium mb-8 text-center">Checkout</h1>
            <div className="w-full max-w-6xl">
                <Checkout />
            </div>
        </div>
    );
}

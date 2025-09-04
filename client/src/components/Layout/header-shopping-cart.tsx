import Link from "next/link";
import React from "react";
import { AiOutlineShoppingCart } from "react-icons/ai";

export default function HeaderShoppingCart() {
    return (
        <Link href={"/cart"} className={"relative"}>
            <AiOutlineShoppingCart className={"w-8 h-8"} />
            {/* <div className={"absolute h-full w-full flex items-center top-0 left-0"}>
                <span className="text-xs leading-none -mt-1 ml-4">0</span>
            </div> */}
        </Link>
    );
}

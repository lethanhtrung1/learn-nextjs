import React from "react";
import Link from "next/link";
import { ModeToggle } from "../mode-toggle";
import HeaderShoppingCart from "./header-shopping-cart";
import HeaderAuth from "./header-auth";
import HeaderDropdownMenu from "./header-dropdown-menu";

export default function Header() {
    return (
        <header className="fixed top-0 w-full z-50 shadow bg-background/80 backdrop-blur">
            <div className="container mx-auto flex items-center justify-between h-20 px-6">
                {/* Logo */}
                <Link href="/" className="text-red-700 text-3xl italic font-extrabold tracking-wide">
                    Sport
                </Link>

                {/* Navigation */}
                <nav className="hidden md:flex gap-8 text-lg font-medium">
                    <Link href="/" className="hover:text-red-600 transition-colors">
                        Trang chủ
                    </Link>
                    <Link href="/products" className="hover:text-red-600 transition-colors">
                        Products
                    </Link>
                    <Link href="/" className="hover:text-red-600 transition-colors">
                        About
                    </Link>
                </nav>

                {/* Auth + Theme */}
                <div className="flex items-center gap-6">
                    <HeaderShoppingCart />

                    {/* <HeaderAuth /> */}
                    <HeaderDropdownMenu />
                    {/* <ModeToggle /> */}
                </div>
            </div>
        </header>
    );
}

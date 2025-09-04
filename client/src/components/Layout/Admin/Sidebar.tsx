"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { LayoutDashboard, ShoppingCart, Package, Users, LogOut } from "lucide-react";
import { usePathname } from "next/navigation";

const menuItems = [
    { name: "Dashboard", href: "admin/dashboard", icon: LayoutDashboard },
    { name: "Products", href: "admin/products", icon: Package },
    { name: "Orders", href: "admin/orders", icon: ShoppingCart },
    { name: "Users", href: "admin/users", icon: Users },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="fixed top-0 left-0 w-64 h-screen bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 flex flex-col">
            <div className="p-6 text-xl font-bold">Admin Panel</div>
            <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    const active = pathname.startsWith(item.href);

                    return (
                        <Link
                            key={item.name}
                            href={`/${item.href}`}
                            className={cn(
                                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                                active
                                    ? "bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white"
                                    : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                            )}
                        >
                            <Icon className="w-4 h-4" />
                            {item.name}
                        </Link>
                    );
                })}
            </nav>
            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                <button className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-red-500 transition w-full cursor-pointer">
                    <LogOut className="w-4 h-4" />
                    Đăng xuất
                </button>
            </div>
        </aside>
    );
}

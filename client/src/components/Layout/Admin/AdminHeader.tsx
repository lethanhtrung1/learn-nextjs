"use client";

import { Menu, Bell, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { IoHome } from "react-icons/io5";

export default function AdminHeader() {
    return (
        <header className="sticky top-0 z-50 h-16 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 flex items-center justify-between px-6 shadow-sm">
            <div className="flex items-center gap-3">
                <Button variant="ghost" size="icon" className="lg:hidden">
                    <Menu className="w-5 h-5" />
                </Button>
                <Link href="/" className="font-semibold text-lg hover:text-blue-600 transition-colors">
                    <IoHome className="w-5 h-5" />
                </Link>
            </div>

            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon">
                    <Bell className="w-5 h-5" />
                </Button>
                <div className="flex items-center gap-2">
                    <User className="w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-700 p-1" />
                    <span className="text-sm font-medium">Admin</span>
                </div>
            </div>
        </header>
    );
}

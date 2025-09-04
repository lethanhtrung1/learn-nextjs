import AdminHeader from "@/components/Layout/Admin/AdminHeader";
import Sidebar from "@/components/Layout/Admin/Sidebar";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Admin Panel",
    description: "Quản trị hệ thống",
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen flex">
            <Sidebar />
            <div className="ml-64 flex-1 flex flex-col">
                <AdminHeader />
                <main className="flex-1 px-6 py-4 bg-gray-50 dark:bg-gray-900">{children}</main>
            </div>
        </div>
    );
}

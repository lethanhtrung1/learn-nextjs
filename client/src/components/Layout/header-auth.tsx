"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { DropdownMenuItem, DropdownMenuSeparator } from "../ui/dropdown-menu";
import { useAppContext } from "@/Context/AppProvider";

export default function HeaderAuth() {
    const router = useRouter();
    const { user } = useAppContext();

    const handleLogout = async () => {
        try {
            await fetch(`${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/auth/logout`, {
                method: "POST",
                credentials: "include",
            });
            router.push("/login");
        } catch (err) {
            console.error("Logout failed", err);
        } finally {
            router.refresh();
        }
    };

    if (!user?.id) {
        return (
            <>
                <DropdownMenuItem asChild>
                    <Link href="/login" className="w-full cursor-pointer">
                        Đăng nhập
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                    <Link href="/register" className="w-full cursor-pointer">
                        Đăng ký
                    </Link>
                </DropdownMenuItem>
            </>
        );
    }

    return (
        <>
            {user!.role === "admin" && (
                <DropdownMenuItem asChild>
                    <Link href="/admin" className="w-full cursor-pointer">
                        Admin
                    </Link>
                </DropdownMenuItem>
            )}
            <DropdownMenuSeparator />
            <DropdownMenuItem>Tài khoản</DropdownMenuItem>
            <DropdownMenuItem>
                <Link href="/order/my-order" className="w-full cursor-pointer">
                    Đơn hàng của bạn
                </Link>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handleLogout} className="cursor-pointer">
                Đăng xuất
            </DropdownMenuItem>
        </>
    );
}

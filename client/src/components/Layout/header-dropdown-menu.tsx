"use client";

import { RxHamburgerMenu } from "react-icons/rx";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import HeaderAuth from "./header-auth";

export default function HeaderDropdownMenu() {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger>
                <RxHamburgerMenu className="w-8 h-8 cursor-pointer" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="-translate-x-1/3 min-w-[200px]">
                <DropdownMenuLabel>TÀI KHOẢN</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <HeaderAuth />
            </DropdownMenuContent>
        </DropdownMenu>
    );
}

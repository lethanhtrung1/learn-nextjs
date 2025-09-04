import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const privatePaths = ["/product"];
const authPaths = ["/login", "/register"];

export function middleware(request: NextRequest) {
    const pathName = request.nextUrl.pathname;
    const accessToken = request.cookies.get("accessToken")?.value;

    const role = request.cookies.get("role")?.value;

    if (privatePaths.some((path) => pathName.startsWith(path)) && !accessToken) {
        return NextResponse.redirect(new URL("/login", request.url));
    }

    if (authPaths.some((path) => pathName.startsWith(path)) && accessToken) {
        return NextResponse.redirect(new URL("/", request.url));
    }

    if (request.nextUrl.pathname.startsWith("/admin") && role !== "admin") {
        return NextResponse.redirect(new URL("/", request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/login", "/register", "/product", "/admin/:path*"],
};

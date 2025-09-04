import authServerApiRequest from "@/ApiRequest/authServer";
import { cookies } from "next/headers";

export async function POST(request: Request) {
    const res = await request.json();
    const force = res.force as boolean | undefined;
    if (force) {
        return Response.json(
            {
                message: "Buộc đăng xuất thành công",
            },
            {
                status: 200,
                headers: {
                    "Set-Cookie": `accessToken=; Path=/; HttpOnly`,
                },
            }
        );
    }

    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken");
    if (!accessToken) {
        return Response.json({ message: "Không nhận được access token" }, { status: 400 });
    }

    try {
        const result = await authServerApiRequest.logoutFromNextServerToServer();
        return Response.json(result.payload, {
            status: 200,
            headers: {
                "Set-Cookie": `accessToken=; Path=/; HttpOnly`,
            },
        });
    } catch (error) {
        return Response.json({ message: "Lỗi không xác định" }, { status: 500 });
    }
}

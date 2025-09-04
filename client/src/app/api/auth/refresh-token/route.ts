import authServerApiRequest from "@/ApiRequest/authServer";
import { cookies } from "next/headers";

export async function POST(request: Request) {
    // console.log("Refresh");
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken");
    if (!accessToken) {
        return Response.json({ message: "Không nhận được access token" }, { status: 401 });
    }
    try {
        const res = await authServerApiRequest.refreshTokenFromNextServerToServer();
        const newExpires = res.payload?.data.expires;

        return Response.json(res.payload, {
            status: 200,
            headers: {
                "Set-Cookie": `accessToken=${res.payload?.data.accessToken}; Expires=${newExpires}; Path=/; HttpOnly; Secure`,
            },
        });
    } catch (error) {
        // console.error("Refresh error", error);
        return Response.json({ message: "Refresh token failed", error: String(error) }, { status: 500 });
    }
}

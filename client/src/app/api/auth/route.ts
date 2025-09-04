export async function POST(request: Request) {
    const res = await request.json();
    const accessToken = res.accessToken;
    const expires = res.expires;

    if (!accessToken) {
        return Response.json({ message: "Không nhận được access token" }, { status: 400 });
    }

    const expiresDate = new Date(expires).toUTCString();

    return Response.json(res, {
        status: 200,
        headers: {
            "Set-Cookie": `accessToken=${accessToken}; Expires=${expiresDate}; Path=/; HttpOnly; Secure`,
        },
    });
}

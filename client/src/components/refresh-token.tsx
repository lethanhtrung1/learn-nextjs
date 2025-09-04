"use client";

import { useAppContext } from "@/Context/AppProvider";
import { RefreshTokenResType } from "@/schemaValidations/auth.schema";
import { differenceInMinutes } from "date-fns";
import { useEffect } from "react";

export default function RefreshToken() {
    const { expires, setExpires } = useAppContext();

    useEffect(() => {
        const interval = setInterval(async () => {
            if (!expires) return;
            const now = new Date();
            const expiresToken = new Date(expires);
            const diffMinutes = differenceInMinutes(expiresToken, now);

            if (diffMinutes <= 20) {
                try {
                    const res = await fetch(
                        `${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/auth/refresh-token`,
                        {
                            method: "POST",
                            credentials: "include",
                        }
                    );
                    const payload = await res.json();
                    setExpires((payload as RefreshTokenResType).data.expires);
                } catch (err) {
                    throw err;
                }
            }
        }, 1000 * 60 * 10);
        return () => clearInterval(interval);
    }, []);

    return null;
}

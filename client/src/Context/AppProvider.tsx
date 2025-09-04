"use client";

import { USerResType } from "@/schemaValidations/user.schema";
import { createContext, useContext, useState } from "react";

type User = USerResType["data"];

const AppContext = createContext<{
    user: User | null;
    setUser: (user: User | null) => void;
    expires: string | null;
    setExpires: (expires: string | null) => void;
}>({
    user: null,
    setUser: () => {},
    expires: null,
    setExpires: () => {},
});

export const useAppContext = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error("useAppContext must be used within an AppProvider");
    }
    return context;
};

export default function AppProvider({
    children,
    user: userProp,
    expires: expiresProp,
}: {
    children: React.ReactNode;
    user: User | null;
    expires?: string;
}) {
    const [user, setUser] = useState<User | null>(userProp);
    const [expires, setExpires] = useState<string | null>(expiresProp ?? null);

    return (
        <>
            <AppContext.Provider value={{ user, setUser, expires, setExpires }}>
                {children}
            </AppContext.Provider>
        </>
    );
}

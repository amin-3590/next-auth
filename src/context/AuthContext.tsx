"use client";

import { me } from "@/action/auth";
import { createContext, useEffect, useState } from "react";


interface User {
    id?: number;
    name?: string;
    email?: string;
}

interface AuthContextProps {
    user: User | null;
    loginContext: (user: User) => void;
    logoutContext: () => void;
}

export const AuthContext = createContext<AuthContextProps>({
    user: null,
    loginContext: () => { },
    logoutContext: () => { }
});



export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const cheackData = async () => {
            const data = await me()

            if (data.error) {
                setUser(null)
            } else {
                setUser(data.user)
            }
        }

        cheackData()
    }, [])

    const loginContext = (user: User) => {
        setUser(user);
    };

    const logoutContext = () => {
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loginContext, logoutContext }}>
            {children}
        </AuthContext.Provider>
    )
}

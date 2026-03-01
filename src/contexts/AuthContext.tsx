"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useRouter, usePathname } from "next/navigation";

// For demo purposes, we define a simple User type
export interface User {
    id: string;
    name: string;
    email: string;
    avatar: string;
    role: "student" | "employer";
}

interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    login: (userData: Omit<User, "id">) => void;
    signup: (userData: Omit<User, "id">) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();
    const pathname = usePathname();

    // Load user from localStorage on mount
    useEffect(() => {
        const storedUser = localStorage.getItem("j4u_user");
        if (storedUser) {
            try {
                setUser(JSON.parse(storedUser));
            } catch (e) {
                console.error("Failed to parse stored user", e);
                localStorage.removeItem("j4u_user");
            }
        }
        setIsLoading(false);
    }, []);

    const login = (userData: Omit<User, "id">) => {
        const newUser: User = {
            ...userData,
            id: Math.random().toString(36).substring(2, 9),
        };
        setUser(newUser);
        localStorage.setItem("j4u_user", JSON.stringify(newUser));

        if (newUser.role === "employer") {
            router.push("/employer");
        } else {
            router.push("/");
        }
    };

    const signup = (userData: Omit<User, "id">) => {
        // In a real app, you would make an API call here.
        // For now, we just log them in immediately after signup.
        login(userData);
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("j4u_user");
        // Only redirect if they are on a protected page
        // For simplicity, we can redirect to login whenever they log out.
        router.push("/login");
    };

    return (
        <AuthContext.Provider value={{ user, isLoading, login, signup, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}

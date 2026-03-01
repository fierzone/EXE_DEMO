"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
    const { user, isLoading } = useAuth();
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        if (!isLoading && !user) {
            // Include a 'redirect' query parameter if you want to send them back here post-login
            router.push(`/login?redirect=${encodeURIComponent(pathname)}`);
        }
    }, [user, isLoading, router, pathname]);

    // Show loading spinner while checking auth status
    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 rounded-full border-4 border-slate-200 border-t-primary animate-spin"></div>
                    <p className="text-slate-500 font-medium">Đang kiểm tra thông tin đăng nhập...</p>
                </div>
            </div>
        );
    }

    // If authenticated, render children
    if (user) {
        return <>{children}</>;
    }

    // This case only hits briefly during the redirect
    return null;
}

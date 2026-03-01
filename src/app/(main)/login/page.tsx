"use client";

import Link from "next/link";
import { useState, FormEvent } from "react";
import { useAuth } from "@/contexts/AuthContext";

export default function LoginPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [rememberMe, setRememberMe] = useState(false);
    const [role, setRole] = useState<"student" | "employer">("student");

    const { login } = useAuth();

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();

        if (!email || !password) {
            alert("Vui lòng nhập đầy đủ thông tin!");
            return;
        }

        // Mock login
        login({
            name: email.split("@")[0] || "User",
            email: email,
            avatar: role === "employer"
                ? "https://ui-avatars.com/api/?name=Company&background=0D8ABC&color=fff"
                : `https://i.pravatar.cc/150?u=${email}`,
            role: role
        });
    };

    return (
        <div className="min-h-screen flex">
            {/* Left Panel - Branding */}
            <div className="hidden lg:flex lg:w-[55%] relative bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 overflow-hidden">
                {/* Animated Background Elements */}
                <div className="absolute inset-0">
                    <div className="absolute top-20 left-20 w-72 h-72 bg-primary/20 rounded-full blur-[120px] animate-float"></div>
                    <div className="absolute bottom-32 right-16 w-96 h-96 bg-blue-500/10 rounded-full blur-[150px] animate-float-delayed"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[200px]"></div>

                    {/* Grid Pattern */}
                    <div className="absolute inset-0 opacity-[0.03]"
                        style={{
                            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                            backgroundSize: '60px 60px'
                        }}
                    ></div>
                </div>

                <div className="relative z-10 flex flex-col justify-between p-16 w-full">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3 group w-fit">
                        <div className="bg-primary p-2.5 rounded-2xl group-hover:rotate-12 transition-transform shadow-lg shadow-primary/30">
                            <span className="material-symbols-outlined text-white text-2xl font-black">rocket_launch</span>
                        </div>
                        <h1 className="text-3xl font-black tracking-tighter text-white italic">J4U</h1>
                    </Link>

                    {/* Center Content */}
                    <div className="space-y-8 max-w-lg">
                        <div className="space-y-6">
                            <h2 className="text-5xl xl:text-6xl font-black text-white leading-[1.1] tracking-tight">
                                Biến kỹ năng thành
                                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-primary to-cyan-400">
                                    thu nhập thực tế
                                </span>
                            </h2>
                            <p className="text-xl text-blue-200/70 leading-relaxed font-medium">
                                Nền tảng kết nối sinh viên FPT với các công việc ngắn hạn uy tín từ doanh nghiệp.
                            </p>
                        </div>

                        {/* Stats */}
                        <div className="flex gap-10 pt-4">
                            <div>
                                <p className="text-3xl font-black text-white">12K+</p>
                                <p className="text-sm text-blue-300/60 font-semibold mt-1">Sinh viên</p>
                            </div>
                            <div>
                                <p className="text-3xl font-black text-white">500+</p>
                                <p className="text-sm text-blue-300/60 font-semibold mt-1">Doanh nghiệp</p>
                            </div>
                            <div>
                                <p className="text-3xl font-black text-white">2.5B+</p>
                                <p className="text-sm text-blue-300/60 font-semibold mt-1">VNĐ đã chi trả</p>
                            </div>
                        </div>
                    </div>

                    {/* Testimonial */}
                    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 max-w-lg">
                        <div className="flex gap-1 mb-3">
                            {[1, 2, 3, 4, 5].map(i => (
                                <span key={i} className="material-symbols-outlined text-amber-400 text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                            ))}
                        </div>
                        <p className="text-white/80 text-sm leading-relaxed font-medium italic">
                            &ldquo;J4U giúp mình kiếm được 5 triệu/tháng chỉ với thời gian rảnh. Quy trình đơn giản, thanh toán nhanh!&rdquo;
                        </p>
                        <div className="flex items-center gap-3 mt-4">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-cyan-400 flex items-center justify-center text-white font-black text-sm">TN</div>
                            <div>
                                <p className="text-white font-bold text-sm">Trần Nhật</p>
                                <p className="text-blue-300/50 text-xs font-medium">Sinh viên FPT - K19</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Panel - Login Form */}
            <div className="flex-1 flex flex-col min-h-screen bg-white">
                {/* Top Bar (mobile) */}
                <div className="lg:hidden flex items-center justify-between p-6 border-b border-slate-100">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="bg-primary p-1.5 rounded-xl">
                            <span className="material-symbols-outlined text-white text-xl font-black">rocket_launch</span>
                        </div>
                        <h1 className="text-2xl font-black tracking-tighter text-slate-900 italic">J4U</h1>
                    </Link>
                    <Link href="/signup" className="text-sm font-bold text-primary hover:underline">
                        Đăng ký
                    </Link>
                </div>

                <div className="flex-1 flex items-center justify-center px-6 sm:px-12 lg:px-16 xl:px-24 py-12">
                    <div className="w-full max-w-md">
                        {/* Header */}
                        <div className="mb-10">
                            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-3">
                                Chào mừng trở lại 👋
                            </h2>
                            <p className="text-slate-500 font-medium text-lg">
                                Đăng nhập để tiếp tục kiếm tiền cùng J4U.
                            </p>
                        </div>

                        {/* Social Login */}
                        <div className="grid grid-cols-2 gap-3 mb-8">
                            <button className="flex items-center justify-center gap-3 bg-white border-2 border-slate-100 hover:border-slate-200 hover:bg-slate-50 py-3.5 px-4 rounded-2xl transition-all group shadow-sm">
                                <svg className="w-5 h-5" viewBox="0 0 24 24">
                                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                                </svg>
                                <span className="font-bold text-slate-700 text-sm">Google</span>
                            </button>
                            <button className="flex items-center justify-center gap-3 bg-white border-2 border-slate-100 hover:border-slate-200 hover:bg-slate-50 py-3.5 px-4 rounded-2xl transition-all group shadow-sm">
                                <svg className="w-5 h-5 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                </svg>
                                <span className="font-bold text-slate-700 text-sm">Facebook</span>
                            </button>
                        </div>

                        {/* Role Switcher */}
                        <div className="bg-slate-100 p-1.5 rounded-2xl flex items-center mb-8 relative z-10">
                            <button
                                onClick={() => setRole("student")}
                                className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all duration-300 ${role === "student" ? "bg-white text-primary shadow-sm" : "text-slate-500 hover:text-slate-700 hover:bg-slate-200/50"}`}
                            >
                                Sinh viên FPT
                            </button>
                            <button
                                onClick={() => setRole("employer")}
                                className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all duration-300 ${role === "employer" ? "bg-primary text-white shadow-md shadow-primary/20" : "text-slate-500 hover:text-slate-700 hover:bg-slate-200/50"}`}
                            >
                                Nhà tuyển dụng
                            </button>
                        </div>

                        {/* Divider */}
                        <div className="relative mb-6">
                            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
                            <span className="relative bg-white px-4 text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center justify-center">
                                Hoặc bằng Email
                            </span>
                        </div>

                        {/* Form */}
                        <form className="space-y-5" onSubmit={handleSubmit}>
                            {/* Email */}
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-700 px-1">Email</label>
                                <div className="relative group">
                                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors text-xl">mail</span>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={e => setEmail(e.target.value)}
                                        placeholder="name@example.com"
                                        className="w-full bg-slate-50 border-2 border-slate-100 focus:border-primary focus:bg-white rounded-2xl py-3.5 pl-12 pr-4 outline-none transition-all font-medium text-slate-700 placeholder:text-slate-300"
                                    />
                                </div>
                            </div>

                            {/* Password */}
                            <div className="space-y-2">
                                <div className="flex justify-between px-1">
                                    <label className="text-sm font-semibold text-slate-700">Mật khẩu</label>
                                    <Link href="#" className="text-sm font-semibold text-primary hover:text-blue-700 transition-colors">Quên mật khẩu?</Link>
                                </div>
                                <div className="relative group">
                                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors text-xl">lock</span>
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={e => setPassword(e.target.value)}
                                        placeholder="Nhập mật khẩu"
                                        className="w-full bg-slate-50 border-2 border-slate-100 focus:border-primary focus:bg-white rounded-2xl py-3.5 pl-12 pr-12 outline-none transition-all font-medium text-slate-700 placeholder:text-slate-300"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                                    >
                                        <span className="material-symbols-outlined text-xl">
                                            {showPassword ? "visibility" : "visibility_off"}
                                        </span>
                                    </button>
                                </div>
                            </div>

                            {/* Remember me */}
                            <label className="flex items-center gap-3 cursor-pointer group px-1">
                                <div className="relative">
                                    <input
                                        type="checkbox"
                                        checked={rememberMe}
                                        onChange={e => setRememberMe(e.target.checked)}
                                        className="sr-only peer"
                                    />
                                    <div className="w-5 h-5 rounded-lg border-2 border-slate-200 peer-checked:border-primary peer-checked:bg-primary transition-all flex items-center justify-center">
                                        {rememberMe && <span className="material-symbols-outlined text-white text-sm font-black">check</span>}
                                    </div>
                                </div>
                                <span className="text-sm font-medium text-slate-500 group-hover:text-slate-700 transition-colors">Ghi nhớ đăng nhập</span>
                            </label>

                            {/* Submit */}
                            <button
                                type="submit"
                                className="w-full bg-primary hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 active:translate-y-0 transition-all text-base mt-2 flex items-center justify-center gap-2"
                            >
                                Đăng nhập
                                <span className="material-symbols-outlined text-lg">arrow_forward</span>
                            </button>
                        </form>

                        {/* Sign up link */}
                        <div className="mt-10 text-center">
                            <p className="text-slate-500 font-medium">
                                Chưa có tài khoản?{" "}
                                <Link href="/signup" className="text-primary font-bold hover:text-blue-700 transition-colors">
                                    Đăng ký miễn phí
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>

                {/* Bottom */}
                <div className="px-6 py-4 border-t border-slate-50 text-center">
                    <p className="text-xs text-slate-400 font-medium">
                        © 2026 J4U - Jobs for You. Nền tảng dành cho sinh viên Việt Nam.
                    </p>
                </div>
            </div>
        </div>
    );
}

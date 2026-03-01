"use client";

import Link from "next/link";
import { useState, FormEvent } from "react";
import { useAuth } from "@/contexts/AuthContext";

export default function SignupPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [agreeTerms, setAgreeTerms] = useState(false);
    const [role, setRole] = useState<"student" | "employer">("student");

    const { signup } = useAuth();

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();

        if (!fullName || !email || !phone || !password) {
            alert("Vui lòng nhập đầy đủ thông tin!");
            return;
        }

        if (!agreeTerms) {
            alert("Bạn cần đồng ý với điều khoản dịch vụ!");
            return;
        }

        // Mock signup
        signup({
            name: fullName,
            email: email,
            avatar: role === "employer"
                ? "https://ui-avatars.com/api/?name=Company&background=0D8ABC&color=fff"
                : `https://i.pravatar.cc/150?u=${email}`,
            role: role
        });
    };

    // Password strength calculation
    const getPasswordStrength = () => {
        if (!password) return { level: 0, label: "", color: "" };
        let score = 0;
        if (password.length >= 6) score++;
        if (password.length >= 10) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;

        if (score <= 1) return { level: 1, label: "Yếu", color: "bg-red-500" };
        if (score <= 2) return { level: 2, label: "Trung bình", color: "bg-amber-500" };
        if (score <= 3) return { level: 3, label: "Khá", color: "bg-blue-500" };
        return { level: 4, label: "Mạnh", color: "bg-green-500" };
    };

    const strength = getPasswordStrength();

    return (
        <div className="min-h-screen flex">
            {/* Left Panel - Branding */}
            <div className="hidden lg:flex lg:w-[55%] relative bg-gradient-to-br from-primary via-blue-600 to-cyan-500 overflow-hidden">
                {/* Animated Background */}
                <div className="absolute inset-0">
                    <div className="absolute top-20 right-20 w-72 h-72 bg-white/10 rounded-full blur-[120px] animate-float"></div>
                    <div className="absolute bottom-32 left-16 w-96 h-96 bg-blue-300/10 rounded-full blur-[150px] animate-float-delayed"></div>
                    <div className="absolute top-1/2 left-1/3 w-[500px] h-[500px] bg-white/5 rounded-full blur-[200px]"></div>

                    {/* Dot Pattern */}
                    <div className="absolute inset-0 opacity-[0.06]"
                        style={{
                            backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.5) 1px, transparent 1px)`,
                            backgroundSize: '30px 30px'
                        }}
                    ></div>
                </div>

                <div className="relative z-10 flex flex-col justify-between p-16 w-full">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3 group w-fit">
                        <div className="bg-white/20 backdrop-blur-md p-2.5 rounded-2xl group-hover:rotate-12 transition-transform border border-white/20">
                            <span className="material-symbols-outlined text-white text-2xl font-black">rocket_launch</span>
                        </div>
                        <h1 className="text-3xl font-black tracking-tighter text-white italic">J4U</h1>
                    </Link>

                    {/* Center Content */}
                    <div className="space-y-8 max-w-lg">
                        <h2 className="text-5xl xl:text-6xl font-black text-white leading-[1.1] tracking-tight">
                            Bắt đầu hành trình
                            <span className="block text-white/80">
                                kiếm tiền thông minh
                            </span>
                        </h2>
                        <p className="text-xl text-white/70 leading-relaxed font-medium">
                            Chỉ cần 30 giây để tạo tài khoản. Không cần CV, chỉ cần bạn có kỹ năng.
                        </p>

                        {/* Features */}
                        <div className="space-y-4 pt-4">
                            {[
                                { icon: "bolt", text: "Đăng ký nhanh, miễn phí 100%" },
                                { icon: "verified", text: "Kết nối với 500+ doanh nghiệp uy tín" },
                                { icon: "payments", text: "Thanh toán nhanh chóng, an toàn" },
                                { icon: "school", text: "Ưu tiên dành cho sinh viên FPT" },
                            ].map((item) => (
                                <div key={item.icon} className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center border border-white/10 shrink-0">
                                        <span className="material-symbols-outlined text-white text-lg">{item.icon}</span>
                                    </div>
                                    <p className="text-white/80 font-semibold">{item.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Trust badges */}
                    <div className="flex items-center gap-6">
                        <div className="flex -space-x-3">
                            {[1, 2, 3, 4, 5].map(i => (
                                <div key={i} className="w-10 h-10 rounded-full border-3 border-primary bg-white/20 backdrop-blur-md overflow-hidden ring-2 ring-white/10">
                                    <img src={`https://i.pravatar.cc/80?u=${i + 30}`} alt="" className="w-full h-full object-cover" />
                                </div>
                            ))}
                        </div>
                        <div>
                            <p className="text-white font-bold text-sm">12,000+ sinh viên đã tham gia</p>
                            <div className="flex gap-0.5 mt-1">
                                {[1, 2, 3, 4, 5].map(i => (
                                    <span key={i} className="material-symbols-outlined text-amber-300 text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                                ))}
                                <span className="text-white/60 text-xs font-bold ml-1">4.9/5</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Panel - Signup Form */}
            <div className="flex-1 flex flex-col min-h-screen bg-white">
                {/* Top Bar (mobile) */}
                <div className="lg:hidden flex items-center justify-between p-6 border-b border-slate-100">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="bg-primary p-1.5 rounded-xl">
                            <span className="material-symbols-outlined text-white text-xl font-black">rocket_launch</span>
                        </div>
                        <h1 className="text-2xl font-black tracking-tighter text-slate-900 italic">J4U</h1>
                    </Link>
                    <Link href="/login" className="text-sm font-bold text-primary hover:underline">
                        Đăng nhập
                    </Link>
                </div>

                <div className="flex-1 flex items-center justify-center px-6 sm:px-12 lg:px-16 xl:px-24 py-8">
                    <div className="w-full max-w-md">
                        {/* Header */}
                        <div className="mb-8">
                            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-3">
                                Tạo tài khoản mới ✨
                            </h2>
                            <p className="text-slate-500 font-medium text-lg">
                                Gia nhập cộng đồng J4U chỉ trong vài bước.
                            </p>
                        </div>

                        {/* Role Selection */}
                        <div className="flex bg-slate-100 rounded-2xl p-1.5 mb-8">
                            <button
                                type="button"
                                onClick={() => setRole("student")}
                                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all ${role === "student"
                                    ? "bg-white text-slate-900 shadow-sm"
                                    : "text-slate-500 hover:text-slate-700"
                                    }`}
                            >
                                <span className="material-symbols-outlined text-lg">school</span>
                                Sinh viên
                            </button>
                            <button
                                type="button"
                                onClick={() => setRole("employer")}
                                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all ${role === "employer"
                                    ? "bg-white text-slate-900 shadow-sm"
                                    : "text-slate-500 hover:text-slate-700"
                                    }`}
                            >
                                <span className="material-symbols-outlined text-lg">business</span>
                                Doanh nghiệp
                            </button>
                        </div>

                        {/* Social Login */}
                        <div className="grid grid-cols-2 gap-3 mb-6">
                            <button className="flex items-center justify-center gap-3 bg-white border-2 border-slate-100 hover:border-slate-200 hover:bg-slate-50 py-3 px-4 rounded-2xl transition-all shadow-sm">
                                <svg className="w-5 h-5" viewBox="0 0 24 24">
                                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                                </svg>
                                <span className="font-bold text-slate-700 text-sm">Google</span>
                            </button>
                            <button className="flex items-center justify-center gap-3 bg-white border-2 border-slate-100 hover:border-slate-200 hover:bg-slate-50 py-3 px-4 rounded-2xl transition-all shadow-sm">
                                <svg className="w-5 h-5 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                </svg>
                                <span className="font-bold text-slate-700 text-sm">Facebook</span>
                            </button>
                        </div>

                        {/* Divider */}
                        <div className="relative mb-6">
                            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
                            <span className="relative bg-white px-4 text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center justify-center">
                                Hoặc điền thông tin
                            </span>
                        </div>

                        {/* Form */}
                        <form className="space-y-4" onSubmit={handleSubmit}>
                            {/* Full Name */}
                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-slate-700 px-1">Họ và tên</label>
                                <div className="relative group">
                                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors text-xl">person</span>
                                    <input
                                        type="text"
                                        value={fullName}
                                        onChange={e => setFullName(e.target.value)}
                                        placeholder="Nguyễn Văn A"
                                        className="w-full bg-slate-50 border-2 border-slate-100 focus:border-primary focus:bg-white rounded-2xl py-3.5 pl-12 pr-4 outline-none transition-all font-medium text-slate-700 placeholder:text-slate-300"
                                    />
                                </div>
                            </div>

                            {/* Email */}
                            <div className="space-y-1.5">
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

                            {/* Phone */}
                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-slate-700 px-1">Số điện thoại</label>
                                <div className="relative group">
                                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors text-xl">phone</span>
                                    <input
                                        type="tel"
                                        value={phone}
                                        onChange={e => setPhone(e.target.value)}
                                        placeholder="0912 345 678"
                                        className="w-full bg-slate-50 border-2 border-slate-100 focus:border-primary focus:bg-white rounded-2xl py-3.5 pl-12 pr-4 outline-none transition-all font-medium text-slate-700 placeholder:text-slate-300"
                                    />
                                </div>
                            </div>

                            {/* Password */}
                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-slate-700 px-1">Mật khẩu</label>
                                <div className="relative group">
                                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors text-xl">lock</span>
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={e => setPassword(e.target.value)}
                                        placeholder="Tối thiểu 6 ký tự"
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

                                {/* Password Strength Bar */}
                                {password && (
                                    <div className="px-1 pt-1">
                                        <div className="flex gap-1.5 mb-1.5">
                                            {[1, 2, 3, 4].map(i => (
                                                <div
                                                    key={i}
                                                    className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${i <= strength.level ? strength.color : "bg-slate-100"
                                                        }`}
                                                ></div>
                                            ))}
                                        </div>
                                        <p className={`text-xs font-semibold ${strength.level <= 1 ? "text-red-500" : strength.level <= 2 ? "text-amber-500" : strength.level <= 3 ? "text-blue-500" : "text-green-500"
                                            }`}>
                                            Độ mạnh: {strength.label}
                                        </p>
                                    </div>
                                )}
                            </div>

                            {/* Terms */}
                            <label className="flex gap-3 cursor-pointer group px-1 pt-1">
                                <div className="relative shrink-0 mt-0.5">
                                    <input
                                        type="checkbox"
                                        checked={agreeTerms}
                                        onChange={e => setAgreeTerms(e.target.checked)}
                                        className="sr-only peer"
                                    />
                                    <div className="w-5 h-5 rounded-lg border-2 border-slate-200 peer-checked:border-primary peer-checked:bg-primary transition-all flex items-center justify-center">
                                        {agreeTerms && <span className="material-symbols-outlined text-white text-sm font-black">check</span>}
                                    </div>
                                </div>
                                <span className="text-xs font-medium text-slate-500 leading-relaxed">
                                    Tôi đồng ý với{" "}
                                    <Link href="#" className="text-primary hover:underline font-bold">Điều khoản dịch vụ</Link>{" "}
                                    và{" "}
                                    <Link href="#" className="text-primary hover:underline font-bold">Chính sách bảo mật</Link>{" "}
                                    của J4U.
                                </span>
                            </label>

                            {/* Submit */}
                            <button
                                type="submit"
                                className="w-full bg-primary hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 active:translate-y-0 transition-all text-base mt-1 flex items-center justify-center gap-2"
                            >
                                Tạo tài khoản
                                <span className="material-symbols-outlined text-lg">arrow_forward</span>
                            </button>
                        </form>

                        {/* Login link */}
                        <div className="mt-8 text-center">
                            <p className="text-slate-500 font-medium">
                                Đã có tài khoản?{" "}
                                <Link href="/login" className="text-primary font-bold hover:text-blue-700 transition-colors">
                                    Đăng nhập ngay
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

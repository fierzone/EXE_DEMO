"use client";

import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/contexts/AuthContext";

export default function Header() {
    const { user, logout } = useAuth();

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-md">
            <div className="max-w-[1440px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
                {/* Left Side: Logo & Main Nav */}
                <div className="flex items-center gap-10">
                    <Link href="/" className="flex items-center gap-2 shrink-0 group">
                        <div className="bg-primary p-2 rounded-2xl group-hover:rotate-12 transition-transform shadow-lg shadow-primary/20">
                            <span className="material-symbols-outlined text-white text-2xl font-black">rocket_launch</span>
                        </div>
                        <h1 className="text-3xl font-black tracking-tighter text-primary italic">J4U</h1>
                    </Link>

                    <nav className="hidden lg:flex items-center gap-8">
                        <Link href="/jobs" className="text-[11px] font-black text-slate-400 hover:text-primary transition-all uppercase tracking-[0.2em] italic">Marketplace</Link>
                        <Link href="/leaderboard" className="text-[11px] font-black text-slate-400 hover:text-primary transition-all uppercase tracking-[0.2em] italic">Top Builders</Link>
                        <Link href="/employer" className="text-[11px] font-black text-slate-400 hover:text-primary transition-all uppercase tracking-[0.2em] italic">For Business</Link>
                    </nav>
                </div>

                {/* Search Bar */}
                <form action="/jobs" method="GET" className="flex-1 max-w-xl relative hidden md:block group">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">search</span>
                    <input
                        name="q"
                        className="w-full bg-slate-100 border-none rounded-xl py-2 pl-10 pr-4 focus:ring-2 focus:ring-primary/20 text-sm transition-all outline-none"
                        placeholder="Tìm kiếm công việc, kỹ năng..."
                        type="text"
                        autoComplete="off"
                    />
                    <button type="submit" className="hidden">Search</button>
                </form>

                {/* Right Actions */}
                <div className="flex items-center gap-3 shrink-0">
                    <Link href="/employer/post-job" className="hidden sm:flex bg-secondary hover:bg-green-600 text-white font-bold py-2 px-4 rounded-xl transition-colors items-center gap-2 text-sm shadow-sm">
                        <span className="material-symbols-outlined text-lg">add_circle</span>
                        Đăng việc
                    </Link>

                    <div className="h-6 w-[1px] bg-slate-200 mx-1 hidden sm:block"></div>

                    {user ? (
                        <>
                            <Link href="/messages" className="relative p-2 text-slate-600 hover:bg-slate-100 rounded-full transition-colors hidden sm:flex">
                                <span className="material-symbols-outlined">chat_bubble</span>
                                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                            </Link>

                            <Link href="/notifications" className="relative p-2 text-slate-600 hover:bg-slate-100 rounded-full transition-colors hidden sm:flex">
                                <span className="material-symbols-outlined">notifications</span>
                            </Link>

                            <div className="relative group cursor-pointer ml-1">
                                <div className="flex items-center gap-2 p-1 pr-3 hover:bg-slate-100 rounded-full transition-colors">
                                    <div className="w-9 h-9 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center overflow-hidden">
                                        <img alt="User Avatar" className="w-full h-full object-cover" src={user.avatar || "https://lh3.googleusercontent.com/aida-public/AB6AXuCDnDa7Se-Ha4hehiMlZgZzAwuKqoyzVieoPpfqRa3jYLxEIRG4AyC101YjLhVaDGjlDFAid6pUMvAZ0zXEmajZ8quz3b1iZLBb6w4rIKxsqRfTNsybgxRS6KlTh818CSUa1W4VDfNNyj6-6IbKkEvRHfhZbof7u2Un2lbnLKmgaWZ-Vm_Ey-JjXTs_KsIAk4L--0jAt8N0t4MS5F_kfJclgekxY-RbFg-hUb9yW-s71LVav2mbY8BPs3AOBkDVqEVMHwocSSQbTwo"} />
                                    </div>
                                    <span className="material-symbols-outlined text-slate-400 text-sm">expand_more</span>
                                </div>

                                {/* Dropdown Menu */}
                                <div className="absolute top-full right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 py-2">
                                    <div className="px-4 py-3 border-b border-slate-100 mb-2">
                                        <p className="text-sm font-bold text-slate-900 truncate">{user.name}</p>
                                        <p className="text-xs text-slate-500 font-medium truncate mt-0.5">{user.email}</p>
                                    </div>
                                    <Link href="/profile" className="flex items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">
                                        <span className="material-symbols-outlined text-slate-400">person</span> Trang cá nhân
                                    </Link>
                                    <Link href="/wallet" className="flex items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">
                                        <span className="material-symbols-outlined text-slate-400">account_balance_wallet</span> Ví của tôi
                                    </Link>
                                    <Link href="/settings" className="flex items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">
                                        <span className="material-symbols-outlined text-slate-400">settings</span> Cài đặt
                                    </Link>
                                    <div className="h-px bg-slate-100 my-1"></div>
                                    <Link href="/employer" className="flex items-center gap-3 px-4 py-2 text-sm text-primary hover:bg-primary/5 font-bold">
                                        <span className="material-symbols-outlined">business</span> Chế độ đối tác
                                    </Link>
                                    <div className="h-px bg-slate-100 my-1"></div>
                                    <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-500 hover:bg-red-50 text-left">
                                        <span className="material-symbols-outlined">logout</span> Đăng xuất
                                    </button>
                                </div>
                            </div>
                        </>
                    ) : (
                        <>
                            <Link href="/login" className="text-slate-600 font-bold hover:text-primary transition-colors px-2 text-sm hidden sm:block">
                                Đăng nhập
                            </Link>
                            <Link href="/signup" className="bg-primary hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-xl transition-colors shadow-sm text-sm">
                                Đăng ký
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}


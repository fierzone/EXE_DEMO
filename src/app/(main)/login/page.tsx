import Link from "next/link";

export default function LoginPage() {
    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center px-6 py-12 pt-32">
            <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl p-10 relative overflow-hidden border border-slate-100">
                {/* Decor */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-2xl"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-secondary/5 rounded-full -ml-12 -mb-12 blur-xl"></div>

                <div className="relative z-10">
                    <div className="text-center mb-10">
                        <Link href="/" className="inline-flex items-center gap-2 mb-6">
                            <div className="bg-primary p-2 rounded-xl">
                                <span className="material-symbols-outlined text-white text-3xl font-black">rocket_launch</span>
                            </div>
                            <h1 className="text-3xl font-black tracking-tighter text-slate-900 italic">J4U</h1>
                        </Link>
                        <h2 className="text-2xl font-black text-slate-900 mb-2">Chào mừng trở lại! 👋</h2>
                        <p className="text-slate-500 font-medium">Đăng nhập để bắt đầu kiếm tiền ngay.</p>
                    </div>

                    <form className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest px-2">Email của bạn</label>
                            <div className="relative group">
                                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">mail</span>
                                <input
                                    type="email"
                                    placeholder="name@example.com"
                                    className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl py-4 pl-12 pr-4 outline-none transition-all font-medium text-slate-700 shadow-sm"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between px-2">
                                <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Mật khẩu</label>
                                <Link href="#" className="text-xs font-bold text-primary hover:underline">Quên mật khẩu?</Link>
                            </div>
                            <div className="relative group">
                                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">lock</span>
                                <input
                                    type="password"
                                    placeholder="••••••••"
                                    className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl py-4 pl-12 pr-4 outline-none transition-all font-medium text-slate-700 shadow-sm"
                                />
                            </div>
                        </div>

                        <div className="flex items-center gap-2 px-2">
                            <input type="checkbox" className="w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary shadow-sm" />
                            <span className="text-sm font-semibold text-slate-500">Ghi nhớ đăng nhập</span>
                        </div>

                        <button className="w-full bg-primary hover:bg-blue-700 text-white font-black py-4 rounded-2xl shadow-xl shadow-primary/30 hover:scale-[1.02] active:scale-[0.98] transition-all text-lg mt-4">
                            Đăng nhập ngay
                        </button>
                    </form>

                    <div className="mt-10 pt-8 border-t border-slate-100 text-center">
                        <p className="text-slate-500 font-medium">Chưa có tài khoản?</p>
                        <Link href="/signup" className="text-primary font-black hover:underline mt-2 inline-block text-lg">
                            Tạo tài khoản sinh viên mới
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

import Link from "next/link";

export default function SignupPage() {
    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center px-6 py-12 pt-32">
            <div className="max-w-xl w-full bg-white rounded-[2.5rem] shadow-2xl p-10 relative overflow-hidden border border-slate-100">
                {/* Decor */}
                <div className="absolute top-0 left-0 w-32 h-32 bg-primary/5 rounded-full -ml-16 -mt-16 blur-2xl"></div>
                <div className="absolute bottom-0 right-0 w-24 h-24 bg-secondary/5 rounded-full -mr-12 -mb-12 blur-xl"></div>

                <div className="relative z-10">
                    <div className="text-center mb-10">
                        <Link href="/" className="inline-flex items-center gap-2 mb-6">
                            <div className="bg-primary p-2 rounded-xl text-white">
                                <span className="material-symbols-outlined text-3xl font-black italic">rocket_launch</span>
                            </div>
                            <h1 className="text-3xl font-black tracking-tighter text-slate-900 italic">J4U</h1>
                        </Link>
                        <h2 className="text-3xl font-black text-slate-900 mb-2 italic">Gia nhập J4U <span className="text-primary italic">thôi nào!</span></h2>
                        <p className="text-slate-500 font-medium max-w-sm mx-auto">Tạo tài khoản sinh viên để kết nối với những công việc xịn nhất.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                        <button className="flex items-center justify-center gap-3 bg-white border-2 border-slate-100 hover:border-slate-200 p-4 rounded-2xl transition-all group scale-[0.98] hover:scale-100 shadow-sm">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" alt="Google" className="h-6 w-6" />
                            <span className="font-bold text-slate-700">Google</span>
                        </button>
                        <button className="flex items-center justify-center gap-3 bg-white border-2 border-slate-100 hover:border-slate-200 p-4 rounded-2xl transition-all group scale-[0.98] hover:scale-100 shadow-sm">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_2023.png" alt="Facebook" className="h-6 w-6" />
                            <span className="font-bold text-slate-700">Facebook</span>
                        </button>
                    </div>

                    <div className="relative text-center mb-8">
                        <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
                        <span className="relative bg-white px-4 text-xs font-black text-slate-400 uppercase tracking-widest">Hoặc đăng ký bằng Email</span>
                    </div>

                    <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-black text-slate-400 uppercase tracking-widest px-2">Họ & tên</label>
                                <input
                                    type="text"
                                    placeholder="Nguyễn Văn A"
                                    className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl py-4 px-6 outline-none transition-all font-medium text-slate-700 shadow-sm"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-black text-slate-400 uppercase tracking-widest px-2">Ngày sinh</label>
                                <input
                                    type="date"
                                    className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl py-4 px-6 outline-none transition-all font-medium text-slate-700 shadow-sm"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest px-2">Email của bạn</label>
                            <input
                                type="email"
                                placeholder="name@example.com"
                                className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl py-4 px-6 outline-none transition-all font-medium text-slate-700 shadow-sm"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest px-2">Mật khẩu mới</label>
                            <input
                                type="password"
                                placeholder="••••••••"
                                className="w-full bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-2xl py-4 px-6 outline-none transition-all font-medium text-slate-700 shadow-sm"
                            />
                        </div>

                        <div className="flex gap-2 px-2">
                            <div className="shrink-0 pt-1">
                                <input type="checkbox" className="w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary shadow-sm" />
                            </div>
                            <span className="text-xs font-semibold text-slate-500 leading-relaxed italic">
                                By signing up, you agree to our <Link href="#" className="text-primary hover:underline font-bold">Terms of Service</Link> and <Link href="#" className="text-primary hover:underline font-bold">Privacy Policy</Link>.
                            </span>
                        </div>

                        <button className="w-full bg-primary hover:bg-blue-700 text-white font-black py-4 rounded-2xl shadow-xl shadow-primary/30 hover:scale-[1.02] active:scale-[0.98] transition-all text-lg mt-4 shadow-[0_20px_40px_-10px_rgba(37,99,235,0.3)]">
                            Gia nhập J4U ngay
                        </button>
                    </form>

                    <div className="mt-10 pt-8 border-t border-slate-100 text-center">
                        <p className="text-slate-500 font-medium">Đã có tài khoản sinh viên?</p>
                        <Link href="/login" className="text-primary font-black hover:underline mt-2 inline-block text-lg">
                            Đăng nhập ngay
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

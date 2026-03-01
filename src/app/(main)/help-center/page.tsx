import Link from "next/link";

export default function HelpCenterPage() {
    return (
        <main className="flex-1 bg-slate-50 min-h-screen">
            {/* Hero Section */}
            <div className="bg-primary pt-20 pb-24 px-6 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10">
                    <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-white blur-3xl mix-blend-overlay"></div>
                    <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full bg-white blur-3xl mix-blend-overlay"></div>
                </div>

                <div className="max-w-[800px] mx-auto text-center relative z-10">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Xin chào, chúng tôi có thể giúp gì cho bạn?</h1>

                    <div className="relative max-w-[600px] mx-auto mt-8">
                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-2xl">search</span>
                        <input
                            type="text"
                            placeholder="Nhập từ khoá tìm kiếm (VD: Đăng ký tài khoản, đăng tin tuyển dụng...)"
                            className="w-full h-14 pl-12 pr-6 rounded-2xl outline-none text-slate-700 shadow-xl focus:ring-4 focus:ring-white/20 transition-all text-sm md:text-base border-0"
                        />
                        <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-blue-700 transition">Tìm kiếm</button>
                    </div>
                </div>
            </div>

            {/* Categories */}
            <div className="max-w-[1000px] mx-auto px-6 -mt-10 relative z-20 pb-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Category 1 */}
                    <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group">
                        <div className="w-14 h-14 bg-blue-50 text-primary rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                            <span className="material-symbols-outlined text-3xl">account_circle</span>
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 mb-2">Tài khoản & Hồ sơ</h3>
                        <p className="text-slate-500 text-sm mb-4 line-clamp-2">Quản lý thông tin cá nhân, cập nhật CV, cài đặt bảo mật và thông báo.</p>
                        <Link href="#" className="text-primary text-sm font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
                            Xem 12 bài viết <span className="material-symbols-outlined text-sm">arrow_forward</span>
                        </Link>
                    </div>

                    {/* Category 2 */}
                    <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group">
                        <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                            <span className="material-symbols-outlined text-3xl">work</span>
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 mb-2">Tìm việc & Ứng tuyển</h3>
                        <p className="text-slate-500 text-sm mb-4 line-clamp-2">Cách tìm kiếm công việc phù hợp, theo dõi trạng thái ứng tuyển và phỏng vấn.</p>
                        <Link href="#" className="text-primary text-sm font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
                            Xem 8 bài viết <span className="material-symbols-outlined text-sm">arrow_forward</span>
                        </Link>
                    </div>

                    {/* Category 3 */}
                    <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group">
                        <div className="w-14 h-14 bg-amber-50 text-amber-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                            <span className="material-symbols-outlined text-3xl">payments</span>
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 mb-2">Thanh toán & Ví</h3>
                        <p className="text-slate-500 text-sm mb-4 line-clamp-2">Hướng dẫn rút tiền, nạp điểm, lịch sử giao dịch và các chính sách phí.</p>
                        <Link href="#" className="text-primary text-sm font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
                            Xem 15 bài viết <span className="material-symbols-outlined text-sm">arrow_forward</span>
                        </Link>
                    </div>
                </div>

                {/* Popular Articles */}
                <div className="mt-16 bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
                    <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                        <span className="material-symbols-outlined text-rose-500">local_fire_department</span>
                        Câu hỏi thường gặp
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                        <Link href="#" className="flex items-center justify-between py-3 border-b border-slate-100 text-slate-700 hover:text-primary transition-colors group">
                            <span className="font-medium text-sm">Làm thế nào để cập nhật hồ sơ năng lực?</span>
                            <span className="material-symbols-outlined text-slate-300 group-hover:text-primary transition-colors">chevron_right</span>
                        </Link>
                        <Link href="#" className="flex items-center justify-between py-3 border-b border-slate-100 text-slate-700 hover:text-primary transition-colors group">
                            <span className="font-medium text-sm">Quên mật khẩu thì phải làm sao?</span>
                            <span className="material-symbols-outlined text-slate-300 group-hover:text-primary transition-colors">chevron_right</span>
                        </Link>
                        <Link href="#" className="flex items-center justify-between py-3 border-b border-slate-100 text-slate-700 hover:text-primary transition-colors group">
                            <span className="font-medium text-sm">Quy trình rút tiền mất bao lâu?</span>
                            <span className="material-symbols-outlined text-slate-300 group-hover:text-primary transition-colors">chevron_right</span>
                        </Link>
                        <Link href="#" className="flex items-center justify-between py-3 border-b border-slate-100 text-slate-700 hover:text-primary transition-colors group">
                            <span className="font-medium text-sm">Làm sao liên hệ với nhà tuyển dụng?</span>
                            <span className="material-symbols-outlined text-slate-300 group-hover:text-primary transition-colors">chevron_right</span>
                        </Link>
                        <Link href="#" className="flex items-center justify-between py-3 border-b border-slate-100 text-slate-700 hover:text-primary transition-colors group">
                            <span className="font-medium text-sm">Phí dịch vụ của J4U là bao nhiêu?</span>
                            <span className="material-symbols-outlined text-slate-300 group-hover:text-primary transition-colors">chevron_right</span>
                        </Link>
                        <Link href="#" className="flex items-center justify-between py-3 border-b border-slate-100 text-slate-700 hover:text-primary transition-colors group">
                            <span className="font-medium text-sm">Báo cáo một tin tuyển dụng lừa đảo?</span>
                            <span className="material-symbols-outlined text-slate-300 group-hover:text-primary transition-colors">chevron_right</span>
                        </Link>
                    </div>
                </div>

                {/* Contact CTA */}
                <div className="mt-16 bg-slate-900 rounded-3xl p-10 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2"></div>
                    <div className="relative z-10 max-w-lg">
                        <h2 className="text-2xl font-bold text-white mb-3">Vẫn chưa tìm thấy câu trả lời?</h2>
                        <p className="text-slate-400 text-sm leading-relaxed">Đội ngũ hỗ trợ của J4U luôn sẵn sàng giải đáp mọi thắc mắc của bạn 24/7. Hãy liên hệ trực tiếp với chúng tôi để được trợ giúp nhanh nhất.</p>
                    </div>
                    <Link href="/contact" className="relative z-10 whitespace-nowrap bg-primary hover:bg-blue-600 text-white px-8 py-4 rounded-xl font-bold transition flex items-center gap-2">
                        <span className="material-symbols-outlined">support_agent</span>
                        Liên hệ bộ phận CSKH
                    </Link>
                </div>
            </div>
        </main>
    );
}

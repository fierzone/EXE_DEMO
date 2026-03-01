import Link from "next/link";

export default function ContactPage() {
    return (
        <main className="flex-1 bg-slate-50 min-h-[calc(100vh-140px)] py-12">
            <div className="max-w-[1200px] mx-auto px-6">

                {/* Header */}
                <div className="text-center mb-16 max-w-2xl mx-auto">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">Liên hệ với <span className="text-primary italic">J4U</span></h1>
                    <p className="text-slate-500 text-lg">
                        Chúng tôi luôn lắng nghe bạn! Nếu bạn có bất kỳ câu hỏi, góp ý hay báo cáo sự cố nào,
                        đừng ngần ngại liên hệ hoặc để lại lời nhắn.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

                    {/* Contact Info (Left - 2cols) */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 h-full flex flex-col justify-center">
                            <h3 className="text-2xl font-bold text-slate-900 mb-8">Thông tin trực tiếp</h3>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-blue-50 text-primary rounded-xl flex items-center justify-center shrink-0">
                                        <span className="material-symbols-outlined">location_on</span>
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-900 mb-1">Trụ sở chính</p>
                                        <p className="text-slate-600 text-sm leading-relaxed">Đại học FPT TP.HCM, Lô E2a-7, Đường D1 Khu Công Nghệ Cao, Long Thạnh Mỹ, TP Thủ Đức, TP HCM</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center shrink-0">
                                        <span className="material-symbols-outlined">mail</span>
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-900 mb-1">Email CSKH</p>
                                        <p className="text-slate-600 text-sm">support@j4u.vn</p>
                                        <p className="text-slate-600 text-sm">business@j4u.vn (Dành cho Doanh nghiệp)</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-amber-50 text-amber-500 rounded-xl flex items-center justify-center shrink-0">
                                        <span className="material-symbols-outlined">call</span>
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-900 mb-1">Hotline (8h00 - 18h00)</p>
                                        <p className="text-slate-600 text-sm font-medium">1900 1234</p>
                                    </div>
                                </div>
                            </div>

                            <hr className="my-8 border-slate-100" />

                            <div>
                                <h4 className="font-bold text-slate-900 mb-4">Kết nối mạng xã hội</h4>
                                <div className="flex gap-4">
                                    <a href="#" className="w-10 h-10 rounded-full bg-slate-100 hover:bg-primary transition-colors flex items-center justify-center text-slate-500 hover:text-white">
                                        <span className="material-symbols-outlined">public</span>
                                    </a>
                                    <a href="#" className="w-10 h-10 rounded-full bg-slate-100 hover:bg-primary transition-colors flex items-center justify-center text-slate-500 hover:text-white">
                                        <span className="material-symbols-outlined">video_library</span>
                                    </a>
                                    <a href="#" className="w-10 h-10 rounded-full bg-slate-100 hover:bg-primary transition-colors flex items-center justify-center text-slate-500 hover:text-white">
                                        <span className="material-symbols-outlined">forum</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form (Right - 3cols) */}
                    <div className="lg:col-span-3">
                        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

                            <h3 className="text-2xl font-bold text-slate-900 mb-6 relative z-10">Gửi lời nhắn</h3>

                            <form className="space-y-6 relative z-10">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">Họ và tên</label>
                                        <input type="text" className="w-full h-12 bg-slate-50 border border-slate-200 rounded-xl px-4 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-slate-400 text-sm" placeholder="Nguyễn Văn A" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">Zalo / SĐT</label>
                                        <input type="tel" className="w-full h-12 bg-slate-50 border border-slate-200 rounded-xl px-4 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-slate-400 text-sm" placeholder="09xxxx..." />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Email</label>
                                    <input type="email" className="w-full h-12 bg-slate-50 border border-slate-200 rounded-xl px-4 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-slate-400 text-sm" placeholder="example@gmail.com" />
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Chủ đề cần hỗ trợ</label>
                                    <select className="w-full h-12 bg-slate-50 border border-slate-200 rounded-xl px-4 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-slate-700 text-sm appearance-none">
                                        <option value="">-- Chọn chủ đề --</option>
                                        <option value="account">Vấn đề tài khoản / Đăng nhập</option>
                                        <option value="payment">Thanh toán / Rút nạp tiền</option>
                                        <option value="job">Trạng thái công việc / Phỏng vấn</option>
                                        <option value="report">Báo cáo vi phạm / Lừa đảo</option>
                                        <option value="other">Hợp tác / Góp ý khác</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Nội dung chi tiết</label>
                                    <textarea className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-slate-400 text-sm min-h-[140px] resize-y" placeholder="Vui lòng mô tả chi tiết vấn đề bạn đang gặp phải hoặc góp ý của bạn để chúng tôi hỗ trợ tốt nhất..."></textarea>
                                </div>

                                <button type="button" className="w-full h-12 bg-primary text-white font-bold rounded-xl hover:bg-blue-700 transition flex items-center justify-center gap-2 active:scale-[0.98]">
                                    <span>Gửi yêu cầu</span>
                                    <span className="material-symbols-outlined text-sm">send</span>
                                </button>

                                <p className="text-center text-xs text-slate-500 mt-4">
                                    Bằng việc gửi thông tin, bạn đồng ý với <Link href="/terms" className="text-primary hover:underline">Chính sách bảo mật</Link> của chúng tôi.
                                </p>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}

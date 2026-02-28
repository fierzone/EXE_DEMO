import Link from "next/link";
import Image from "next/image";

export default function EmployerPostJobPage() {
    return (
        <div className="bg-background-light min-h-screen text-slate-900">
            {/* Top Navigation Bar */}
            <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
                <div className="max-w-[1440px] mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-8">
                        <div className="flex items-center gap-2">
                            <div className="bg-primary p-1.5 rounded-lg">
                                <span className="material-symbols-outlined text-white text-2xl">rocket_launch</span>
                            </div>
                            <h1 className="text-2xl font-bold tracking-tight text-primary">J4U</h1>
                        </div>
                        <nav className="hidden md:flex items-center gap-6">
                            <Link className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors" href="/employer">Bảng điều khiển</Link>
                            <Link className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors" href="/employer/candidates">Tìm ứng viên</Link>
                            <Link className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors border-b-2 border-primary py-5" href="/employer/post-job">Đăng tin</Link>
                            <Link className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors" href="/employer/jobs">Quản lý job</Link>
                        </nav>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full">
                            <span className="material-symbols-outlined">notifications</span>
                        </button>
                        <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-bold">HR Manager</p>
                                <p className="text-xs text-slate-500">Công ty ABC</p>
                            </div>
                            <div className="h-10 w-10 rounded-full bg-slate-200 overflow-hidden border-2 border-primary/20">
                                <img alt="Avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1rhtuFpzJ5-nhYlw1ikVu_w4_vcuN0H8GXmyA14QIIXoeI459XgKC29bAg9m2-1xTC0jGwVDo7yyCI0a0uW1ZLaLyxliE7Vl1LeBeqdARM7wn_JRZecu8qDYPY53aGT-sQLcwbh-M8cS2vBIgZS0kXH905_lIekmHbhJDolYl5Xe9FLkIgvAkPHbKjrG1baSZeAYwOWKokgjKPoJbmcVUVxWCZ4CiISRsGtW1Juf1tn6_2lCCdgXgnUzM7vGMBTciCbv5N3RIaPU" />
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-[1440px] mx-auto px-6 py-10">
                <div className="mb-10 text-center lg:text-left">
                    <h2 className="text-4xl font-extrabold text-slate-900 mb-2">Đăng tin tuyển dụng mới</h2>
                    <p className="text-slate-500 text-lg">Tiếp cận hơn 1,000,000+ ứng viên tiềm năng ngay hôm nay.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    <div className="lg:col-span-8">
                        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                            <div className="bg-primary/5 px-8 py-4 border-b border-slate-100 flex items-center justify-between">
                                <span className="text-primary font-bold flex items-center gap-2">
                                    <span className="material-symbols-outlined">edit_note</span>
                                    Thông tin chi tiết công việc
                                </span>
                                <span className="text-slate-400 text-sm">Bước 1/2: Nội dung tin tuyển dụng</span>
                            </div>

                            <form className="p-8 space-y-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700">Tiêu đề công việc <span className="text-red-500">*</span></label>
                                    <input className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" placeholder="VD: Senior Frontend Developer (ReactJS)" type="text" />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700">Danh mục ngành nghề</label>
                                        <select className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all cursor-pointer">
                                            <option value="">Chọn danh mục</option>
                                            <option value="it">Công nghệ thông tin</option>
                                            <option value="marketing">Marketing / Truyền thông</option>
                                            <option value="design">Thiết kế đồ họa</option>
                                            <option value="finance">Tài chính / Ngân hàng</option>
                                        </select>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700">Hình thức làm việc</label>
                                        <div className="flex gap-4">
                                            <label className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-slate-300 cursor-pointer hover:bg-slate-50 transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                                                <input defaultChecked className="hidden" name="location" type="radio" />
                                                <span className="material-symbols-outlined text-primary">business</span>
                                                <span className="text-sm font-medium">Offline</span>
                                            </label>
                                            <label className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-slate-300 cursor-pointer hover:bg-slate-50 transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                                                <input className="hidden" name="location" type="radio" />
                                                <span className="material-symbols-outlined text-primary">language</span>
                                                <span className="text-sm font-medium">Online</span>
                                            </label>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700">Mô tả công việc</label>
                                    <textarea className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" placeholder="Mô tả các nhiệm vụ chính..." rows={5}></textarea>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700">Yêu cầu & Quyền lợi</label>
                                    <textarea className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" placeholder="Các kỹ năng cần thiết..." rows={5}></textarea>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700">Ngân sách dự kiến (VNĐ)</label>
                                        <div className="relative">
                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">₫</span>
                                            <input className="w-full pl-8 pr-4 py-3 rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" placeholder="VD: 15,000,000 - 20,000,000" type="text" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700">Hạn chót nhận hồ sơ</label>
                                        <div className="relative">
                                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 material-symbols-outlined pointer-events-none">calendar_month</span>
                                            <input className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" type="date" />
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row gap-4">
                                    <button className="flex-1 bg-primary hover:bg-primary/90 text-white font-bold py-4 px-8 rounded-lg shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2" type="submit">
                                        <span className="material-symbols-outlined">send</span>
                                        Đăng tin ngay
                                    </button>
                                    <button className="px-8 py-4 text-slate-600 font-bold hover:bg-slate-50 rounded-lg transition-colors" type="button">
                                        Lưu bản nháp
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>

                    <div className="lg:col-span-4 space-y-6">
                        <div className="bg-gradient-to-br from-primary to-blue-700 p-6 rounded-xl text-white shadow-xl shadow-primary/10">
                            <div className="flex items-center gap-3 mb-4">
                                <span className="material-symbols-outlined text-white/80">lightbulb</span>
                                <h3 className="font-bold text-lg">Mẹo đăng tin hiệu quả</h3>
                            </div>
                            <ul className="space-y-3 text-sm text-blue-50">
                                <li className="flex gap-2">
                                    <span className="material-symbols-outlined text-blue-200 text-sm">check_circle</span>
                                    <span>Tiêu đề công việc nên cụ thể và bao gồm từ khóa chính (vd: ReactJS, Figma).</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="material-symbols-outlined text-blue-200 text-sm">check_circle</span>
                                    <span>Mô tả chi tiết về dự án sẽ giúp ứng viên hiểu rõ hơn về khối lượng công việc.</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="material-symbols-outlined text-blue-200 text-sm">check_circle</span>
                                    <span>Nêu rõ quyền lợi và lộ trình thăng tiến để thu hút Senior.</span>
                                </li>
                            </ul>
                        </div>

                        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                            <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary">visibility</span>
                                Xem trước nhanh
                            </h3>
                            <div className="p-4 rounded-lg border border-dashed border-slate-300 bg-slate-50">
                                <div className="h-4 w-3/4 bg-slate-200 rounded-full mb-3"></div>
                                <div className="flex gap-2 mb-4">
                                    <div className="h-3 w-16 bg-primary/20 rounded-full"></div>
                                    <div className="h-3 w-20 bg-primary/20 rounded-full"></div>
                                </div>
                                <div className="space-y-2">
                                    <div className="h-2 w-full bg-slate-200 rounded-full"></div>
                                    <div className="h-2 w-full bg-slate-200 rounded-full"></div>
                                    <div className="h-2 w-2/3 bg-slate-200 rounded-full"></div>
                                </div>
                                <div className="mt-6 flex justify-between items-center">
                                    <div className="h-4 w-24 bg-slate-200 rounded-full"></div>
                                    <div className="h-8 w-8 rounded-full bg-primary/10"></div>
                                </div>
                            </div>
                            <p className="text-xs text-slate-500 mt-4 text-center">Tin của bạn sẽ hiển thị tương tự như mẫu trên khi được duyệt.</p>
                        </div>

                        <div className="bg-slate-100 p-6 rounded-xl border border-slate-200">
                            <p className="text-sm font-medium mb-3">Cần hỗ trợ đăng tin?</p>
                            <button className="w-full py-2.5 px-4 bg-white border border-slate-300 rounded-lg text-sm font-bold flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors">
                                <span className="material-symbols-outlined text-primary">support_agent</span>
                                Liên hệ tư vấn viên
                            </button>
                        </div>
                    </div>
                </div>
            </main>

            <footer className="mt-20 py-10 border-t border-slate-200 text-center">
                <p className="text-slate-500 text-sm">© 2024 J4U Recruitment Platform. All rights reserved.</p>
            </footer>
        </div>
    );
}

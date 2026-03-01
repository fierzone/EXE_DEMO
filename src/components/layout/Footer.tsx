import Link from "next/link";

export default function Footer() {
    return (
        <footer className="border-t border-slate-200 py-12 bg-white">
            <div className="max-w-[1440px] mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="col-span-1 md:col-span-1">
                    <Link href="/" className="flex items-center gap-2 mb-6">
                        <div className="bg-primary p-1 rounded-lg">
                            <span className="material-symbols-outlined text-white text-xl">rocket_launch</span>
                        </div>
                        <h1 className="text-xl font-extrabold tracking-tight text-primary">J4U</h1>
                    </Link>
                    <p className="text-slate-500 text-sm leading-relaxed mb-6">
                        Nền tảng kết nối sinh viên với các công việc bán thời gian uy tín nhất Việt Nam.
                    </p>
                    <div className="flex gap-4">
                        <a className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-all" href="#"><span className="material-symbols-outlined text-sm">public</span></a>
                        <a className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-all" href="#"><span className="material-symbols-outlined text-sm">mail</span></a>
                    </div>
                </div>

                <div>
                    <h4 className="font-bold text-slate-900 mb-6">Dành cho Sinh viên</h4>
                    <ul className="space-y-4 text-sm text-slate-500">
                        <li><Link className="hover:text-primary transition-colors" href="/">Tìm việc làm</Link></li>
                        <li><Link className="hover:text-primary transition-colors" href="#">Cẩm nang xin việc</Link></li>
                        <li><Link className="hover:text-primary transition-colors" href="/profile">Tạo CV chuyên nghiệp</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-slate-900 mb-6">Dành cho Nhà tuyển dụng</h4>
                    <ul className="space-y-4 text-sm text-slate-500">
                        <li><Link className="hover:text-primary transition-colors" href="/employer">Đăng tin tuyển dụng</Link></li>
                        <li><Link className="hover:text-primary transition-colors" href="#">Tìm kiếm ứng viên</Link></li>
                        <li><Link className="hover:text-primary transition-colors" href="#">Giải pháp doanh nghiệp</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-slate-900 mb-6">Hỗ trợ</h4>
                    <ul className="space-y-4 text-sm text-slate-500">
                        <li><Link className="hover:text-primary transition-colors" href="/help-center">Trung tâm trợ giúp</Link></li>
                        <li><Link className="hover:text-primary transition-colors" href="/terms">Điều khoản dịch vụ</Link></li>
                        <li><Link className="hover:text-primary transition-colors" href="/contact">Liên hệ</Link></li>
                    </ul>
                </div>
            </div>

            <div className="max-w-[1440px] mx-auto px-6 mt-12 pt-8 border-t border-slate-100 text-center text-slate-400 text-sm">
                © 2026 J4U - Jobs for You. Thiết kế cho thế hệ Gen Z Việt Nam.
            </div>
        </footer>
    );
}

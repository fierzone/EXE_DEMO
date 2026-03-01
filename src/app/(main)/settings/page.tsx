import Link from "next/link";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function SettingsPage() {
    return (
        <ProtectedRoute>
            <div className="flex bg-background-light min-h-[calc(100vh-140px)] w-full">
                {/* Sidebar Navigation */}
                <aside className="w-72 bg-white border-r border-slate-200 flex flex-col h-full shrink-0">
                    <div className="p-6">
                        <div className="flex items-center gap-3 text-primary mb-8">
                            <span className="material-symbols-outlined text-3xl font-bold">grid_view</span>
                            <h2 className="text-xl font-bold tracking-tight">J4U Project</h2>
                        </div>
                        <nav className="space-y-1.5">
                            <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors" href="/profile">
                                <span className="material-symbols-outlined">dashboard</span>
                                <span className="text-sm font-medium">Bảng điều khiển</span>
                            </Link>
                            <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors" href="/jobs">
                                <span className="material-symbols-outlined">folder_open</span>
                                <span className="text-sm font-medium">Dự án của tôi</span>
                            </Link>
                            <div className="pt-4 pb-2 px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">Cá nhân</div>
                            <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary/10 text-primary transition-colors" href="/settings">
                                <span className="material-symbols-outlined">person</span>
                                <span className="text-sm font-semibold">Thông tin tài khoản</span>
                            </Link>
                            <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors" href="#">
                                <span className="material-symbols-outlined">security</span>
                                <span className="text-sm font-medium">Bảo mật</span>
                            </Link>
                            <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors" href="/notifications">
                                <span className="material-symbols-outlined">notifications</span>
                                <span className="text-sm font-medium">Thông báo</span>
                            </Link>
                            <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors" href="/wallet">
                                <span className="material-symbols-outlined">account_balance_wallet</span>
                                <span className="text-sm font-medium">Tài chính</span>
                            </Link>
                            <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors" href="#">
                                <span className="material-symbols-outlined">settings</span>
                                <span className="text-sm font-medium">Cài đặt hệ thống</span>
                            </Link>
                        </nav>
                    </div>
                    <div className="mt-auto p-6 space-y-4">
                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                            <p className="text-xs font-semibold text-slate-500 mb-1">Gói hiện tại</p>
                            <p className="text-sm font-bold text-slate-900">Sinh viên Pro</p>
                            <button className="w-full mt-3 bg-primary text-white text-xs font-bold py-2 rounded-lg hover:bg-blue-700 transition-colors">
                                Nâng cấp gói
                            </button>
                        </div>
                        <button className="flex items-center gap-3 w-full px-3 py-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                            <span className="material-symbols-outlined">logout</span>
                            <span className="text-sm font-medium">Đăng xuất</span>
                        </button>
                    </div>
                </aside>

                {/* Main Content Area */}
                <main className="flex-1 overflow-y-auto bg-background-light">
                    {/* Header */}
                    <header className="h-16 border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-10 px-8 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <h1 className="text-lg font-bold text-slate-900">Cài đặt tài khoản</h1>
                        </div>
                        <div className="flex items-center gap-6">
                            <div className="relative w-64 group">
                                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">search</span>
                                <input className="w-full bg-slate-100 border-none outline-none rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary/20" placeholder="Tìm kiếm..." type="text" />
                            </div>
                            <div className="flex items-center gap-3 border-l border-slate-200 pl-6">
                                <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-lg">
                                    <span className="material-symbols-outlined">notifications</span>
                                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                                </button>
                                <div className="flex items-center gap-3 ml-2">
                                    <div className="text-right hidden sm:block">
                                        <p className="text-xs font-bold text-slate-900 leading-none">Nguyễn Minh Tuấn</p>
                                        <p className="text-[10px] text-slate-500 font-medium">ID: 20240901</p>
                                    </div>
                                    <div className="h-9 w-9 rounded-full bg-primary/20 bg-cover bg-center ring-2 ring-primary/10" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDOcj27YWDyrcUDLo33_V-qRKtuF5SARrBXwZtSXxF30P2kMk3-yfWrCpRrFKBsiNk6R6gtVYTkscpPbT3NsvaaIEyoMhKK5WzVlhnY27wqvOdi9EBv_xkex5-n-YNuzZSrhdFim0LwbqzDqNZOSI__VtCfsCO0YovVmOCUwrXLjN4YBD4emJhmXxh1vvD3-sIPjRSgv4NlkkRqf36Oqb-xyoyYCwUHsNp8UMxISeCHSi55Y8YXfSU_QlgU49lwx6C-ibiZMtKjtdU')" }}></div>
                                </div>
                            </div>
                        </div>
                    </header>

                    {/* Page Content */}
                    <div className="max-w-4xl mx-auto p-8">
                        {/* Profile Section */}
                        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden mb-6">
                            <div className="p-8">
                                <div className="flex flex-col md:flex-row items-center gap-8">
                                    <div className="relative">
                                        <div className="h-32 w-32 rounded-full border-4 border-white shadow-xl overflow-hidden bg-slate-100">
                                            <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDVVLzCqS0QrCsT9JGh8EwqcJP_2P87FZuCBs77xYEW_vul4M8grUf-7YoyEq8tN5pcAhCp5S9mUBbl3bP6QTnlhLubcfNxmoRw-dbPNSXrUrSennuyZKA2PdUudPsXcRlDixrod4yBrTjSAelHWyzNfKDMgXfHB-XtmUUeUk51M5xVt2Ng1QKDuggUHt7QVQp0Uom0-MSb9BQgcWh_R11NjuBwyG_aD3mruzpF54nYGbHcUslPEUkXjJy4Ab5LWvaOOYUKYqEbjyk')" }}></div>
                                        </div>
                                        <button className="absolute bottom-1 right-1 bg-primary text-white p-2 rounded-full shadow-lg border-2 border-white hover:scale-105 transition-transform">
                                            <span className="material-symbols-outlined text-sm">photo_camera</span>
                                        </button>
                                    </div>
                                    <div className="flex-1 text-center md:text-left">
                                        <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-2">
                                            <h3 className="text-2xl font-bold text-slate-900">Nguyễn Minh Tuấn</h3>
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-accent-green/10 text-accent-green">
                                                Đã xác thực
                                            </span>
                                        </div>
                                        <p className="text-slate-500 font-medium mb-4">Sinh viên - Đại học Bách Khoa Hà Nội</p>
                                        <div className="flex flex-wrap justify-center md:justify-start gap-3">
                                            <button className="px-4 py-2 bg-primary text-white text-sm font-bold rounded-lg hover:bg-blue-700 transition-colors">Thay đổi ảnh</button>
                                            <button className="px-4 py-2 bg-slate-100 text-slate-700 text-sm font-bold rounded-lg hover:bg-slate-200 transition-colors">Xoá ảnh</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Personal Information Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            {/* Contact Info */}
                            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                                <div className="flex items-center justify-between mb-6">
                                    <h4 className="font-bold text-slate-900 flex items-center gap-2">
                                        <span className="material-symbols-outlined text-primary">contact_mail</span>
                                        Thông tin liên hệ
                                    </h4>
                                    <button className="text-primary text-sm font-bold hover:underline">Chỉnh sửa</button>
                                </div>
                                <div className="space-y-4">
                                    <div>
                                        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Email</label>
                                        <p className="text-sm font-medium text-slate-700">tuan.nm.hust@gmail.com</p>
                                    </div>
                                    <div>
                                        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Số điện thoại</label>
                                        <p className="text-sm font-medium text-slate-700">+84 987 654 321</p>
                                    </div>
                                </div>
                            </div>

                            {/* University Info */}
                            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                                <div className="flex items-center justify-between mb-6">
                                    <h4 className="font-bold text-slate-900 flex items-center gap-2">
                                        <span className="material-symbols-outlined text-primary">school</span>
                                        Đào tạo
                                    </h4>
                                    <button className="text-primary text-sm font-bold hover:underline">Cập nhật</button>
                                </div>
                                <div className="space-y-4">
                                    <div>
                                        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Trường học</label>
                                        <p className="text-sm font-medium text-slate-700">Đại học Bách Khoa Hà Nội</p>
                                    </div>
                                    <div>
                                        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Chuyên ngành</label>
                                        <p className="text-sm font-medium text-slate-700">Khoa học máy tính (K65)</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Security & Finance Sections */}
                        <div className="space-y-6">
                            <div className="bg-white rounded-xl border border-slate-200 shadow-sm divide-y divide-slate-100">
                                <div className="p-6">
                                    <h4 className="font-bold text-slate-900 mb-4">Bảo mật & Tài khoản</h4>
                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-lg cursor-pointer transition-colors group">
                                            <div className="flex items-center gap-3">
                                                <div className="h-10 w-10 rounded-lg bg-blue-50 flex items-center justify-center text-primary">
                                                    <span className="material-symbols-outlined">lock_reset</span>
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold text-slate-900">Thay đổi mật khẩu</p>
                                                    <p className="text-xs text-slate-500">Cập nhật mật khẩu định kỳ để bảo mật hơn</p>
                                                </div>
                                            </div>
                                            <span className="material-symbols-outlined text-slate-300 group-hover:text-primary transition-colors">chevron_right</span>
                                        </div>
                                        <div className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-lg cursor-pointer transition-colors group">
                                            <div className="flex items-center gap-3">
                                                <div className="h-10 w-10 rounded-lg bg-green-50 flex items-center justify-center text-accent-green">
                                                    <span className="material-symbols-outlined">verified_user</span>
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold text-slate-900">Xác thực 2 yếu tố (2FA)</p>
                                                    <p className="text-xs text-slate-500">Trạng thái: Đang hoạt động</p>
                                                </div>
                                            </div>
                                            <span className="material-symbols-outlined text-slate-300 group-hover:text-primary transition-colors">chevron_right</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-6">
                                    <h4 className="font-bold text-slate-900 mb-4">Tài chính</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 flex items-center gap-4">
                                            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                                <span className="material-symbols-outlined text-2xl">account_balance</span>
                                            </div>
                                            <div>
                                                <p className="text-xs text-slate-500 font-medium">Số dư khả dụng</p>
                                                <p className="text-lg font-extrabold text-slate-900">2.450.000 đ</p>
                                            </div>
                                        </div>
                                        <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 flex items-center gap-4">
                                            <div className="h-12 w-12 rounded-full bg-accent-green/10 flex items-center justify-center text-accent-green">
                                                <span className="material-symbols-outlined text-2xl">payments</span>
                                            </div>
                                            <div>
                                                <p className="text-xs text-slate-500 font-medium">Thu nhập tháng này</p>
                                                <p className="text-lg font-extrabold text-slate-900">+ 820.000 đ</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mt-4 flex gap-3">
                                        <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border border-slate-200 text-sm font-bold hover:bg-slate-50 transition-colors">
                                            <span className="material-symbols-outlined text-sm">history</span> Lịch sử giao dịch
                                        </button>
                                        <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border border-slate-200 text-sm font-bold hover:bg-slate-50 transition-colors">
                                            <span className="material-symbols-outlined text-sm">credit_card</span> Quản lý thẻ
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 flex justify-center">
                            <button className="flex items-center gap-2 px-8 py-3 bg-red-50 text-red-600 rounded-xl font-bold hover:bg-red-100 transition-colors">
                                <span className="material-symbols-outlined">delete_forever</span>
                                Vô hiệu hoá tài khoản
                            </button>
                        </div>
                    </div>
                </main>
            </div>
        </ProtectedRoute>
    );
}

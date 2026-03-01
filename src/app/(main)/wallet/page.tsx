import Link from "next/link";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function WalletPage() {
    return (
        <ProtectedRoute>
            <main className="flex-1 max-w-7xl mx-auto w-full p-4 lg:p-8 min-h-[calc(100vh-140px)]">
                {/* Header Section */}
                <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Ví J4U & Rút tiền</h1>
                        <p className="text-slate-500 mt-1">Quản lý thu nhập và thực hiện rút tiền nhanh chóng.</p>
                    </div>
                    <div className="flex gap-3">
                        <button className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl font-bold text-sm shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all">
                            <span className="material-symbols-outlined text-sm">add</span>
                            Nạp tiền
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Sidebar / Left Column */}
                    <div className="lg:col-span-8 space-y-6">
                        {/* Main Balance Card */}
                        <div className="relative overflow-hidden rounded-2xl bg-primary p-8 text-white shadow-xl shadow-primary/30">
                            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                                <div>
                                    <p className="text-blue-100/80 text-sm font-medium uppercase tracking-wider">Số dư khả dụng</p>
                                    <h2 className="text-4xl md:text-5xl font-black mt-2 tracking-tight">1.250.000 <span className="text-2xl font-normal">VNĐ</span></h2>
                                    <div className="mt-6 flex items-center gap-2 text-blue-100">
                                        <span className="material-symbols-outlined text-accent-green">verified_user</span>
                                        <span className="text-sm">Tài khoản đã xác thực bảo mật</span>
                                    </div>
                                </div>
                                <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
                                    <p className="text-sm font-medium text-blue-100">Ví J4U Pay</p>
                                    <div className="mt-4 flex gap-4">
                                        <div className="h-12 w-12 rounded-lg bg-white/20 flex items-center justify-center">
                                            <span className="material-symbols-outlined text-2xl">qr_code_2</span>
                                        </div>
                                        <div className="text-xs space-y-1">
                                            <p className="opacity-70 text-blue-100">Mã định danh ví</p>
                                            <p className="font-mono font-bold tracking-widest text-blue-50">J4U-8829-X90</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Abstract Background Decoration */}
                            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl"></div>
                            <div className="absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-blue-400/20 blur-3xl"></div>
                        </div>

                        {/* Statistics Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                                <div className="flex items-center justify-between mb-3">
                                    <div className="p-2 bg-blue-50 text-primary rounded-lg">
                                        <span className="material-symbols-outlined">trending_up</span>
                                    </div>
                                    <span className="text-accent-green text-xs font-bold px-2 py-1 bg-accent-green/10 rounded-full">+15%</span>
                                </div>
                                <p className="text-slate-500 text-sm font-medium">Tổng thu nhập</p>
                                <p className="text-xl font-bold text-slate-900 mt-1">5.000.000 VNĐ</p>
                            </div>
                            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                                <div className="flex items-center justify-between mb-3">
                                    <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
                                        <span className="material-symbols-outlined">redeem</span>
                                    </div>
                                    <span className="text-accent-green text-xs font-bold px-2 py-1 bg-accent-green/10 rounded-full">+5%</span>
                                </div>
                                <p className="text-slate-500 text-sm font-medium">Tiền thưởng</p>
                                <p className="text-xl font-bold text-slate-900 mt-1">200.000 VNĐ</p>
                            </div>
                            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                                <div className="flex items-center justify-between mb-3">
                                    <div className="p-2 bg-red-50 text-red-600 rounded-lg">
                                        <span className="material-symbols-outlined">output</span>
                                    </div>
                                    <span className="text-red-500 text-xs font-bold px-2 py-1 bg-red-500/10 rounded-full">-10%</span>
                                </div>
                                <p className="text-slate-500 text-sm font-medium">Đã rút</p>
                                <p className="text-xl font-bold text-slate-900 mt-1">3.550.000 VNĐ</p>
                            </div>
                        </div>

                        {/* Transaction History */}
                        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                                <h3 className="font-bold text-lg">Lịch sử giao dịch</h3>
                                <button className="text-primary text-sm font-semibold hover:underline">Xem tất cả</button>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                                            <th className="px-6 py-4 font-semibold">Giao dịch</th>
                                            <th className="px-6 py-4 font-semibold">Thời gian</th>
                                            <th className="px-6 py-4 font-semibold">Loại</th>
                                            <th className="px-6 py-4 font-semibold text-right">Số tiền</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        <tr className="hover:bg-slate-50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="h-10 w-10 rounded-full bg-accent-green/10 text-accent-green flex items-center justify-center">
                                                        <span className="material-symbols-outlined text-lg">work</span>
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-sm">Thu nhập Job: UI Design</p>
                                                        <p className="text-xs text-slate-500">ID: #J4U-29381</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-slate-600">Hôm nay, 14:30</td>
                                            <td className="px-6 py-4">
                                                <span className="px-2 py-1 rounded-full text-[10px] font-bold uppercase bg-accent-green/10 text-accent-green">Thu nhập</span>
                                            </td>
                                            <td className="px-6 py-4 text-right font-bold text-accent-green">+800.000 VNĐ</td>
                                        </tr>
                                        <tr className="hover:bg-slate-50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="h-10 w-10 rounded-full bg-red-100 text-red-600 flex items-center justify-center">
                                                        <span className="material-symbols-outlined text-lg">account_balance</span>
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-sm">Rút tiền về MB Bank</p>
                                                        <p className="text-xs text-slate-500">Thành công</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-slate-600">12/10/2026, 09:15</td>
                                            <td className="px-6 py-4">
                                                <span className="px-2 py-1 rounded-full text-[10px] font-bold uppercase bg-red-100 text-red-600">Rút tiền</span>
                                            </td>
                                            <td className="px-6 py-4 text-right font-bold text-red-600">-1.000.000 VNĐ</td>
                                        </tr>
                                        <tr className="hover:bg-slate-50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="h-10 w-10 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center">
                                                        <span className="material-symbols-outlined text-lg">card_giftcard</span>
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-sm">Thưởng hoàn thành Job</p>
                                                        <p className="text-xs text-slate-500">Hệ thống gửi</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-slate-600">10/10/2026, 18:00</td>
                                            <td className="px-6 py-4">
                                                <span className="px-2 py-1 rounded-full text-[10px] font-bold uppercase bg-amber-100 text-amber-600">Thưởng</span>
                                            </td>
                                            <td className="px-6 py-4 text-right font-bold text-accent-green">+50.000 VNĐ</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* Right Column / Withdrawal Form */}
                    <div className="lg:col-span-4 space-y-6">
                        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm sticky top-24">
                            <h3 className="font-bold text-lg mb-6">Thực hiện rút tiền</h3>
                            <form className="space-y-5">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">Số tiền muốn rút</label>
                                    <div className="relative">
                                        <input className="w-full rounded-xl border-slate-200 border py-3 pl-4 pr-16 focus:ring-2 focus:outline-none focus:ring-primary focus:border-primary font-bold text-lg" placeholder="0" type="number" defaultValue="1000000" />
                                        <span className="absolute right-4 top-1/2 -translate-y-1/2 font-bold text-slate-400">VNĐ</span>
                                    </div>
                                    <p className="text-[10px] text-slate-500 mt-2 italic">* Số dư tối thiểu cần duy trì: 50.000 VNĐ</p>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">Ngân hàng thụ hưởng</label>
                                    <div className="space-y-3">
                                        <label className="flex items-center p-3 rounded-xl border-2 border-primary bg-blue-50/50 cursor-pointer transition-all">
                                            <input defaultChecked className="text-primary focus:ring-primary mr-3" name="bank" type="radio" />
                                            <div className="flex items-center gap-3">
                                                <div className="h-8 w-8 rounded-md bg-white flex items-center justify-center p-1 border border-slate-100">
                                                    <img alt="MB Bank Logo" className="h-full object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAzSNKwgMq-AyZlTMK4RJWMc30AgDkOH5RIxgDHufo-OC6eme7tyLA2tkSGB7MmjZ2u-17tGdSHzvkLmWWp9E_nZF9LB3_p3IQ_StjlWwBnBcgOy1v6hyngmLOBzmcMkaqQ1FkwPPGVejsW8vf1n0AFBpUWyMHLhT8WKMKkskeDqKHDMUF1g3SKF6B1uwUSa0-3wbyNFUHvBeuewX0aviraT8cJRkWRgMJ1QnN4FYlX9eHxj2Bjs6zqeXcwO28MrKDqSWe7mNHcEHw" />
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold">MB Bank</p>
                                                    <p className="text-[10px] text-slate-500">**** 8888 (Mặc định)</p>
                                                </div>
                                            </div>
                                        </label>
                                        <button className="w-full flex items-center justify-center gap-2 p-3 rounded-xl border-2 border-dashed border-slate-200 text-slate-500 hover:border-primary hover:text-primary transition-all group" type="button">
                                            <span className="material-symbols-outlined text-sm">add_circle</span>
                                            <span className="text-xs font-bold">Thêm ngân hàng mới</span>
                                        </button>
                                    </div>
                                </div>

                                <div className="pt-2">
                                    <div className="flex items-center justify-between text-sm mb-2">
                                        <span className="text-slate-500">Phí giao dịch:</span>
                                        <span className="font-bold text-slate-900">0 VNĐ</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm mb-4">
                                        <span className="text-slate-500">Thực nhận:</span>
                                        <span className="font-bold text-primary text-lg">1.000.000 VNĐ</span>
                                    </div>
                                    <Link href="/wallet/verify" className="w-full bg-primary text-white py-4 rounded-xl font-bold hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2">
                                        Xác nhận rút tiền
                                        <span className="material-symbols-outlined">arrow_forward</span>
                                    </Link>
                                </div>
                            </form>

                            <div className="mt-8 p-4 bg-slate-50 rounded-xl">
                                <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">Lưu ý rút tiền</h4>
                                <ul className="text-[11px] text-slate-500 space-y-2">
                                    <li className="flex gap-2">
                                        <span className="h-1 w-1 rounded-full bg-primary mt-1 flex-shrink-0"></span>
                                        Thời gian xử lý: 5-30 phút (giờ hành chính).
                                    </li>
                                    <li className="flex gap-2">
                                        <span className="h-1 w-1 rounded-full bg-primary mt-1 flex-shrink-0"></span>
                                        Rút tối thiểu 100.000 VNĐ/giao dịch.
                                    </li>
                                    <li className="flex gap-2">
                                        <span className="h-1 w-1 rounded-full bg-primary mt-1 flex-shrink-0"></span>
                                        Kiểm tra kỹ thông tin STK trước khi xác nhận.
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </ProtectedRoute>
    );
}

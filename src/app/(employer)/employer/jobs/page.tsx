import Link from "next/link";
import Image from "next/image";

export default function EmployerJobsPage() {
    return (
        <div className="bg-background-light min-h-screen text-slate-900">
            <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
                <div className="max-w-[1440px] mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-10">
                        <div className="flex items-center gap-2">
                            <div className="bg-primary p-1.5 rounded-lg flex items-center">
                                <span className="material-symbols-outlined text-white text-2xl">rocket_launch</span>
                            </div>
                            <span className="text-xl font-bold tracking-tight text-slate-900">J4U</span>
                        </div>
                        <nav className="hidden md:flex items-center gap-6">
                            <Link className="text-sm font-semibold text-primary" href="/employer">Bảng điều khiển</Link>
                            <Link className="text-sm font-medium text-slate-600 hover:text-primary transition-colors" href="/employer/jobs">Quản lý job</Link>
                            <Link className="text-sm font-medium text-slate-600 hover:text-primary transition-colors" href="/employer/post-job">Đăng tin</Link>
                            <Link className="text-sm font-medium text-slate-600 hover:text-primary transition-colors" href="/employer/candidates">Ứng viên</Link>
                            <Link className="text-sm font-medium text-slate-600 hover:text-primary transition-colors flex items-center gap-1" href="/messages">
                                Tin nhắn <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">3</span>
                            </Link>
                        </nav>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="relative hidden lg:block">
                            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xl">search</span>
                            <input className="bg-slate-100 border-none rounded-xl py-2 pl-10 pr-4 text-sm w-64 focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="Tìm nhanh công việc..." type="text" />
                        </div>
                        <Link href="/employer/post-job" className="bg-primary hover:bg-primary/90 text-white px-5 py-2 rounded-xl text-sm font-bold transition-all shadow-lg shadow-primary/20">
                            Đăng tin
                        </Link>
                        <div className="h-10 w-10 rounded-full border-2 border-primary/20 bg-slate-200 overflow-hidden cursor-pointer bg-cover" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA8iogYlk9kNpxowqCLZxs2QLglaKARA1JAIOlbynubywuKdrtYMZmJmb-nhDxyQfAYdn3CmF6Hu7Dj_w9LDBhJPTKpARtoYa_jJIGxw0VZ8y0CvSh9PPHaY0FcMYXuQVnesgbSE71aOberv-tH_MVrA0SaQ33Z3SsAksKdqsc7QBbxA-HoVtqhUsHg_Bx3Cs0Ou8wxRDTB-6oaEpBEbSamR3YMjpcKjURSwQSmHqef1MWofFwVmUuNfD1IN5JpINQ_L0N1p-5TKQA')" }}></div>
                    </div>
                </div>
            </header>

            <main className="pt-24 pb-12 px-6 max-w-[1440px] mx-auto">
                <div className="flex flex-col lg:flex-row gap-8">
                    <div className="flex-1 space-y-6">
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                            <div>
                                <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Quản lý công việc</h1>
                                <p className="text-slate-500 mt-1">Theo dõi tiến độ và hiệu quả các công việc của bạn đăng tải.</p>
                            </div>
                            <div className="flex gap-2">
                                <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors">
                                    <span className="material-symbols-outlined text-lg">filter_list</span> Bộ lọc
                                </button>
                                <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors">
                                    <span className="material-symbols-outlined text-lg">download</span> Xuất báo cáo
                                </button>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                            <div className="border-b border-slate-100 px-6 overflow-x-auto">
                                <div className="flex gap-8">
                                    <button className="py-4 text-sm font-bold border-b-2 border-primary text-primary whitespace-nowrap">Tất cả công việc</button>
                                    <button className="py-4 text-sm font-semibold text-slate-500 border-b-2 border-transparent hover:text-slate-700 whitespace-nowrap">Đang tuyển (4)</button>
                                    <button className="py-4 text-sm font-semibold text-slate-500 border-b-2 border-transparent hover:text-slate-700 whitespace-nowrap">Đang thực hiện (3)</button>
                                    <button className="py-4 text-sm font-semibold text-slate-500 border-b-2 border-transparent hover:text-slate-700 whitespace-nowrap">Hoàn thành (24)</button>
                                </div>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="bg-slate-50/50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                                            <th className="px-6 py-4">Tên công việc</th>
                                            <th className="px-6 py-4">Trạng thái</th>
                                            <th className="px-6 py-4">Ngân sách</th>
                                            <th className="px-6 py-4">Hạn chót</th>
                                            <th className="px-6 py-4 text-right">Thao tác</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        <tr className="hover:bg-slate-50 transition-colors">
                                            <td className="px-6 py-5">
                                                <div className="flex items-center gap-3">
                                                    <div className="h-10 w-10 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
                                                        <span className="material-symbols-outlined">palette</span>
                                                    </div>
                                                    <div>
                                                        <div className="font-bold text-slate-900">Thiết kế UI/UX App Mobile</div>
                                                        <div className="text-xs text-slate-500">TechNova Solutions</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-5">
                                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-bold">
                                                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500"></span> Đang tuyển
                                                </span>
                                            </td>
                                            <td className="px-6 py-5 font-bold text-slate-700">2.000.000đ</td>
                                            <td className="px-6 py-5 text-slate-500 text-sm">20/10/2026</td>
                                            <td className="px-6 py-5 text-right">
                                                <Link href="/employer/jobs/1" className="text-primary hover:underline text-sm font-bold">Xem chi tiết</Link>
                                            </td>
                                        </tr>
                                        <tr className="hover:bg-slate-50 transition-colors">
                                            <td className="px-6 py-5">
                                                <div className="flex items-center gap-3">
                                                    <div className="h-10 w-10 rounded-lg bg-indigo-100 flex items-center justify-center text-indigo-600">
                                                        <span className="material-symbols-outlined">code</span>
                                                    </div>
                                                    <div>
                                                        <div className="font-bold text-slate-900">Lập trình Landing Page</div>
                                                        <div className="text-xs text-slate-500">Green Eco Start</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-5">
                                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold">
                                                    <span className="h-1.5 w-1.5 rounded-full bg-blue-500"></span> Đang thực hiện
                                                </span>
                                            </td>
                                            <td className="px-6 py-5 font-bold text-slate-700">5.000.000đ</td>
                                            <td className="px-6 py-5 text-slate-500 text-sm">25/10/2026</td>
                                            <td className="px-6 py-5 text-right">
                                                <Link href="/employer/jobs/2" className="text-primary hover:underline text-sm font-bold">Cập nhật</Link>
                                            </td>
                                        </tr>
                                        <tr className="hover:bg-slate-50 transition-colors">
                                            <td className="px-6 py-5">
                                                <div className="flex items-center gap-3">
                                                    <div className="h-10 w-10 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600">
                                                        <span className="material-symbols-outlined">description</span>
                                                    </div>
                                                    <div>
                                                        <div className="font-bold text-slate-900">Viết nội dung Fanpage</div>
                                                        <div className="text-xs text-slate-500">Fashion Hub VN</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-5">
                                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold">
                                                    <span className="material-symbols-outlined text-sm">check_circle</span> Hoàn thành
                                                </span>
                                            </td>
                                            <td className="px-6 py-5 font-bold text-slate-700">1.500.000đ</td>
                                            <td className="px-6 py-5 text-slate-500 text-sm">15/10/2026</td>
                                            <td className="px-6 py-5 text-right">
                                                <button className="text-primary hover:underline text-sm font-bold">Đánh giá</button>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                            <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between">
                                <div className="text-sm text-slate-500">Hiển thị 3 trong tổng số 31 công việc</div>
                                <div className="flex gap-2">
                                    <button className="h-8 w-8 flex items-center justify-center rounded-lg border border-slate-200 hover:bg-slate-50"><span className="material-symbols-outlined text-lg">chevron_left</span></button>
                                    <button className="h-8 w-8 flex items-center justify-center rounded-lg bg-primary text-white font-bold text-xs">1</button>
                                    <button className="h-8 w-8 flex items-center justify-center rounded-lg border border-slate-200 hover:bg-slate-50 font-bold text-xs">2</button>
                                    <button className="h-8 w-8 flex items-center justify-center rounded-lg border border-slate-200 hover:bg-slate-50"><span className="material-symbols-outlined text-lg">chevron_right</span></button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <aside className="w-full lg:w-80 space-y-6">
                        <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary">analytics</span> Thống kê hiệu quả
                        </h3>
                        <div className="space-y-4">
                            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden group">
                                <div className="absolute -right-4 -top-4 w-20 h-20 bg-primary/5 rounded-full group-hover:scale-150 transition-transform duration-500"></div>
                                <p className="text-slate-500 text-sm font-medium">Tổng chi phí tháng này</p>
                                <div className="mt-2 flex items-end justify-between">
                                    <p className="text-2xl font-black text-slate-900 tracking-tight">15.500.000đ</p>
                                </div>
                            </div>
                            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden group">
                                <div className="absolute -right-4 -top-4 w-20 h-20 bg-indigo-500/5 rounded-full group-hover:scale-150 transition-transform duration-500"></div>
                                <p className="text-slate-500 text-sm font-medium">Số job đã hoàn thành</p>
                                <div className="mt-2 flex items-end justify-between">
                                    <p className="text-2xl font-black text-slate-900 tracking-tight">12 công việc</p>
                                </div>
                            </div>
                            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden group">
                                <div className="absolute -right-4 -top-4 w-20 h-20 bg-amber-500/5 rounded-full group-hover:scale-150 transition-transform duration-500"></div>
                                <p className="text-slate-500 text-sm font-medium">Đánh giá trung bình gửi ứng viên</p>
                                <div className="mt-2 flex items-end justify-between">
                                    <div className="flex items-center gap-2">
                                        <p className="text-2xl font-black text-slate-900 tracking-tight">4.9/5</p>
                                        <div className="flex text-amber-400">
                                            <span className="material-symbols-outlined text-lg fill-current">star</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </aside>
                </div>
            </main>
        </div>
    );
}

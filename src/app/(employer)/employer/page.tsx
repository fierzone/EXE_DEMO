import Link from "next/link";
import Image from "next/image";

export default function EmployerDashboard() {
    return (
        <div className="flex h-screen overflow-hidden bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100">
            {/* Sidebar */}
            <aside className="w-64 flex-shrink-0 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col">
                <div className="p-6 flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white">
                        <span className="material-symbols-outlined text-2xl">rocket_launch</span>
                    </div>
                    <div>
                        <h1 className="text-lg font-bold leading-none">J4U Employer</h1>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Quản trị tuyển dụng</p>
                    </div>
                </div>

                <nav className="flex-1 px-4 space-y-1">
                    <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary text-white" href="/employer">
                        <span className="material-symbols-outlined">dashboard</span>
                        <span className="text-sm font-semibold">Tổng quan</span>
                    </Link>
                    <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors" href="/employer/post-job">
                        <span className="material-symbols-outlined">add_circle</span>
                        <span className="text-sm font-medium">Đăng job</span>
                    </Link>
                    <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors" href="/employer/jobs">
                        <span className="material-symbols-outlined">work</span>
                        <span className="text-sm font-medium">Việc đã đăng</span>
                    </Link>
                    <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors" href="/employer/candidates">
                        <span className="material-symbols-outlined">group</span>
                        <span className="text-sm font-medium">Ứng viên</span>
                    </Link>
                    <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors" href="/messages">
                        <span className="material-symbols-outlined">chat_bubble</span>
                        <span className="text-sm font-medium">Tin nhắn</span>
                        <span className="ml-auto bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">3</span>
                    </Link>
                </nav>

                <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-1">
                    <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors" href="/settings">
                        <span className="material-symbols-outlined">settings</span>
                        <span className="text-sm font-medium">Cài đặt</span>
                    </Link>
                    <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-red-500 hover:bg-red-50 transition-colors" href="/">
                        <span className="material-symbols-outlined">logout</span>
                        <span className="text-sm font-medium">Về trang chính</span>
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col overflow-hidden bg-background-light dark:bg-background-dark">
                {/* Top Header */}
                <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-8 z-10 shrink-0">
                    <div className="relative w-96">
                        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
                        <input className="w-full pl-10 pr-4 py-2 bg-slate-100 border-none outline-none rounded-xl text-sm focus:ring-2 focus:ring-primary transition-all" placeholder="Tìm kiếm ứng viên, công việc..." type="text" />
                    </div>

                    <div className="flex items-center gap-4">
                        <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors relative">
                            <span className="material-symbols-outlined">notifications</span>
                            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-primary rounded-full border-2 border-white"></span>
                        </button>
                        <div className="h-8 w-px bg-slate-200"></div>
                        <div className="flex items-center gap-3">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-bold leading-none">Minh Trần</p>
                                <p className="text-xs text-slate-500 mt-1">HR Manager</p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white overflow-hidden">
                                <img alt="Avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKBu2yvm-DCUPVPc74YpUd2CYceAgcjAj7oNY0abAhUsZvelGTh0qfnydtllEBIwYVqEuH0VtFV4YS606idzl1dyWaMu1bmChdDmNJd5ev7CI3kwOMi-QUFh9SlYXuSvpsDCgNyHRKSdfSaH7GGr91El_DoqG7c3ygDV4ZIlEvovzwGrk-o2rYQomPn3TLean6xl1Y_KU6l_JzQCcOdUud7jH1TPE1V5Zk2Y606RiZjJ6W-MD9Hgc5L2VvCjKO5-0db_Mdt3GlFkM" />
                            </div>
                        </div>
                    </div>
                </header>

                {/* Dashboard Body */}
                <div className="flex-1 overflow-y-auto p-8 space-y-8">
                    {/* Welcome Section */}
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-3xl font-black tracking-tight italic">Chào mừng trở lại, Anh Tuấn! 👋</h2>
                            <p className="text-slate-500 font-medium italic">Bạn có <span className="text-primary font-bold">12 ứng viên FPT</span> đang chờ duyệt hồ sơ.</p>
                        </div>
                        <Link href="/employer/post-job" className="bg-primary hover:bg-blue-700 text-white px-8 py-3 rounded-[1.5rem] font-black flex items-center gap-2 transition-all shadow-xl shadow-primary/20 scale-105 hover:scale-110 active:scale-95 italic">
                            <span className="material-symbols-outlined font-black">add_circle</span>
                            Đăng Task mới
                        </Link>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm group hover:border-primary/20 transition-all">
                            <div className="flex items-center justify-between mb-4">
                                <div className="p-3 bg-blue-50 text-primary rounded-2xl group-hover:scale-110 transition-transform">
                                    <span className="material-symbols-outlined font-black">task</span>
                                </div>
                                <span className="text-primary text-[10px] font-black bg-primary/10 px-3 py-1 rounded-full uppercase italic">Đang chạy</span>
                            </div>
                            <p className="text-slate-400 text-xs font-black uppercase tracking-widest">Tasks đang mở</p>
                            <h3 className="text-4xl font-black mt-1 italic tracking-tighter text-slate-900">08</h3>
                        </div>
                        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm group hover:border-secondary/20 transition-all">
                            <div className="flex items-center justify-between mb-4">
                                <div className="p-3 bg-green-50 text-secondary rounded-2xl group-hover:scale-110 transition-transform">
                                    <span className="material-symbols-outlined font-black">group</span>
                                </div>
                                <span className="text-secondary text-[10px] font-black bg-green-50 px-3 py-1 rounded-full uppercase italic">Sẵn sàng</span>
                            </div>
                            <p className="text-slate-400 text-xs font-black uppercase tracking-widest">Ứng viên FPT mới</p>
                            <h3 className="text-4xl font-black mt-1 italic tracking-tighter text-slate-900">42</h3>
                        </div>
                        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm group hover:border-amber-500/20 transition-all">
                            <div className="flex items-center justify-between mb-4">
                                <div className="p-3 bg-amber-50 text-amber-500 rounded-2xl group-hover:scale-110 transition-transform">
                                    <span className="material-symbols-outlined font-black">payments</span>
                                </div>
                                <div className="flex flex-col items-end">
                                    <span className="text-amber-500 text-[10px] font-black bg-amber-50 px-3 py-1 rounded-full uppercase italic">Chi trả</span>
                                </div>
                            </div>
                            <p className="text-slate-400 text-xs font-black uppercase tracking-widest">Ngân sách đã dùng</p>
                            <h3 className="text-4xl font-black mt-1 italic tracking-tighter text-slate-900">8.5M <span className="text-sm font-medium">đ</span></h3>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Activity Chart - Modernized */}
                        <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="font-black text-xl italic text-slate-900">Hiệu suất tuyển dụng</h3>
                                <select className="bg-slate-50 border-none outline-none rounded-xl text-xs font-black uppercase tracking-widest py-2 px-4 focus:ring-2 focus:ring-primary/20">
                                    <option>7 ngày qua</option>
                                    <option>Học kỳ này</option>
                                </select>
                            </div>
                            <div className="h-64 relative flex flex-col justify-end gap-2">
                                <div className="flex items-end justify-between h-48 px-2">
                                    <div className="w-10 bg-primary/20 rounded-t-lg transition-all hover:bg-primary/40 relative group" style={{ height: "40%" }}></div>
                                    <div className="w-10 bg-primary/20 rounded-t-lg transition-all hover:bg-primary/40" style={{ height: "60%" }}></div>
                                    <div className="w-10 bg-primary rounded-t-lg transition-all hover:bg-primary/90" style={{ height: "85%" }}></div>
                                    <div className="w-10 bg-primary/20 rounded-t-lg transition-all hover:bg-primary/40" style={{ height: "55%" }}></div>
                                    <div className="w-10 bg-primary/20 rounded-t-lg transition-all hover:bg-primary/40" style={{ height: "75%" }}></div>
                                    <div className="w-10 bg-primary/20 rounded-t-lg transition-all hover:bg-primary/40" style={{ height: "45%" }}></div>
                                    <div className="w-10 bg-primary/20 rounded-t-lg transition-all hover:bg-primary/40" style={{ height: "30%" }}></div>
                                </div>
                                <div className="flex justify-between px-2 pt-2 border-t border-slate-100">
                                    <span className="text-[10px] text-slate-500 font-bold">T2</span>
                                    <span className="text-[10px] text-slate-500 font-bold">T3</span>
                                    <span className="text-[10px] text-slate-500 font-bold">T4</span>
                                    <span className="text-[10px] text-slate-500 font-bold">T5</span>
                                    <span className="text-[10px] text-slate-500 font-bold">T6</span>
                                    <span className="text-[10px] text-slate-500 font-bold">T7</span>
                                    <span className="text-[10px] text-slate-500 font-bold">CN</span>
                                </div>
                            </div>
                        </div>

                        {/* Right Panel: Top Candidates */}
                        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="font-bold text-lg">Ứng viên tiềm năng</h3>
                                <Link className="text-primary text-xs font-bold hover:underline" href="#">Xem tất cả</Link>
                            </div>
                            <div className="space-y-4 flex-1">
                                <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer border border-transparent hover:border-slate-200">
                                    <div className="w-10 h-10 rounded-full bg-slate-100 overflow-hidden shrink-0">
                                        <img alt="Candidate" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAbvnoeFZNFInvj6f5Ot9lZ8bZCzrGVeInh4eOAyDteCP9SZwxVOufNx1K5laOFTT6UmocoghRZNB1Gv9wIQrhMVO0OYe5Dh_am53lNV_O8Gzci2TM2Ht8XeJU4MQFFaV86BsSlVYK82XAIMlkuvSCDKSTEA_GLYT-BGBq7T8OCcpMKD01H-Ra_G52AdgSFuAV5M33npY2gXY35jkf90uegWcDOdHrBNTdllVOHfRbNQYjD_7R6u8uGFAtDfN5fyZ7ggmt4My4UdxQ" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-bold truncate">Nguyễn Thu Hà</p>
                                        <p className="text-[10px] text-slate-500">UI/UX Designer • 5 năm kn</p>
                                    </div>
                                    <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">9.2</span>
                                </div>
                                <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer border border-transparent hover:border-slate-200">
                                    <div className="w-10 h-10 rounded-full bg-slate-100 overflow-hidden shrink-0">
                                        <img alt="Candidate" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCaj1HEza_az8AEHy9fLkLGCIJ_D41J5nAF7-8WbOOAnS9t-QnFfWpzCARmaWDcalmdj59CQy60xCw8qFbuaKdhbE-jr6cq1nsKJsO1qGDlqqO8IVs1FGrsr1hiON-eyA7PIOpVKxWpjrycKJVrMZ8XJK8igl8XTD_ADjS0yAvKrkAGaIGdjxXQMw8rtN_zeRxVzE65vB72GSm2HaOpwWt-1DKmmAnWNeoBLTTPspYxTA3dpMGPS-Ni5gG-2s66mtAXvJRibSSFXQI" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-bold truncate">Lê Văn Nam</p>
                                        <p className="text-[10px] text-slate-500">Fullstack Dev • 3 năm kn</p>
                                    </div>
                                    <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">8.8</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Recent Jobs Table */}
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                        <div className="p-6 border-b border-slate-200 flex items-center justify-between">
                            <h3 className="font-bold text-lg">Việc làm gần đây</h3>
                            <div className="flex gap-2">
                                <button className="p-2 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors">
                                    <span className="material-symbols-outlined text-sm">filter_list</span>
                                </button>
                            </div>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="bg-slate-50">
                                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Vị trí tuyển dụng</th>
                                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Ngày đăng</th>
                                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Trạng thái</th>
                                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Thao tác</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    <tr className="hover:bg-slate-50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded bg-blue-100 flex items-center justify-center">
                                                    <span className="material-symbols-outlined text-primary text-sm">brush</span>
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold">Senior UI/UX Designer</p>
                                                    <p className="text-[11px] text-slate-500">Design Team • Hồ Chí Minh</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-slate-600">12/05/2026</td>
                                        <td className="px-6 py-4">
                                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-green-100 text-green-700">
                                                <span className="w-1.5 h-1.5 rounded-full bg-green-600"></span> Đang tuyển
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="text-slate-400 hover:text-primary transition-colors">
                                                <span className="material-symbols-outlined">more_horiz</span>
                                            </button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

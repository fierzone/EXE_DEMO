import Link from "next/link";
import Image from "next/image";

export default function EmployerCandidatesPage() {
    return (
        <div className="bg-background-light min-h-screen text-slate-900 flex flex-col">
            <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md px-6 md:px-10 py-3">
                <div className="mx-auto flex max-w-[1440px] items-center justify-between">
                    <div className="flex items-center gap-8">
                        <div className="flex items-center gap-3 text-primary">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white">
                                <span className="material-symbols-outlined text-2xl">work</span>
                            </div>
                            <h2 className="text-xl font-bold tracking-tight">J4U Employer</h2>
                        </div>
                        <nav className="hidden items-center gap-6 lg:flex">
                            <Link className="text-sm font-semibold text-slate-600 hover:text-primary" href="/employer">Bảng điều khiển</Link>
                            <Link className="text-sm font-semibold text-slate-600 hover:text-primary" href="/employer/jobs">Tin tuyển dụng</Link>
                            <Link className="text-sm font-semibold text-primary" href="/employer/candidates">Ứng viên</Link>
                            <Link className="text-sm font-semibold text-slate-600 hover:text-primary" href="#">Công ty</Link>
                        </nav>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="relative hidden sm:block">
                            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
                            <input className="h-10 w-64 rounded-lg border-none bg-slate-100 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Tìm kiếm nhanh..." type="text" />
                        </div>
                        <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                            <span className="material-symbols-outlined">notifications</span>
                        </button>
                        <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                            <span className="material-symbols-outlined">settings</span>
                        </button>
                        <div className="h-10 w-10 overflow-hidden rounded-full border-2 border-white shadow-sm">
                            <img alt="Profile" className="h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWjrwwETW4Qa-LNxvwxe6DUx6qZF1xgxQkNwzMmffxbNDsXXCJcSzU_sBeBlKkir5rZSVVfWH51zOTLRQLHEW2WPU6w4BVs5PERVs1iHBNLdRH81m2GehK7bJj5y_vWuEJ-9C0O0RiM-5ojJPjmeoFSj8nW1JIgai2EiiVZUVBK-8Reus5iEbkIWLweuKTtrCarTwxDXbyr3wKoH0ugPGNTiw7b0UnMObLH0bN9tjh_BnPrQvibTLifFZrbDcoVPitpcPEuS7SVMg" />
                        </div>
                    </div>
                </div>
            </header>

            <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-6 py-8 md:px-10">
                {/* Breadcrumbs */}
                <nav className="mb-6 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 italic">
                    <Link className="hover:text-primary transition-colors" href="/employer">Dashboard</Link>
                    <span className="material-symbols-outlined text-base">chevron_right</span>
                    <span className="text-slate-900">Task: Thiết kế Landing Page Startup</span>
                </nav>

                {/* Header Section */}
                <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <div>
                        <h1 className="text-4xl font-black italic tracking-tighter text-slate-900 leading-none mb-3">Quản lý <span className="text-primary italic">Ứng viên FPT</span></h1>
                        <p className="text-slate-500 font-medium italic">Task: <span className="font-black text-secondary uppercase tracking-tight">Thiết kế Landing Page Startup</span> — 12 sinh viên đang chờ duyệt</p>
                    </div>
                    <div className="flex gap-4">
                        <button className="flex items-center gap-2 rounded-2xl border-2 border-slate-100 bg-white px-6 py-3 text-sm font-black italic shadow-sm hover:bg-slate-50 transition-all active:scale-95">
                            <span className="material-symbols-outlined text-xl font-bold">chat</span>
                            Chat với Top 1
                        </button>
                        <button className="flex items-center gap-2 rounded-2xl bg-slate-900 px-8 py-3 text-sm font-black italic text-white shadow-xl shadow-slate-900/10 hover:bg-black transition-all active:scale-95">
                            <span className="material-symbols-outlined text-xl font-bold">bolt</span>
                            Tuyển gấp
                        </button>
                    </div>
                </div>

                {/* Tabs & Search */}
                <div className="mb-6 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex border-b border-slate-200">
                        <button className="relative border-b-2 border-primary px-6 py-3 text-sm font-bold text-primary">
                            Chờ duyệt
                            <span className="ml-2 inline-flex items-center justify-center rounded-full bg-primary/10 px-2 py-0.5 text-xs">24</span>
                        </button>
                        <button className="px-6 py-3 text-sm font-bold text-slate-500 hover:text-slate-700">
                            Đã duyệt
                            <span className="ml-2 inline-flex items-center justify-center rounded-full bg-slate-100 px-2 py-0.5 text-xs">156</span>
                        </button>
                        <button className="px-6 py-3 text-sm font-bold text-slate-500 hover:text-slate-700">
                            Từ chối
                            <span className="ml-2 inline-flex items-center justify-center rounded-full bg-slate-100 px-2 py-0.5 text-xs">42</span>
                        </button>
                    </div>
                    <div className="relative w-full lg:max-w-md">
                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
                        <input className="h-12 w-full rounded-xl border-slate-200 bg-white pl-12 pr-4 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" placeholder="Tìm kiếm theo tên, kỹ năng hoặc trường học..." type="text" />
                    </div>
                </div>

                {/* Applicants List */}
                <div className="grid gap-6">
                    {/* Applicant Card 1 */}
                    <div className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-primary/30 hover:shadow-md lg:flex-row lg:items-center">
                        <div className="flex flex-1 items-start gap-5">
                            <div className="relative shrink-0">
                                <img alt="Applicant" className="h-20 w-20 rounded-2xl object-cover shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuASNx0ej1RYFycp2x-QWPwuPlqHsSZPcfC-Ohtel3sJtngFSlXTq9mzVxQMa38KCtvzKiTQGziwOqWQPpiRhnbkwB432RELWDVz9ESM3drLD1xYEd2POT-KxTwYaIWMqeYjRWK_WtNO9kZmdWPEExmbIlg7pHK7HJ161o9g31y4YEbu4z1plCYHz52j8JvxpGliE_If9c9qJMdC2jZHpDRKgPM8W_g9wOfbQgAN08W8BnuTd6g5QPBOGhePmQGojMXX7LUvZUK7Fq8" />
                                <div className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-green-500 text-[10px] font-bold text-white">
                                    98%
                                </div>
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center gap-2">
                                    <h3 className="text-lg font-bold">Nguyễn Minh Quân</h3>
                                    <span className="flex items-center text-amber-500">
                                        <span className="material-symbols-outlined text-lg fill-current">star</span>
                                        <span className="text-sm font-bold ml-0.5">4.9</span>
                                    </span>
                                </div>
                                <p className="text-sm text-slate-600 font-medium">Đại học Bách Khoa TP.HCM</p>
                                <div className="mt-3 flex flex-wrap gap-2">
                                    <span className="rounded-lg bg-primary/5 px-2.5 py-1 text-xs font-bold text-primary">ReactJS</span>
                                    <span className="rounded-lg bg-primary/5 px-2.5 py-1 text-xs font-bold text-primary">TypeScript</span>
                                    <span className="rounded-lg bg-primary/5 px-2.5 py-1 text-xs font-bold text-primary">Next.js</span>
                                    <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600">+3 khác</span>
                                </div>
                            </div>
                        </div>
                        <div className="mt-6 flex flex-wrap items-center justify-end gap-3 lg:mt-0">
                            <button className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors">
                                <span className="material-symbols-outlined">mail</span>
                            </button>
                            <button className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-6 py-2.5 text-sm font-bold text-rose-600 transition-colors hover:bg-rose-100 lg:flex-none">
                                Từ chối
                            </button>
                            <button className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-8 py-2.5 text-sm font-bold text-white transition-opacity hover:opacity-90 lg:flex-none">
                                Duyệt hồ sơ
                            </button>
                        </div>
                    </div>

                    {/* Applicant Card 2 */}
                    <div className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-primary/30 hover:shadow-md lg:flex-row lg:items-center">
                        <div className="flex flex-1 items-start gap-5">
                            <div className="relative shrink-0">
                                <img alt="Applicant" className="h-20 w-20 rounded-2xl object-cover shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAo0owm2KIryuenUsBExoTqVYbSPWZweNO7M7QOdjXE8FST9nrjAtvvbOxbeABJ8qAEs5MD8eMPWQgSIC2S9GUZkMatCyButUXlCpmBeWHUhqtGJz7cS3ZlNDoDmxFpNJ32URKsnxFanvY3_bw6BiVW_Xs21KMvR0wChutBeobAWQ7_AfBuBwlRpJya8wTTSGPaxHd0za3J7gDdqiHD_fwFMh6IIAIzXgpUQFml_6o28XWutqEq8ocmkvUJk14uglFQH-lRmIBhMFE" />
                                <div className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-green-500 text-[10px] font-bold text-white">
                                    92%
                                </div>
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center gap-2">
                                    <h3 className="text-lg font-bold">Lê Thị Mai Anh</h3>
                                    <span className="flex items-center text-amber-500">
                                        <span className="material-symbols-outlined text-lg fill-current">star</span>
                                        <span className="text-sm font-bold ml-0.5">4.7</span>
                                    </span>
                                </div>
                                <p className="text-sm text-slate-600 font-medium">Đại học FPT</p>
                                <div className="mt-3 flex flex-wrap gap-2">
                                    <span className="rounded-lg bg-primary/5 px-2.5 py-1 text-xs font-bold text-primary">ReactJS</span>
                                    <span className="rounded-lg bg-primary/5 px-2.5 py-1 text-xs font-bold text-primary">Tailwind CSS</span>
                                    <span className="rounded-lg bg-primary/5 px-2.5 py-1 text-xs font-bold text-primary">Redux</span>
                                    <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600">+2 khác</span>
                                </div>
                            </div>
                        </div>
                        <div className="mt-6 flex flex-wrap items-center justify-end gap-3 lg:mt-0">
                            <button className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors">
                                <span className="material-symbols-outlined">mail</span>
                            </button>
                            <button className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-6 py-2.5 text-sm font-bold text-rose-600 transition-colors hover:bg-rose-100 lg:flex-none">
                                Từ chối
                            </button>
                            <button className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-8 py-2.5 text-sm font-bold text-white transition-opacity hover:opacity-90 lg:flex-none">
                                Duyệt hồ sơ
                            </button>
                        </div>
                    </div>
                </div>

                {/* Pagination */}
                <div className="mt-10 flex items-center justify-between border-t border-slate-200 pt-6">
                    <p className="text-sm text-slate-500">Hiển thị <span className="font-bold text-slate-900">1-2</span> trong số <span className="font-bold text-slate-900">24</span> ứng viên</p>
                    <div className="flex gap-2">
                        <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white disabled:opacity-50" disabled>
                            <span className="material-symbols-outlined text-xl">chevron_left</span>
                        </button>
                        <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-sm font-bold text-white">1</button>
                        <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-sm font-bold hover:bg-slate-50">2</button>
                        <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-sm font-bold hover:bg-slate-50">3</button>
                        <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white">
                            <span className="material-symbols-outlined text-xl">chevron_right</span>
                        </button>
                    </div>
                </div>
            </main>

            <footer className="mt-auto border-t border-slate-200 bg-white py-6 px-10">
                <div className="mx-auto flex max-w-[1440px] items-center justify-between text-sm text-slate-500">
                    <p>© 2024 J4U Employer. Nền tảng tuyển dụng thông minh.</p>
                    <div className="flex gap-6">
                        <Link className="hover:text-primary transition-colors" href="#">Hỗ trợ</Link>
                        <Link className="hover:text-primary transition-colors" href="#">Điều khoản</Link>
                        <Link className="hover:text-primary transition-colors" href="#">Bảo mật</Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}

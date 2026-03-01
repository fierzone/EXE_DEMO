import Link from "next/link";
import Image from "next/image";

export default function CandidateProfilePage({ params }: { params: { id: string } }) {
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
                        </nav>
                    </div>
                </div>
            </header>

            <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-6 py-8 md:px-10">
                {/* Breadcrumbs */}
                <nav className="mb-6 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 italic">
                    <Link className="hover:text-primary transition-colors" href="/employer/candidates">Danh sách ứng viên</Link>
                    <span className="material-symbols-outlined text-base">chevron_right</span>
                    <span className="text-slate-900">Chi tiết hồ sơ Nguyễn Văn A</span>
                </nav>

                <div className="grid gap-6 md:grid-cols-3">
                    {/* Left Sidebar: Avatar & Basic Info */}
                    <div className="col-span-1 border border-slate-200 bg-white rounded-2xl p-6 shadow-sm flex flex-col items-center text-center">
                        <div className="h-32 w-32 overflow-hidden rounded-full border-4 border-slate-100 shadow-sm mb-4">
                            <img alt="Applicant" className="h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuASNx0ej1RYFycp2x-QWPwuPlqHsSZPcfC-Ohtel3sJtngFSlXTq9mzVxQMa38KCtvzKiTQGziwOqWQPpiRhnbkwB432RELWDVz9ESM3drLD1xYEd2POT-KxTwYaIWMqeYjRWK_WtNO9kZmdWPEExmbIlg7pHK7HJ161o9g31y4YEbu4z1plCYHz52j8JvxpGliE_If9c9qJMdC2jZHpDRKgPM8W_g9wOfbQgAN08W8BnuTd6g5QPBOGhePmQGojMXX7LUvZUK7Fq8" />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900">Nguyễn Văn A</h2>
                        <p className="text-sm font-medium text-slate-500 mb-4">Senior UI/UX Designer</p>

                        <div className="w-full flex flex-col gap-3">
                            <button className="w-full py-3 bg-primary text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition">
                                <span className="material-symbols-outlined">how_to_reg</span>
                                Trúng tuyển
                            </button>
                            <button className="w-full py-3 bg-rose-50 border border-rose-200 text-rose-600 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-rose-100 transition">
                                <span className="material-symbols-outlined">block</span>
                                Loại hồ sơ
                            </button>
                        </div>
                    </div>

                    {/* Right Content: Details */}
                    <div className="col-span-1 md:col-span-2 space-y-6">
                        <div className="border border-slate-200 bg-white rounded-2xl p-6 shadow-sm">
                            <h3 className="text-lg font-bold border-b border-slate-100 pb-3 mb-4 flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary">person</span>
                                Thông tin chung
                            </h3>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                    <p className="text-slate-500 mb-1">Email</p>
                                    <p className="font-semibold text-slate-800">nguyenvana@example.com</p>
                                </div>
                                <div>
                                    <p className="text-slate-500 mb-1">Số điện thoại</p>
                                    <p className="font-semibold text-slate-800">0901234567</p>
                                </div>
                                <div>
                                    <p className="text-slate-500 mb-1">Trường đại học</p>
                                    <p className="font-semibold text-slate-800">Đại học FPT</p>
                                </div>
                                <div>
                                    <p className="text-slate-500 mb-1">Kinh nghiệm</p>
                                    <p className="font-semibold text-slate-800">3 năm</p>
                                </div>
                            </div>
                        </div>

                        <div className="border border-slate-200 bg-white rounded-2xl p-6 shadow-sm">
                            <h3 className="text-lg font-bold border-b border-slate-100 pb-3 mb-4 flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary">psychology</span>
                                Kỹ năng (95% độ phù hợp)
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                <span className="bg-primary/10 text-primary border border-primary/20 px-4 py-2 rounded-xl text-sm font-bold">Figma</span>
                                <span className="bg-primary/10 text-primary border border-primary/20 px-4 py-2 rounded-xl text-sm font-bold">UI Design</span>
                                <span className="bg-primary/10 text-primary border border-primary/20 px-4 py-2 rounded-xl text-sm font-bold">Prototyping</span>
                                <span className="bg-slate-100 text-slate-700 px-4 py-2 rounded-xl text-sm font-medium">Design Systems</span>
                                <span className="bg-slate-100 text-slate-700 px-4 py-2 rounded-xl text-sm font-medium">Adobe Illustrator</span>
                            </div>
                        </div>

                        <div className="border border-slate-200 bg-white rounded-2xl p-6 shadow-sm">
                            <h3 className="text-lg font-bold border-b border-slate-100 pb-3 mb-4 flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary">work_history</span>
                                Thư giới thiệu (Cover Letter)
                            </h3>
                            <p className="text-slate-600 text-sm leading-relaxed">
                                Kính gửi nhà tuyển dụng,
                                <br /><br />
                                Tôi là Nguyễn Văn A, tôi rất hào hứng khi thấy tin tuyển dụng vị trí Senior UI/UX Designer của Quý công ty. Với 3 năm kinh nghiệm trong việc thiết kế các sản phẩm ứng dụng di động và hệ thống web phức tạp, tôi tự tin rằng mình có thể mang lại những giải pháp tinh gọn, tối ưu trải nghiệm người dùng hiện đại theo yêu cầu của dự án.
                                <br /><br />
                                Rất mong có cơ hội trao đổi trực tiếp với anh/chị. Cảm ơn!
                            </p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

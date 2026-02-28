"use client"
import Link from "next/link";
import { useParams } from "next/navigation";

export default function JobDetailsPage() {
    const params = useParams();
    const id = params.id;

    return (
        <main className="bg-slate-50 min-h-screen pt-24 pb-24">
            <div className="max-w-[1440px] mx-auto px-6">
                {/* Breadcrumbs */}
                <nav className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-8 italic">
                    <Link href="/jobs" className="hover:text-primary transition-colors">Task Marketplace</Link>
                    <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                    <span className="text-slate-900">Chi tiết Task #{id}</span>
                </nav>

                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Main Detail Content */}
                    <div className="flex-1 space-y-12">
                        <section className="bg-white p-10 md:p-14 rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-200/20 relative overflow-hidden">
                            {/* Accent Decor */}
                            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 -mr-20 -mt-20 rounded-full blur-3xl"></div>

                            <div className="relative z-10">
                                <div className="flex flex-col md:flex-row gap-8 items-start mb-8 border-b border-slate-50 pb-8">
                                    <div className="w-32 h-32 bg-slate-50 rounded-[2.5rem] flex items-center justify-center shrink-0 border border-slate-100 shadow-sm rotate-3">
                                        <span className="material-symbols-outlined text-6xl text-primary font-black">draw</span>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex flex-wrap gap-2 mb-4">
                                            <span className="text-[10px] font-black bg-primary/10 text-primary px-3 py-1 rounded-full uppercase italic">Hot Task</span>
                                            <span className="text-[10px] font-black bg-secondary/10 text-secondary px-3 py-1 rounded-full uppercase italic">Verified SME</span>
                                            <span className="text-[10px] font-black bg-amber-500/10 text-amber-500 px-3 py-1 rounded-full uppercase italic">FPT Students Only</span>
                                        </div>
                                        <h1 className="text-4xl md:text-5xl font-black text-slate-900 italic tracking-tighter leading-[0.9] mb-4">
                                            Thiết kế Poster Sự kiện <br /> Campus FPT <span className="text-primary italic">#J4U</span>
                                        </h1>
                                        <div className="flex flex-wrap gap-x-8 gap-y-3 text-xs font-black text-slate-400 uppercase italic">
                                            <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-sm font-black">location_on</span> Campus Quận 9</span>
                                            <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-sm font-black">schedule</span> 3 ngày còn lại</span>
                                            <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-sm font-black">group</span> 12 Ứng tuyển</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="prose prose-slate max-w-none">
                                    <h3 className="text-xl font-black italic mb-4">Mô tả công việc</h3>
                                    <p className="text-slate-600 font-medium italic leading-relaxed mb-8">
                                        Chúng tôi đang tìm kiếm một bạn sinh viên FPT có khả năng thiết kế Graphic Design tốt để hỗ trợ thiết kế bộ Poster và Standee cho sự kiện Launching sản phẩm sắp tới tại Campus. Công việc hoàn toàn online, sản phẩm được nghiệm thu theo từng task.
                                    </p>

                                    <h3 className="text-xl font-black italic mb-4">Yêu cầu năng lực</h3>
                                    <ul className="space-y-3 mb-10">
                                        {[
                                            "Thành thạo Photoshop/Illustrator hoặc Canva Pro",
                                            "Có gout thẩm mỹ trẻ trung, hiện đại đúng vibe Gen Z",
                                            "Đảm bảo deadline gắt (2 ngày/1 sản phẩm)",
                                            "Ưu tiên sinh viên ngành Graphic Design hoặc Marketing"
                                        ].map((req, i) => (
                                            <li key={i} className="flex items-center gap-3 text-sm font-bold text-slate-600 italic">
                                                <span className="material-symbols-outlined text-secondary font-black">check_circle</span>
                                                {req}
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="p-10 bg-slate-900 rounded-[2rem] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
                                        <div>
                                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Task Budget</p>
                                            <p className="text-4xl font-black italic tracking-tighter">450.000 <span className="text-sm font-bold">đ</span></p>
                                        </div>
                                        <button className="w-full md:w-auto bg-primary hover:bg-blue-700 text-white px-12 py-4 rounded-xl font-black italic text-lg shadow-xl shadow-primary/20 transition-all active:scale-95">
                                            Apply Task ngay
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>

                    {/* Sidebar: Employer Info */}
                    <aside className="w-full lg:w-[380px] space-y-8">
                        <section className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm">
                            <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-8 italic">Về Nhà tuyển dụng</h3>
                            <div className="flex items-center gap-5 mb-8">
                                <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary shrink-0 font-black italic">
                                    LS
                                </div>
                                <div>
                                    <p className="font-black text-lg italic tracking-tight">Local Coffee Shop</p>
                                    <p className="text-xs text-slate-400 font-bold uppercase">SME • Verified on J4U</p>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4 mb-8">
                                <div className="bg-slate-50 p-4 rounded-2xl text-center border border-slate-100">
                                    <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Rating</p>
                                    <p className="text-lg font-black italic">4.9/5</p>
                                </div>
                                <div className="bg-slate-50 p-4 rounded-2xl text-center border border-slate-100">
                                    <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Tasks</p>
                                    <p className="text-lg font-black italic">14</p>
                                </div>
                            </div>
                            <button className="w-full py-4 border-2 border-slate-100 rounded-xl font-black italic text-sm text-slate-600 hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                                <span className="material-symbols-outlined text-lg">chat_bubble</span>
                                Nhắn tin trao đổi
                            </button>
                        </section>

                        <section className="bg-primary p-10 rounded-[2.5rem] text-white shadow-xl shadow-primary/20">
                            <h3 className="font-black text-xl italic mb-4">Mẹo cho bạn 💡</h3>
                            <p className="text-xs font-bold leading-relaxed opacity-90 italic">
                                Nhà tuyển dụng này thường duyệt hồ sơ sau 2h đăng bài. Hãy chuẩn bị sản phẩm mẫu (Portfolio) thật xịn để tăng cơ hội nhận Task nhé!
                            </p>
                        </section>
                    </aside>
                </div>
            </div>
        </main>
    );
}

import Link from "next/link";
import Image from "next/image";

export default function JobsPage({
    searchParams,
}: {
    searchParams: { q?: string };
}) {
    const searchQuery = searchParams.q || "";

    return (
        <main className="bg-slate-50 min-h-screen">
            <div className="max-w-[1440px] mx-auto px-6 py-12">
                {/* Header & Breadcrumbs */}
                <div className="mb-12">
                    <nav className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-6 italic">
                        <Link href="/" className="hover:text-primary transition-colors">J4U Home</Link>
                        <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                        <span className="text-slate-900">FPT Task Marketplace</span>
                    </nav>
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                        <div>
                            <h1 className="text-5xl md:text-6xl font-black text-slate-900 italic tracking-tighter leading-none">
                                Marketplace <span className="text-primary italic">Tasks</span> 🚀
                            </h1>
                            <p className="text-slate-500 mt-4 text-lg font-medium italic max-w-2xl">Kết nối sinh viên FPT với các công việc ngắn hạn từ SME. Không cần CV, chỉ cần làm được việc.</p>
                            {searchQuery && (
                                <p className="mt-4 text-lg font-medium">
                                    Kết quả tìm kiếm cho: <strong className="text-primary">"{searchQuery}"</strong>
                                </p>
                            )}
                        </div>
                        <div className="flex items-center gap-4 bg-white p-2 rounded-2xl border border-slate-100 shadow-sm shrink-0">
                            <div className="px-4 py-2 bg-primary/5 rounded-xl border border-primary/10">
                                <p className="text-[10px] font-black text-primary uppercase tracking-widest leading-none mb-1">Live Tasks</p>
                                <p className="text-xl font-black text-slate-900 leading-none italic">142</p>
                            </div>
                            <div className="px-4 py-2 bg-secondary/5 rounded-xl border border-secondary/10">
                                <p className="text-[10px] font-black text-secondary uppercase tracking-widest leading-none mb-1">New Today</p>
                                <p className="text-xl font-black text-slate-900 leading-none italic">12</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Filter Sidebar */}
                    <aside className="w-full lg:w-[320px] shrink-0">
                        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/20 sticky top-24">
                            <h3 className="font-black text-xl mb-8 italic flex items-center gap-3">
                                <span className="material-symbols-outlined text-primary font-black">filter_list</span>
                                Lọc Task
                            </h3>

                            <div className="space-y-10">
                                <div>
                                    <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] mb-5 italic border-l-4 border-primary pl-3">Kỹ năng</h4>
                                    <div className="grid grid-cols-1 gap-3">
                                        {["Programming", "UI/UX Design", "Content Creator", "Marketing", "Event Hosting"].map((skill) => (
                                            <label key={skill} className="flex items-center gap-4 cursor-pointer group">
                                                <input type="checkbox" className="w-6 h-6 rounded-xl border-2 border-slate-100 text-primary focus:ring-primary transition-all checked:bg-primary" />
                                                <span className="text-sm font-black text-slate-600 group-hover:text-primary transition-colors italic">{skill}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] mb-5 italic border-l-4 border-secondary pl-3">Budget (VNĐ)</h4>
                                    <div className="px-2">
                                        <input type="range" className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-secondary" min="100000" max="5000000" step="100000" />
                                        <div className="flex justify-between mt-3 text-[10px] font-black text-slate-400 italic">
                                            <span>100K</span>
                                            <span>5M+</span>
                                        </div>
                                    </div>
                                </div>

                                <button className="w-full bg-slate-900 text-white font-black py-4 rounded-2xl shadow-lg hover:bg-black transition-all text-sm italic tracking-widest uppercase">
                                    Áp dụng lọc
                                </button>
                            </div>
                        </div>
                    </aside>

                    {/* Job Cards List */}
                    <div className="flex-1 space-y-8">
                        {/* Search Bar */}
                        <form action="/jobs" method="GET" className="relative group mb-10">
                            <span className="material-symbols-outlined absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors font-black">search</span>
                            <input
                                name="q"
                                defaultValue={searchQuery}
                                className="w-full bg-white border-2 border-slate-100 focus:border-primary/20 rounded-[2rem] py-5 pl-16 pr-8 outline-none transition-all font-black italic text-slate-700 shadow-sm text-lg"
                                placeholder="Search by task, skill or hashtag..."
                                type="text"
                            />
                            <button type="submit" className="hidden">Search</button>
                        </form>

                        {/* Task Cards */}
                        <div className="grid grid-cols-1 gap-6">
                            {[1, 2, 3, 4, 5].map((idx) => (
                                <Link key={idx} href={`/jobs/${idx}`} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl hover:border-primary/20 transition-all group relative overflow-hidden flex flex-col md:flex-row gap-8 items-center">
                                    {/* Brand / Role Icon */}
                                    <div className="w-24 h-24 rounded-3xl bg-slate-50 flex items-center justify-center shrink-0 border border-slate-100 group-hover:rotate-3 transition-transform">
                                        <span className="material-symbols-outlined text-4xl text-primary font-black">
                                            {idx % 2 === 0 ? "code" : "draw"}
                                        </span>
                                    </div>

                                    <div className="flex-1 text-center md:text-left">
                                        <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                                            <span className="text-[10px] font-black bg-primary/10 text-primary px-3 py-1 rounded-full uppercase italic">Hot Task</span>
                                            <span className="text-[10px] font-black bg-slate-100 text-slate-400 px-3 py-1 rounded-full uppercase italic">3h left</span>
                                        </div>
                                        <h3 className="text-2xl font-black text-slate-900 italic tracking-tighter mb-2 group-hover:text-primary transition-colors leading-tight">
                                            {idx % 2 === 0 ? "Phát triển Landing Page cho Startup Coffee" : "Thiết kế Poster Sự kiện Campus FPT"}
                                        </h3>
                                        <div className="flex flex-wrap justify-center md:justify-start gap-4 text-xs font-black text-slate-400 uppercase italic">
                                            <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">person</span> 12 Applicants</span>
                                            <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">school</span> FPT Students only</span>
                                        </div>
                                    </div>

                                    <div className="text-center md:text-right shrink-0">
                                        <p className="text-3xl font-black text-secondary italic tracking-tighter mb-1">
                                            {idx % 2 === 0 ? "1.500.000" : "450.000"} <span className="text-sm font-medium">đ</span>
                                        </p>
                                        <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest italic">Budget theo Task</p>
                                        <button className="mt-4 px-8 py-2.5 bg-slate-50 group-hover:bg-primary group-hover:text-white rounded-xl text-[11px] font-black uppercase italic transition-all border border-slate-100">
                                            Apply Now
                                        </button>
                                    </div>
                                </Link>
                            ))}
                        </div>

                        {/* Pagination */}
                        <div className="flex items-center justify-center gap-3 pt-12">
                            <button className="w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center shadow-sm disabled:opacity-50" disabled>
                                <span className="material-symbols-outlined font-black">chevron_left</span>
                            </button>
                            {[1, 2, 3].map((p) => (
                                <button key={p} className={`w-12 h-12 rounded-2xl flex items-center justify-center text-sm font-black italic shadow-sm transition-all ${p === 1 ? 'bg-primary text-white scale-110 shadow-lg shadow-primary/20' : 'bg-white border border-slate-100 text-slate-400 hover:border-primary/20'}`}>
                                    {p}
                                </button>
                            ))}
                            <button className="w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center shadow-sm">
                                <span className="material-symbols-outlined font-black">chevron_right</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}

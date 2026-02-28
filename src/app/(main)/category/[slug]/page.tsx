import Link from "next/link";
import { notFound } from "next/navigation";

const CATEGORIES: Record<string, { label: string; icon: string; count: number }> = {
    "giao-hang": { label: "Giao hàng", icon: "local_shipping", count: 124 },
    "phuc-vu": { label: "Phục vụ", icon: "restaurant", count: 86 },
    "gia-su": { label: "Gia sư", icon: "menu_book", count: 42 },
    "su-kien": { label: "Sự kiện", icon: "groups", count: 215 },
    "thiet-ke": { label: "Thiết kế", icon: "brush", count: 96 },
    "media": { label: "Media", icon: "camera_enhance", count: 54 },
};

export default function CategoryPage({ params }: { params: { slug: string } }) {
    const category = CATEGORIES[params.slug];

    if (!category) {
        return notFound();
    }

    return (
        <div className="max-w-[1440px] mx-auto px-6 py-12 pt-24 min-h-screen">
            {/* Category Header */}
            <div className="bg-white rounded-[2.5rem] p-10 md:p-16 border border-slate-100 shadow-sm flex flex-col md:flex-row items-center gap-10 mb-12">
                <div className="h-24 w-24 bg-primary/10 rounded-3xl flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-6xl text-primary">{category.icon}</span>
                </div>
                <div className="flex-1 text-center md:text-left">
                    <div className="inline-flex items-center gap-2 bg-slate-100 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-slate-500 mb-4">
                        Khám phá danh mục
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 leading-tight">{category.label}</h1>
                    <p className="text-lg text-slate-500 max-w-2xl font-medium">
                        Có <span className="text-primary font-bold">{category.count}</span> vị trí đang tuyển dụng trong lĩnh vực này. Hãy chọn công việc phù hợp nhất với bạn.
                    </p>
                </div>
                <div className="flex gap-3">
                    <div className="bg-slate-50 border border-slate-200 px-6 py-3 rounded-2xl text-center">
                        <p className="text-xs font-bold text-slate-400 uppercase mb-1">Cạnh tranh</p>
                        <p className="text-xl font-black text-slate-900">Trung bình</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 px-6 py-3 rounded-2xl text-center">
                        <p className="text-xs font-bold text-slate-400 uppercase mb-1">Mức lương</p>
                        <p className="text-xl font-black text-slate-900">~2M - 5M</p>
                    </div>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-10">
                {/* Sidebar Filters */}
                <aside className="w-full lg:w-72 space-y-8">
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm sticky top-24">
                        <h3 className="font-bold text-slate-900 mb-6 flex items-center justify-between">
                            Bộ lọc
                            <span className="material-symbols-outlined text-sm text-slate-400">filter_list</span>
                        </h3>

                        <div className="space-y-6">
                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-3">Hình thức</label>
                                <div className="space-y-2">
                                    {["Toàn thời gian", "Bán thời gian", "Freelance", "Dự án"].map(type => (
                                        <label key={type} className="flex items-center gap-3 cursor-pointer group">
                                            <input type="checkbox" className="w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary shadow-sm" />
                                            <span className="text-sm font-semibold text-slate-600 group-hover:text-primary transition-colors">{type}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-3">Địa điểm</label>
                                <select className="w-full bg-slate-50 border-slate-200 rounded-xl py-2.5 px-4 text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none">
                                    <option>Tất cả khu vực</option>
                                    <option>Quận 1</option>
                                    <option>Quận 7</option>
                                    <option>Quận 10</option>
                                    <option>Thủ Đức</option>
                                </select>
                            </div>

                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-3">Mức thù lao</label>
                                <div className="space-y-3">
                                    <input type="range" className="w-full accent-primary" min="0" max="100" />
                                    <div className="flex justify-between text-xs font-bold text-slate-500">
                                        <span>0đ</span>
                                        <span>10M+ đ</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <button className="w-full bg-primary text-white font-bold py-3.5 rounded-xl mt-8 shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
                            Áp dụng bộ lọc
                        </button>
                    </div>
                </aside>

                {/* Jobs List */}
                <div className="flex-1 space-y-6">
                    <div className="flex items-center justify-between mb-4">
                        <p className="text-sm font-bold text-slate-500">Hiển thị {category.count} công việc</p>
                        <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Sắp xếp:</span>
                            <select className="bg-transparent border-none text-sm font-black text-primary outline-none cursor-pointer">
                                <option>Mới nhất</option>
                                <option>Lương cao</option>
                                <option>Gần bạn</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {[1, 2, 3, 4, 5, 6].map(i => (
                            <Link
                                key={i}
                                href={`/jobs/${i}`}
                                className="group bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-primary/5 hover:border-primary/20 transition-all block"
                            >
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="h-14 w-14 bg-slate-100 rounded-2xl overflow-hidden shrink-0 border border-slate-100">
                                        <img src={`https://i.pravatar.cc/150?u=${i + 20}`} alt="Company" className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h4 className="font-bold text-slate-900 group-hover:text-primary transition-colors truncate">
                                            {category.label} {i % 2 === 0 ? "Chuyên nghiệp" : "Dành cho Sinh viên"} {i}
                                        </h4>
                                        <p className="text-xs text-slate-400 font-bold uppercase tracking-widest leading-none mt-1">Company Name Inc.</p>
                                    </div>
                                    <div className="flex items-center gap-1 bg-primary/5 px-2.5 py-1 rounded-full shrink-0">
                                        <span className="material-symbols-outlined text-primary text-xs fill-current">star</span>
                                        <span className="text-[10px] font-black text-primary">4.8</span>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex items-center gap-2 text-slate-600 text-sm font-medium">
                                        <span className="material-symbols-outlined text-sm">payments</span>
                                        <span className="font-black text-secondary">{i % 2 === 0 ? "500k - 800k / Job" : "25k / Giờ"}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-slate-400 text-xs font-bold">
                                        <span className="material-symbols-outlined text-sm">location_on</span>
                                        <span>Quận 10, TP. Hồ Chí Minh</span>
                                    </div>
                                </div>

                                <div className="mt-6 flex flex-wrap gap-2">
                                    <span className="px-3 py-1 bg-slate-50 text-slate-500 rounded-lg text-[10px] font-black uppercase tracking-widest border border-slate-100">#Năng động</span>
                                    <span className="px-3 py-1 bg-slate-50 text-slate-500 rounded-lg text-[10px] font-black uppercase tracking-widest border border-slate-100">#GenZ VIP</span>
                                </div>

                                <div className="mt-6 w-full bg-slate-50 group-hover:bg-primary text-slate-400 group-hover:text-white font-black py-2.5 rounded-xl transition-all text-center text-sm shadow-sm">
                                    Xem chi tiết
                                </div>
                            </Link>
                        ))}
                    </div>

                    {/* Pagination */}
                    <div className="flex justify-center items-center gap-4 pt-12">
                        <button className="h-12 w-12 bg-white rounded-2xl border border-slate-100 shadow-sm flex items-center justify-center text-slate-400 hover:text-primary transition-all disabled:opacity-30" disabled>
                            <span className="material-symbols-outlined">chevron_left</span>
                        </button>
                        <div className="flex items-center gap-2">
                            <button className="h-12 w-12 bg-primary text-white rounded-2xl font-black shadow-lg shadow-primary/20">1</button>
                            <button className="h-12 w-12 bg-white text-slate-500 rounded-2xl border border-slate-100 hover:border-primary/30 transition-all font-black">2</button>
                            <button className="h-12 w-12 bg-white text-slate-500 rounded-2xl border border-slate-100 hover:border-primary/30 transition-all font-black">3</button>
                        </div>
                        <button className="h-12 w-12 bg-white rounded-2xl border border-slate-100 shadow-sm flex items-center justify-center text-slate-400 hover:text-primary transition-all">
                            <span className="material-symbols-outlined">chevron_right</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

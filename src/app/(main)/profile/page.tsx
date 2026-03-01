import Link from "next/link";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function StudentProfilePage() {
    return (
        <ProtectedRoute>
            <div className="flex-1 max-w-[1200px] mx-auto w-full px-4 py-8">
                {/* Hero Profile Section */}
                <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-200 mb-8 mt-16">
                    <div className="h-48 w-full bg-gradient-to-r from-primary to-blue-400 relative">
                        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "24px 24px" }}></div>
                    </div>

                    <div className="px-8 pb-8 flex flex-col md:flex-row items-end gap-6 -mt-12 relative z-10">
                        <div className="w-32 h-32 rounded-full border-4 border-white bg-white overflow-hidden shadow-lg shrink-0">
                            <img className="w-full h-full object-cover" alt="Nguyễn Minh Anh" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYVmvE0A1O1tGikbGeZrp0ZwAxbDsz-ltUbndjn5ZLrG8Sj2PA1yoG2H-LSq4eNjyITe4vSziP7F1kUiHOaHJb_9_Lu-mN19St_OVyFyDkvGgZHTJCJo-sHVgLHKZkGLpC42nEDU7TK1HdmtrQxQGrQjpHmGYXw6HkUWk9UX1w3Vu3B5lF_GdWN17PSyg6Kmprk4WocGwU362CDuhz1IfUoP2kD_ipf31pvvPNenFAZMj26MwIC0oQMA0FlCzmT-IVVUrBaJ3V7cc" />
                        </div>

                        <div className="flex-1 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 w-full">
                            <div>
                                <h1 className="text-2xl font-bold text-slate-900 italic">Nguyễn Minh Anh</h1>
                                <p className="text-slate-500 font-medium italic">Student Engineer @ FPT University HCM</p>
                                <div className="flex items-center gap-2 mt-2 text-xs text-slate-400 uppercase tracking-wider font-extrabold italic">
                                    <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">location_on</span> Campus Quận 9</span>
                                    <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                                    <span className="flex items-center gap-1 text-primary"><span className="material-symbols-outlined text-sm">verified</span> Top 10 Earners Tuần</span>
                                </div>
                            </div>

                            <div className="flex gap-3 w-full md:w-auto">
                                <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-primary text-white px-6 py-2.5 rounded-2xl font-black text-sm transition-transform active:scale-95 shadow-lg shadow-primary/20">
                                    <span className="material-symbols-outlined text-lg font-bold">edit</span>
                                    Chỉnh sửa Portfolio
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Stats Cards - Business Oriented */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col group hover:border-primary/20 transition-all">
                        <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">Reputation Score</span>
                        <div className="flex items-center gap-2">
                            <span className="text-3xl font-black text-slate-900 italic">4.9/5.0</span>
                            <div className="flex text-amber-500">
                                <span className="material-symbols-outlined fill-current text-sm">star</span>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col group hover:border-primary/20 transition-all">
                        <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">Jobs Hoàn thành</span>
                        <span className="text-3xl font-black text-primary italic">32</span>
                    </div>
                    <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col group hover:border-primary/20 transition-all">
                        <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">Tổng thu nhập</span>
                        <span className="text-3xl font-black text-secondary italic">12.5Mđ</span>
                    </div>
                    <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col group hover:border-primary/20 transition-all">
                        <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">Tỷ lệ On-time</span>
                        <div className="flex items-center gap-3">
                            <span className="text-3xl font-black text-slate-900 italic">100%</span>
                            <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                                <div className="bg-accent-green h-full w-full"></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tabs Content */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="flex border-b border-slate-200 px-6 overflow-x-auto no-scrollbar">
                        <button className="px-6 py-4 border-b-2 border-transparent text-slate-500 font-bold text-sm whitespace-nowrap hover:text-primary transition-colors">Tổng quan</button>
                        <button className="px-6 py-4 border-b-2 border-primary text-primary font-bold text-sm whitespace-nowrap">Kỹ năng</button>
                        <button className="px-6 py-4 border-b-2 border-transparent text-slate-500 font-bold text-sm whitespace-nowrap hover:text-primary transition-colors">Dự án</button>
                        <button className="px-6 py-4 border-b-2 border-transparent text-slate-500 font-bold text-sm whitespace-nowrap hover:text-primary transition-colors">Đánh giá</button>
                    </div>

                    <div className="p-8">
                        {/* Tab Skills Content */}
                        <div className="mb-12">
                            <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary">psychology</span>
                                Kỹ năng chuyên môn
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                                <div className="space-y-2">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="font-bold text-slate-700">Figma (UI Design)</span>
                                        <span className="text-primary font-bold">90%</span>
                                    </div>
                                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                        <div className="bg-primary h-full w-[90%]"></div>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="font-bold text-slate-700">Adobe XD</span>
                                        <span className="text-primary font-bold">75%</span>
                                    </div>
                                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                        <div className="bg-primary h-full w-[75%]"></div>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="font-bold text-slate-700">English (Communication)</span>
                                        <span className="text-primary font-bold">85%</span>
                                    </div>
                                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                        <div className="bg-primary h-full w-[85%]"></div>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="font-bold text-slate-700">Giao tiếp &amp; Teamwork</span>
                                        <span className="text-primary font-bold">95%</span>
                                    </div>
                                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                        <div className="bg-primary h-full w-[95%]"></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Tab Projects Grid */}
                        <div className="mb-12">
                            <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary">grid_view</span>
                                Dự án tiêu biểu
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="group border border-slate-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                                    <div className="aspect-video bg-slate-200 overflow-hidden relative">
                                        <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 absolute inset-0" alt="Mobile App FinTech" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBPkSDGEd-PKbIyWAdLf3z_qo0xIEu9NasZpooWWR1Rs9psBhnq4cdc3SJJ_LblK5aWxNA5VWWnHcJnwWFSEezIHF0VXcLN-A4UyyL9TZhBFj_vJnf_40GtmMZmhngI-Q9gv7p5jENsHJKkUKWXtmaLLYhlfIGGWik3SoG5grjpVOyfiywsN8GVABUbKwpLhdDpZOm4F9dAlOQuaAyWF0am_JOo-xnl4vshsSuGrQYs57DCRv9Y727p__5yUAhaVOXWQDnjxkiIzLo" />
                                    </div>
                                    <div className="p-4">
                                        <h4 className="font-bold text-slate-900 mb-2 underline decoration-primary/30 group-hover:decoration-primary decoration-2 transition-all">Mobile App FinTech</h4>
                                        <p className="text-slate-500 text-sm line-clamp-2">Thiết kế giao diện ví điện tử cho sinh viên với trải nghiệm tối giản và hiện đại.</p>
                                    </div>
                                </div>

                                <div className="group border border-slate-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                                    <div className="aspect-video bg-slate-200 overflow-hidden relative">
                                        <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 absolute inset-0" alt="Website Coffee Brand" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBIeMcLCNVM6SvuCK2Bcou8_x1C5_6dsKwFjc_P0U0XFSNx0F8epv5QKQq896Vr5h-iUzCSr8iFWR2lfFQdb4GcHeMjzQjPN2uojr8x0vwHz7XfOV3qPH9ZKgyEpeEGiF2SCnkY74rzznRwT3HDahRHgxsyMaX-Vc1XsEKuUB9DGu19sPC7SNwqUVsaY6iXMkybKPnzFhpy6TrruPe28lIB_Coe4iuTrOAT6Nz7U-H-qRo8j_Xvetn-lO6xd9v1sQFFjlw_-JX2Q9o" />
                                    </div>
                                    <div className="p-4">
                                        <h4 className="font-bold text-slate-900 mb-2 underline decoration-primary/30 group-hover:decoration-primary decoration-2 transition-all">Website Coffee Brand</h4>
                                        <p className="text-slate-500 text-sm line-clamp-2">Tái thiết kế hệ thống nhận diện thương hiệu và website đặt hàng trực tuyến.</p>
                                    </div>
                                </div>

                                <div className="group border border-slate-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                                    <div className="aspect-video bg-slate-200 overflow-hidden relative">
                                        <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 absolute inset-0" alt="E-Learning UX Case Study" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtEBHmd6mx0Wp2Tp3g8nATm9XVHQNt835X-vrVXuzQ0DfFJMWu8SoofOXO5DfiK1CTEoriPhgxcPmMVxPGbjkHxyRegknVHd-uKKrVqAjxvOEHytb8GFKuhgQ0PqYWC6csM4T2mF4taqamXWjW3JIe7h9s8PVmOr6Ws-TpBZJBiMttzefnYrvB8izmxR2Jv7j0epwM9GyFv-kb92SZpHNwMwRDAYCtdXKlSOBZNj4dDctgDYnPacFww3U_XpHPJvjPhfge2JmUtSM" />
                                    </div>
                                    <div className="p-4">
                                        <h4 className="font-bold text-slate-900 mb-2 underline decoration-primary/30 group-hover:decoration-primary decoration-2 transition-all">E-Learning UX Case Study</h4>
                                        <p className="text-slate-500 text-sm line-clamp-2">Nghiên cứu hành vi người dùng và xây dựng luồng học trực tuyến hiệu quả hơn.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Tab Reviews Content */}
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary">reviews</span>
                                Đánh giá từ khách hàng (12)
                            </h3>
                            <div className="space-y-6">
                                <div className="p-6 bg-slate-50 rounded-xl border border-slate-200">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="flex gap-3">
                                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">L</div>
                                            <div>
                                                <h5 className="font-bold text-slate-900">Lê Văn Nam</h5>
                                                <p className="text-xs text-slate-500">Shop Quần áo GenZ - 2 tuần trước</p>
                                            </div>
                                        </div>
                                        <div className="flex text-yellow-500">
                                            <span className="material-symbols-outlined fill-current text-lg">star</span>
                                            <span className="material-symbols-outlined fill-current text-lg">star</span>
                                            <span className="material-symbols-outlined fill-current text-lg">star</span>
                                            <span className="material-symbols-outlined fill-current text-lg">star</span>
                                            <span className="material-symbols-outlined fill-current text-lg">star</span>
                                        </div>
                                    </div>
                                    <p className="text-slate-700 text-sm leading-relaxed italic">"Minh Anh làm việc rất chuyên nghiệp và có gu thẩm mỹ tốt. Thiết kế của bạn giúp shop của mình nhận được rất nhiều lời khen từ khách hàng. Sẽ tiếp tục hợp tác lâu dài!"</p>
                                </div>

                                <div className="p-6 bg-slate-50 rounded-xl border border-slate-200">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="flex gap-3">
                                            <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-600 font-bold">H</div>
                                            <div>
                                                <h5 className="font-bold text-slate-900">Hoàng Mỹ Duyên</h5>
                                                <p className="text-xs text-slate-500">Marketing Manager @ TechHub - 1 tháng trước</p>
                                            </div>
                                        </div>
                                        <div className="flex text-yellow-500">
                                            <span className="material-symbols-outlined fill-current text-lg">star</span>
                                            <span className="material-symbols-outlined fill-current text-lg">star</span>
                                            <span className="material-symbols-outlined fill-current text-lg">star</span>
                                            <span className="material-symbols-outlined fill-current text-lg">star</span>
                                            <span className="material-symbols-outlined text-slate-300 text-lg">star</span>
                                        </div>
                                    </div>
                                    <p className="text-slate-700 text-sm leading-relaxed italic">"Giao bài đúng hạn, tư duy UX khá ổn so với mặt bằng chung sinh viên. Cần trau chuốt thêm về các tiểu tiết trong prototype nhưng tổng thể rất hài lòng."</p>
                                </div>
                            </div>
                            <button className="mt-8 w-full py-3 text-sm font-bold text-primary hover:bg-primary/5 rounded-lg transition-colors border border-dashed border-primary/30">Xem tất cả đánh giá</button>
                        </div>
                    </div>
                </div>
            </div>
        </ProtectedRoute>
    );
}
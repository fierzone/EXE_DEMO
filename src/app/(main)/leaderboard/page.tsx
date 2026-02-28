import Link from "next/link";

export default function LeaderboardPage() {
    return (
        <main className="flex-grow max-w-[1200px] mx-auto w-full px-6 py-10 min-h-[calc(100vh-140px)]">
            {/* Hero Section */}
            <section className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
                <div>
                    <h2 className="text-4xl font-extrabold text-slate-900 mb-2">Bảng xếp hạng tuần</h2>
                    <p className="text-slate-500 max-w-lg">Cùng nhau kiếm tiền từ kỹ năng và tích lũy thành tích để trở thành đối tác ưu tú nhất của cộng đồng.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors">
                        <span className="material-symbols-outlined text-primary">info</span>
                        Quy tắc xếp hạng
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors">
                        <span className="material-symbols-outlined text-primary">history</span>
                        Lịch sử
                    </button>
                </div>
            </section>

            {/* Tabs Navigation */}
            <div className="flex items-center gap-2 bg-slate-200/50 p-1.5 rounded-2xl w-fit mb-12">
                <button className="px-6 py-2.5 bg-white rounded-xl text-sm font-black shadow-sm text-primary italic transition-all">Top Thu nhập</button>
                <button className="px-6 py-2.5 rounded-xl text-sm font-black text-slate-500 hover:text-slate-700 transition-colors italic">Top Đánh giá</button>
                <button className="px-6 py-2.5 rounded-xl text-sm font-black text-slate-500 hover:text-slate-700 transition-colors italic">Mới hoàn thành</button>
            </div>

            {/* Top 3 Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 items-end">
                {/* Rank 2: Silver */}
                <div className="order-2 md:order-1 flex flex-col items-center group">
                    <div className="relative mb-6">
                        <div className="w-28 h-28 rounded-3xl bg-slate-200 border-4 border-silver p-1 rotate-3 group-hover:rotate-0 transition-transform duration-300">
                            <img className="w-full h-full rounded-2xl object-cover bg-white" alt="Avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEWb0hpb-1S5KqDHLr_k-tkEvP1UwMX8VpZJE8CPRmWUmkh-Xq5fCmKlrt9U11TtoaW5a4EoMHrsKjb2FJIcamKeRDunFuCdiADZ6f8pNXHya9bXs9CtUuTDqmcahQ0KVRX1Dv-fNcgt6dX77OcgVbiD7WZIlbgOpSboXKdFExgKtRYtfGV6QKDj6brMXmvOr-ieRg05z4OMmQ6aSPvrIZs4cuXN6cmnMo1M9Z_O0wv37X1XtTCTx--vnlp7xHV1VCAhAHEkMletc" />
                        </div>
                        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-silver text-white text-xs font-black px-3 py-1 rounded-full shadow-lg">#2</div>
                    </div>
                    <div className="bg-white w-full p-6 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/20 text-center">
                        <h3 className="font-black text-lg mb-0.5 italic">Lê Thị B</h3>
                        <p className="text-slate-400 text-xs mb-4 font-bold uppercase tracking-wider">FPT University (SE)</p>
                        <div className="text-xl font-black text-slate-900 mb-4 italic">6.200.000 <span className="text-xs font-medium text-slate-500 italic">đ</span></div>
                        <div className="flex items-center justify-center gap-1.5 text-accent-green bg-accent-green/10 py-1.5 px-3 rounded-full w-fit mx-auto">
                            <span className="material-symbols-outlined text-[18px] font-bold">star</span>
                            <span className="text-sm font-black italic">4.9</span>
                        </div>
                    </div>
                </div>

                {/* Rank 1: Gold */}
                <div className="order-1 md:order-2 flex flex-col items-center group -translate-y-4">
                    <div className="relative mb-6">
                        <span className="material-symbols-outlined absolute -top-10 left-1/2 -translate-x-1/2 text-gold text-6xl animate-bounce">workspace_premium</span>
                        <div className="w-36 h-36 rounded-[2.5rem] bg-slate-200 border-[6px] border-gold p-1 -rotate-3 group-hover:rotate-0 transition-transform duration-300 shadow-2xl shadow-gold/30">
                            <img className="w-full h-full rounded-[2rem] object-cover bg-white" alt="Avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBq6QCa77wrSpuBY6CN-ZA1zla72YA-doXYR7u_E2ALU2hBn6njO2PJuV2QqkAO33iQ3ZZjdURjR_cNVRVZ8glzcoOEz4J3NgwwG0x1n3T8snjUWjeT8Ou21iB3sN5LyLi4uWzQ746qilLNQQytlv5lZ-0yCbGATvczLAsG0-_Z4ZHszgzptseaNf_CC9Pfj1jkAQf8tWTxUaFSpn78dENyJaD-7TIEyCb21vRUZemo0OAM9sPfdOOtTE4q2HEWUy_CEuKYTH52H4g" />
                        </div>
                        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-gold to-amber-500 text-white text-sm font-black px-5 py-2 rounded-full shadow-lg italic">Quán quân J4U tuần</div>
                    </div>
                    <div className="bg-white w-full p-8 rounded-[3rem] border-4 border-gold/20 shadow-2xl shadow-gold/10 text-center relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 -mr-10 -mt-10 rounded-full"></div>
                        <h3 className="font-black text-2xl mb-0.5 italic">Trần Văn A</h3>
                        <p className="text-indigo-500 text-xs mb-5 font-black uppercase tracking-widest">FPT University (GD)</p>
                        <div className="text-3xl font-black text-primary mb-5 italic tracking-tighter">8.500.000 <span className="text-sm font-medium text-slate-500 italic">đ</span></div>
                        <div className="flex items-center justify-center gap-1.5 text-accent-green bg-accent-green/5 border border-accent-green/20 py-2 px-6 rounded-full w-fit mx-auto shadow-sm">
                            <span className="material-symbols-outlined text-[20px] font-bold fill-current">star</span>
                            <span className="text-lg font-black italic">5.0</span>
                        </div>
                    </div>
                </div>

                {/* Rank 3: Bronze */}
                <div className="order-3 flex flex-col items-center group">
                    <div className="relative mb-6">
                        <div className="w-28 h-28 rounded-3xl bg-slate-200 border-4 border-bronze p-1 rotate-1 group-hover:rotate-0 transition-transform duration-300">
                            <img className="w-full h-full rounded-2xl object-cover bg-white" alt="Avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBvqRPZCxFuScJY8NqTpSJSvHPC1G6y9e7d0Jp1c1uHQ2xPT02QeNVtbsZbyZTc15JUF62yXvIFrZ4J3yMbU2mmGRaUR0ldb2WlxSVqlNabBb52BhwWExfWv12bfCjH9sPNjn9cwfwxMD8NRgRgBpInphXxPIxJ3HbcLFyHtYag9V9UvwuBT8AMuC90DoxXA_i6aq7RmdQJMbzVvfcQ6uNGikRdiRdudt6zrpLEiq7VXENmg5y_2OWDpNV4qQ8-DhGk4qnzBpq3ih8" />
                        </div>
                        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-bronze text-white text-xs font-black px-3 py-1 rounded-full shadow-lg">#3</div>
                    </div>
                    <div className="bg-white w-full p-6 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/20 text-center">
                        <h3 className="font-black text-lg mb-0.5 italic">Nguyễn Văn C</h3>
                        <p className="text-slate-400 text-xs mb-4 font-bold uppercase tracking-wider">FPT University (BA)</p>
                        <div className="text-xl font-black text-slate-900 mb-4 italic">5.100.000 <span className="text-xs font-medium text-slate-500 italic">đ</span></div>
                        <div className="flex items-center justify-center gap-1.5 text-accent-green bg-accent-green/10 py-1.5 px-3 rounded-full w-fit mx-auto">
                            <span className="material-symbols-outlined text-[18px] font-bold">star</span>
                            <span className="text-sm font-black italic">4.8</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Section Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Rank 4-10 List Section */}
                <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden h-fit">
                    <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                        <h2 className="text-xl font-black italic">Top danh dự tuần</h2>
                        <span className="text-xs text-slate-400 font-black italic uppercase tracking-widest">Live: 5 mins ago</span>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <tbody className="divide-y divide-slate-50">
                                {[4, 5, 6, 7].map((rank) => (
                                    <tr key={rank} className="hover:bg-slate-50 transition-colors group cursor-pointer">
                                        <td className="px-6 py-5 w-16">
                                            <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-slate-100 text-xs font-black text-slate-600 italic group-hover:bg-primary group-hover:text-white transition-colors">{rank}</span>
                                        </td>
                                        <td className="px-4 py-5">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-xl bg-slate-200 overflow-hidden shrink-0 border-2 border-white shadow-sm">
                                                    <img className="w-full h-full object-cover" alt="Avatar" src={`https://i.pravatar.cc/150?u=${rank}`} />
                                                </div>
                                                <div>
                                                    <p className="font-black text-sm italic">Nguyễn Văn {rank}</p>
                                                    <p className="text-[10px] text-slate-400 font-extrabold uppercase">FPTU (Marketing)</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-5">
                                            <p className="font-black text-sm italic text-slate-700">3.2M đ</p>
                                        </td>
                                        <td className="px-6 py-5 text-right">
                                            <div className="flex items-center justify-end gap-1 text-accent-green">
                                                <span className="material-symbols-outlined text-[16px] font-bold fill-current">star</span>
                                                <span className="text-xs font-black italic">4.9</span>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Newly Completed Projects - Social Proof Layer */}
                <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden h-fit">
                    <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-secondary/5">
                        <h2 className="text-xl font-black italic">Mới hoàn thành 🔥</h2>
                        <Link href="/jobs" className="text-xs font-black text-secondary hover:underline uppercase italic tracking-widest">Tất cả project</Link>
                    </div>
                    <div className="divide-y divide-slate-50">
                        {[
                            { title: "Thiết kế Poster CLB F-Code", price: "500k", user: "Minh Anh", time: "10p trước" },
                            { title: "Fix bug Landing Page Startup", price: "1.2M", user: "Tuấn Tú", time: "25p trước" },
                            { title: "Viết Content Fanpage Local Shop", price: "300k", user: "Mai Hoa", time: "45p trước" },
                            { title: "Chụp ảnh sự kiện Campus", price: "800k", user: "Quốc Bảo", time: "1h trước" },
                        ].map((proj, idx) => (
                            <div key={idx} className="p-6 hover:bg-slate-50 transition-colors flex items-center justify-between group">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                        <span className="material-symbols-outlined text-2xl font-bold">check_circle</span>
                                    </div>
                                    <div>
                                        <h4 className="font-black text-sm italic text-slate-900 group-hover:text-primary transition-colors">{proj.title}</h4>
                                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Bởi: {proj.user} • {proj.time}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-black text-sm text-secondary italic">+{proj.price}</p>
                                    <div className="flex text-amber-500 justify-end">
                                        <span className="material-symbols-outlined text-[12px] fill-current">star</span>
                                        <span className="material-symbols-outlined text-[12px] fill-current">star</span>
                                        <span className="material-symbols-outlined text-[12px] fill-current">star</span>
                                        <span className="material-symbols-outlined text-[12px] fill-current">star</span>
                                        <span className="material-symbols-outlined text-[12px] fill-current">star</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </main>
    );
}

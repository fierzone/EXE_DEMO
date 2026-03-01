import Link from "next/link";
import Image from "next/image";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function MessagesPage() {
    return (
        <ProtectedRoute>
            <div className="flex flex-1 overflow-hidden h-[calc(100vh-140px)] border-t border-slate-200">
                {/* Sidebar: Conversation List */}
                <aside className="w-[400px] flex flex-col border-r border-slate-200 bg-white shrink-0">
                    <div className="p-4 flex flex-col gap-4">
                        <div className="flex items-center justify-between">
                            <h1 className="text-xl font-bold text-slate-900">Tin nhắn</h1>
                            <button className="text-primary bg-primary/10 p-2 rounded-lg hover:bg-primary/20 transition-colors">
                                <span className="material-symbols-outlined">edit_square</span>
                            </button>
                        </div>
                        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
                            <button className="px-4 py-1.5 rounded-full bg-primary text-white text-sm font-medium">Tất cả</button>
                            <button className="px-4 py-1.5 rounded-full bg-slate-100 text-slate-600 text-sm font-medium hover:bg-slate-200 transition-colors shrink-0">Chưa đọc</button>
                            <button className="px-4 py-1.5 rounded-full bg-slate-100 text-slate-600 text-sm font-medium hover:bg-slate-200 transition-colors">Shop</button>
                            <button className="px-4 py-1.5 rounded-full bg-slate-100 text-slate-600 text-sm font-medium hover:bg-slate-200 transition-colors shrink-0 whitespace-nowrap">Cá nhân</button>
                        </div>
                        <div className="relative">
                            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[20px]">search</span>
                            <input className="w-full pl-10 pr-4 py-2.5 bg-slate-100 outline-none border-none rounded-xl text-sm focus:ring-2 focus:ring-primary/50" placeholder="Tìm kiếm cuộc trò chuyện..." type="text" />
                        </div>
                    </div>

                    {/* Conversation Items */}
                    <div className="flex-1 overflow-y-auto">
                        {/* Active Item */}
                        <div className="flex items-center gap-4 px-4 py-4 bg-primary/5 border-l-4 border-primary cursor-pointer">
                            <div className="relative">
                                <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-14 w-14 ring-2 ring-white" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuABIn_-oLDwqZQdYng111OiRqZpZ1kqCcGks8OjDtBq1m40uvZHwWFq0wDfN3Zfug1-PV2L-cUz0TNCu46In8NvVbTigosjgFkCtdi7Pso5wSOemhqZsPtrcnGOtQ1yONJji3hJt0BmxUvLk-RoCRgYZr92uWMisHMgbt0MdYUBLPtR7kcIVeYEoK0Q82mKV8cz51ied488KpkxQyQdVTeQsx5QUqrS0kUV48O51n8uLnaUTN2df_5z-2Y8jHHRBLRHh7MucO87GQ4")' }}></div>
                                <div className="absolute bottom-0 right-0 h-4 w-4 bg-green-500 rounded-full border-2 border-white"></div>
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-center mb-1">
                                    <p className="text-slate-900 text-[15px] font-bold truncate">Shop Công Nghệ ABC</p>
                                    <p className="text-primary text-xs font-medium">10:30</p>
                                </div>
                                <p className="text-primary text-sm font-medium line-clamp-1">Chào bạn, shop đã nhận được hồ sơ ứng tuyển của bạn...</p>
                            </div>
                        </div>

                        {/* Unread Item */}
                        <div className="flex items-center gap-4 px-4 py-4 hover:bg-slate-50 cursor-pointer transition-colors">
                            <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-14 w-14" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCf2doPBXSiYcbjfp6rhOBDV-ETmwVoq7f5GXZb5E12QHy_PhLAntXMJfL7TVfvysnunmRRETeAXMKRMyYQ8D3jBzFob5bMcI_VgIpFenhQ6sUE-LGw8C_6Gkdw3ksljnEmE6vZ1gNcVOpmg2LGsYvJysemc-hiBimribUo8EitZcmfzHQULE1Ex3QYOBvLDHyFO1t8AXSRGDLOgherDRNjQIOr65KDwuHUk_6z9zgylYIAxyT5kx-IyPv3O6a6ls9zyzaUv4xgh7g")' }}></div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-center mb-1">
                                    <p className="text-slate-900 text-[15px] font-bold truncate">Nguyễn Văn A (Sinh viên)</p>
                                    <p className="text-slate-400 text-xs font-normal">09:45</p>
                                </div>
                                <div className="flex items-center justify-between">
                                    <p className="text-slate-500 text-sm font-medium line-clamp-1">Dạ em cảm ơn anh/chị đã phản hồi ạ. Em sẽ chuẩn bị...</p>
                                    <div className="bg-primary text-white text-[10px] h-5 w-5 flex items-center justify-center rounded-full font-bold">2</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Chat Details View */}
                <section className="flex-1 flex flex-col bg-slate-50">
                    {/* Chat Header */}
                    <div className="px-6 py-4 bg-white border-b border-slate-200 flex items-center justify-between shrink-0 shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-12 w-12" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDkn2PnhOTdQkafKejuVYi6Yymf_xErtcvlOwODvxQ0KgFedvqsvBZHvteTbCR_jf4IS14yJekNChW9B92nWVjIBAA7UKflIVHsVIHiLI_CprKb_I-BMnL-glWogVOcC8E5l3nZ9xUBIT-mUTTiA1bNy_x8THWTO65JRXsIVEZWkVmY0c2IVU5xCN3k7tnkyz3uqZaJE9GQj8tY2Gee1iYtjfP7IBYyiTFl7PN9hnTjIT16Pp5wGX8FgR5m7aqHLf-7gaL4ezl6P-0")' }}></div>
                            <div>
                                <h3 className="text-slate-900 font-bold text-lg leading-tight">Shop Công Nghệ ABC</h3>
                                <div className="flex items-center gap-1.5">
                                    <span className="h-2 w-2 bg-green-500 rounded-full"></span>
                                    <span className="text-slate-500 text-xs font-medium">Đang hoạt động</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <button className="h-10 w-10 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-500 transition-colors">
                                <span className="material-symbols-outlined">call</span>
                            </button>
                            <button className="h-10 w-10 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-500 transition-colors">
                                <span className="material-symbols-outlined">videocam</span>
                            </button>
                            <button className="h-10 w-10 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-500 transition-colors">
                                <span className="material-symbols-outlined">info</span>
                            </button>
                        </div>
                    </div>

                    {/* Messages Area */}
                    <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
                        <div className="flex items-center justify-center">
                            <span className="px-4 py-1 rounded-full bg-slate-200 text-slate-500 text-[11px] font-bold uppercase tracking-wider">Hôm nay</span>
                        </div>

                        <div className="flex gap-3 max-w-[80%]">
                            <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-8 w-8 shrink-0 self-end mb-1" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCyjRX16fFJ8GshK76vVkSucWyCPsMIq6R1c2JCJU9F8uXnkAuaHg_tObDIrZE8qrkXypUbkKK8UU6X8wiwnjQouHUMPvMjNzM9sLUJoPU1UPw9Xy7gJ_Yj2OBlwDjMjiSk_kURNCsMKr-t3pDeqnwWq2AdkXhzxWuVyQugi-1Gsvc0rh_cJFMVQBg4t_KjrWvt4r5VvHrf2Nevn80_-XiGIthurdZ2bwMt5w4S05SiJS4_SXuuLsMOENeEB1hXf614fcHjP81Qoc0")' }}></div>
                            <div className="flex flex-col gap-1">
                                <div className="bg-white p-4 rounded-2xl rounded-bl-none shadow-sm text-sm text-slate-700 leading-relaxed">
                                    Chào bạn! Shop đã xem qua CV của bạn trên J4U. Chúng tôi rất ấn tượng với những dự án bạn đã thực hiện.
                                </div>
                                <span className="text-[10px] text-slate-400 ml-1">10:25 AM</span>
                            </div>
                        </div>

                        <div className="flex flex-col gap-1 max-w-[80%] self-end">
                            <div className="bg-primary p-4 rounded-2xl rounded-br-none shadow-sm text-sm text-white leading-relaxed">
                                Chào anh/chị ạ! Em rất vui khi nhận được phản hồi từ quý công ty.
                            </div>
                            <span className="text-[10px] text-slate-400 text-right mr-1">10:28 AM</span>
                        </div>
                    </div>

                    {/* Chat Input Area */}
                    <div className="p-6 bg-white border-t border-slate-200 shrink-0">
                        <div className="flex items-center gap-4 bg-slate-100 rounded-2xl px-4 py-2 border border-transparent focus-within:border-primary/20 transition-all">
                            <button className="text-slate-400 hover:text-primary transition-colors">
                                <span className="material-symbols-outlined">add_circle</span>
                            </button>
                            <input className="flex-1 bg-transparent border-none outline-none focus:ring-0 text-sm py-2 placeholder:text-slate-500" placeholder="Viết tin nhắn..." type="text" />
                            <button className="bg-primary text-white h-10 w-10 flex items-center justify-center rounded-xl shadow-md shadow-primary/20 hover:bg-blue-600 transition-colors">
                                <span className="material-symbols-outlined">send</span>
                            </button>
                        </div>
                    </div>
                </section>
            </div>
        </ProtectedRoute>
    );
}

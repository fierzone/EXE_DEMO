import Link from "next/link";

export default function NotificationsPage() {
    return (
        <main className="flex-1 w-full max-w-[960px] mx-auto py-8 px-4 md:px-0 min-h-[calc(100vh-140px)]">
            {/* Page Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Thông báo</h1>
                <p className="text-slate-500">Cập nhật những tin tức mới nhất về công việc, ứng viên và hệ thống của bạn.</p>
            </div>

            {/* Tabs Navigation */}
            <div className="border-b border-slate-200 mb-6 flex items-center justify-between">
                <div className="flex gap-8">
                    <button className="pb-4 text-sm font-bold border-b-2 border-primary text-primary flex items-center gap-2">
                        Tất cả <span className="bg-primary/10 px-2 py-0.5 rounded-full text-xs">12</span>
                    </button>
                    <button className="pb-4 text-sm font-semibold border-b-2 border-transparent text-slate-500 hover:text-slate-700 transition-all">
                        Việc làm
                    </button>
                    <button className="pb-4 text-sm font-semibold border-b-2 border-transparent text-slate-500 hover:text-slate-700 transition-all">
                        Hệ thống
                    </button>
                </div>
                <button className="text-sm font-medium text-primary hover:underline mb-4">Đánh dấu tất cả là đã đọc</button>
            </div>

            {/* Notification List */}
            <div className="flex flex-col gap-3">
                {/* Notification Item 1: Unread */}
                <div className="flex items-start gap-4 p-4 bg-white rounded-xl border-l-4 border-primary shadow-sm hover:shadow-md transition-shadow group cursor-pointer">
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-blue-50 text-primary flex items-center justify-center">
                        <span className="material-symbols-outlined">work</span>
                    </div>
                    <div className="flex-1">
                        <div className="flex justify-between items-start mb-1">
                            <h3 className="text-base font-bold text-slate-900 group-hover:text-primary transition-colors">Ứng tuyển mới: Hồ sơ UI/UX Designer</h3>
                            <span className="text-xs font-medium text-slate-400">2 phút trước</span>
                        </div>
                        <p className="text-sm text-slate-600 line-clamp-2">Bạn có một hồ sơ mới từ ứng viên <span className="font-semibold text-slate-700">Nguyễn Văn A</span> cho vị trí Senior UI/UX Designer. Nhấp để xem chi tiết.</p>
                        <div className="mt-3 flex gap-2">
                            <button className="px-3 py-1.5 bg-primary text-white text-xs font-bold rounded-lg hover:bg-blue-700 transition-colors">Xem hồ sơ</button>
                            <button className="px-3 py-1.5 bg-slate-100 text-slate-700 text-xs font-bold rounded-lg hover:bg-slate-200 transition-colors">Từ chối</button>
                        </div>
                    </div>
                    <div className="flex-shrink-0 self-center">
                        <div className="w-2.5 h-2.5 bg-primary rounded-full"></div>
                    </div>
                </div>

                {/* Notification Item 2 */}
                <div className="flex items-start gap-4 p-4 bg-slate-50/50 rounded-xl border border-slate-100 hover:bg-white transition-all cursor-pointer">
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                        <span className="material-symbols-outlined">auto_awesome</span>
                    </div>
                    <div className="flex-1">
                        <div className="flex justify-between items-start mb-1">
                            <h3 className="text-base font-semibold text-slate-800">Job mới phù hợp: Senior Frontend Developer</h3>
                            <span className="text-xs font-medium text-slate-400">1 giờ trước</span>
                        </div>
                        <p className="text-sm text-slate-500 line-clamp-1">Công ty <span className="font-medium">TechNova Solutions</span> đang tìm kiếm vị trí phù hợp với 95% kỹ năng của bạn.</p>
                    </div>
                </div>

                {/* Notification Item 3 */}
                <div className="flex items-start gap-4 p-4 bg-slate-50/50 rounded-xl border border-slate-100 hover:bg-white transition-all cursor-pointer">
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                        <span className="material-symbols-outlined">star</span>
                    </div>
                    <div className="flex-1">
                        <div className="flex justify-between items-start mb-1">
                            <h3 className="text-base font-semibold text-slate-800">Đánh giá mới từ ứng viên</h3>
                            <span className="text-xs font-medium text-slate-400">5 giờ trước</span>
                        </div>
                        <p className="text-sm text-slate-500 line-clamp-1">"Quy trình phỏng vấn chuyên nghiệp và thân thiện..." - Ứng viên vừa để lại đánh giá 5 sao.</p>
                    </div>
                </div>
            </div>

            {/* Load More */}
            <div className="mt-8 flex justify-center">
                <button className="px-6 py-2.5 rounded-full bg-white border border-slate-200 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all flex items-center gap-2">
                    <span className="material-symbols-outlined text-lg">expand_more</span>
                    Xem thêm thông báo cũ hơn
                </button>
            </div>
        </main>
    );
}

"use client";

import Link from "next/link";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useState } from "react";

type NotificationType = "job" | "system";

interface NotificationItem {
    id: string;
    type: NotificationType;
    title: string;
    time: string;
    content: string;
    isUnread: boolean;
    candidateName?: string;
    companyName?: string;
}
const mockNotifications: NotificationItem[] = [
    {
        id: "1",
        type: "job",
        title: "Ứng tuyển mới: Hồ sơ UI/UX Designer",
        time: "2 phút trước",
        content: "Bạn có một hồ sơ mới từ ứng viên Nguyễn Văn A cho vị trí Senior UI/UX Designer. Nhấp để xem chi tiết.",
        isUnread: true,
        candidateName: "Nguyễn Văn A"
    },
    {
        id: "2",
        type: "system",
        title: "Job mới phù hợp: Senior Frontend Developer",
        time: "1 giờ trước",
        content: "Công ty TechNova Solutions đang tìm kiếm vị trí phù hợp với 95% kỹ năng của bạn.",
        isUnread: false,
        companyName: "TechNova Solutions"
    },
    {
        id: "3",
        type: "system",
        title: "Đánh giá mới từ ứng viên",
        time: "5 giờ trước",
        content: "\"Quy trình phỏng vấn chuyên nghiệp và thân thiện...\" - Ứng viên vừa để lại đánh giá 5 sao.",
        isUnread: false
    },
    {
        id: "4",
        type: "job",
        title: "Cập nhật trạng thái: Phỏng vấn Backend Dev",
        time: "1 ngày trước",
        content: "Ứng viên Trần Thị B đã xác nhận lịch phỏng vấn vào lúc 09:00 sáng mai.",
        isUnread: false,
        candidateName: "Trần Thị B"
    },
    {
        id: "5",
        type: "system",
        title: "Bảo trì hệ thống định kỳ",
        time: "2 ngày trước",
        content: "Hệ thống J4U sẽ tiến hành bảo trì từ 00:00 - 04:00 ngày Chủ Nhật tuần này.",
        isUnread: false
    },
    {
        id: "6",
        type: "job",
        title: "Ứng tuyển mới: Marketing Intern",
        time: "3 ngày trước",
        content: "Hồ sơ tuyển dụng của bạn vừa nhận thêm 5 ứng viên mới cho vị trí Marketing Intern.",
        isUnread: false
    }
];

export default function NotificationsPage() {
    const [filter, setFilter] = useState<"all" | "job" | "system">("all");
    const [visibleCount, setVisibleCount] = useState(3);

    const filteredNotifications = mockNotifications.filter((noti) => {
        if (filter === "all") return true;
        return noti.type === filter;
    });

    const visibleNotifications = filteredNotifications.slice(0, visibleCount);

    return (
        <ProtectedRoute>
            <main className="flex-1 w-full max-w-[960px] mx-auto py-8 px-4 md:px-0 min-h-[calc(100vh-140px)]">
                {/* Page Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Thông báo</h1>
                    <p className="text-slate-500">Cập nhật những tin tức mới nhất về công việc, ứng viên và hệ thống của bạn.</p>
                </div>

                {/* Tabs Navigation */}
                <div className="border-b border-slate-200 mb-6 flex items-center justify-between">
                    <div className="flex gap-8">
                        <button
                            onClick={() => setFilter("all")}
                            className={`pb-4 text-sm flex items-center gap-2 transition-all ${filter === "all" ? "font-bold border-b-2 border-primary text-primary" : "font-semibold border-b-2 border-transparent text-slate-500 hover:text-slate-700"}`}
                        >
                            Tất cả <span className="bg-primary/10 px-2 py-0.5 rounded-full text-xs">{mockNotifications.length}</span>
                        </button>
                        <button
                            onClick={() => setFilter("job")}
                            className={`pb-4 text-sm transition-all ${filter === "job" ? "font-bold border-b-2 border-primary text-primary" : "font-semibold border-b-2 border-transparent text-slate-500 hover:text-slate-700"}`}
                        >
                            Việc làm
                        </button>
                        <button
                            onClick={() => setFilter("system")}
                            className={`pb-4 text-sm transition-all ${filter === "system" ? "font-bold border-b-2 border-primary text-primary" : "font-semibold border-b-2 border-transparent text-slate-500 hover:text-slate-700"}`}
                        >
                            Hệ thống
                        </button>
                    </div>
                    <button className="text-sm font-medium text-primary hover:underline mb-4">Đánh dấu tất cả là đã đọc</button>
                </div>

                {/* Notification List */}
                <div className="flex flex-col gap-3">
                    {visibleNotifications.length > 0 ? (
                        visibleNotifications.map((noti) => (
                            <div
                                key={noti.id}
                                className={`flex items-start gap-4 p-4 rounded-xl transition-all ${noti.isUnread ? "bg-white border-l-4 border-primary shadow-sm hover:shadow-md group" : "bg-slate-50/50 border border-slate-100 hover:bg-white"}`}
                            >
                                <div className={`flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center ${noti.type === "job" ? "bg-blue-50 text-primary" : "bg-emerald-50 text-emerald-600"}`}>
                                    <span className="material-symbols-outlined">
                                        {noti.type === "job" ? "work" : "auto_awesome"}
                                    </span>
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-start mb-1 cursor-pointer">
                                        <h3 className={`text-base ${noti.isUnread ? "font-bold text-slate-900 group-hover:text-primary transition-colors" : "font-semibold text-slate-800"}`}>
                                            {noti.title}
                                        </h3>
                                        <span className="text-xs font-medium text-slate-400">{noti.time}</span>
                                    </div>
                                    <p className={`text-sm cursor-pointer ${noti.isUnread ? "text-slate-600 line-clamp-2" : "text-slate-500 line-clamp-1"}`}>
                                        {noti.content}
                                    </p>

                                    {noti.type === "job" && (
                                        <div className="mt-3 flex gap-2">
                                            <Link href={`/employer/candidates/${noti.id}`} className="px-3 py-1.5 bg-primary text-white text-xs font-bold rounded-lg hover:bg-blue-700 transition-colors inline-block text-center">Xem hồ sơ</Link>
                                            <button className="px-3 py-1.5 bg-slate-100 text-slate-700 text-xs font-bold rounded-lg hover:bg-slate-200 transition-colors">Từ chối</button>
                                        </div>
                                    )}
                                </div>
                                {noti.isUnread && (
                                    <div className="flex-shrink-0 self-center">
                                        <div className="w-2.5 h-2.5 bg-primary rounded-full"></div>
                                    </div>
                                )}
                            </div>
                        ))
                    ) : (
                        <div className="py-12 text-center flex flex-col items-center">
                            <span className="material-symbols-outlined text-5xl text-slate-300 mb-4">notifications_off</span>
                            <h3 className="text-lg font-bold text-slate-700">Không có thông báo nào</h3>
                            <p className="text-slate-500 text-sm mt-1">Danh mục này hiện tại chưa có thông báo mới.</p>
                        </div>
                    )}
                </div>

                {/* Load More */}
                {visibleCount < filteredNotifications.length && (
                    <div className="mt-8 flex justify-center">
                        <button
                            onClick={() => setVisibleCount((prev) => prev + 3)}
                            className="px-6 py-2.5 rounded-full bg-white border border-slate-200 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all flex items-center gap-2"
                        >
                            <span className="material-symbols-outlined text-lg">expand_more</span>
                            Xem thêm thông báo cũ hơn
                        </button>
                    </div>
                )}
            </main>
        </ProtectedRoute>
    );
}

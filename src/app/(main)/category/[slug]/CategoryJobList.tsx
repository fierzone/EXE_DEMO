"use client";

import Link from "next/link";
import { useState, useMemo } from "react";

// ==================== TYPES ====================
interface Job {
    id: number;
    title: string;
    company: string;
    salary: string;
    salaryValue: number; // for filtering (in thousands VND)
    location: string;
    district: string;
    type: string; // "Toàn thời gian" | "Bán thời gian" | "Freelance" | "Dự án"
    rating: number;
    tags: string[];
    avatar: string;
}

interface CategoryInfo {
    label: string;
    icon: string;
    count: number;
}

// ==================== MOCK DATA ====================
function generateJobs(categoryLabel: string): Job[] {
    const types = ["Toàn thời gian", "Bán thời gian", "Freelance", "Dự án"];
    const districts = ["Quận 1", "Quận 7", "Quận 10", "Thủ Đức"];
    const companies = [
        "FPT Software", "Tiki Corporation", "Shopee Vietnam", "VNG Corporation",
        "Grab Vietnam", "MoMo", "Zalo", "VNPAY", "Be Group", "Gojek Vietnam",
        "Lazada Vietnam", "VinAI", "Café Amazon", "Highland Coffee", "The Coffee House",
    ];
    const tagSets = [
        ["#NăngĐộng", "#GenZ"],
        ["#Flexible", "#Remote"],
        ["#Urgent", "#HotJob"],
        ["#Premium", "#TopRate"],
        ["#SinhViên", "#PartTime"],
    ];
    const salaries = [
        { text: "25k / Giờ", value: 200 },
        { text: "50k / Giờ", value: 400 },
        { text: "100k - 200k / Job", value: 200 },
        { text: "300k - 500k / Job", value: 500 },
        { text: "500k - 800k / Job", value: 800 },
        { text: "1M - 2M / Job", value: 2000 },
        { text: "2M - 3M / Job", value: 3000 },
        { text: "3M - 5M / Job", value: 5000 },
        { text: "5M - 8M / Job", value: 8000 },
        { text: "8M - 10M / Job", value: 10000 },
    ];

    const jobs: Job[] = [];
    for (let i = 1; i <= 18; i++) {
        const typeIdx = (i - 1) % types.length;
        const distIdx = (i - 1) % districts.length;
        const compIdx = (i - 1) % companies.length;
        const salIdx = (i - 1) % salaries.length;
        const tagIdx = (i - 1) % tagSets.length;

        jobs.push({
            id: i,
            title: `${categoryLabel} ${i % 2 === 0 ? "Chuyên nghiệp" : "Dành cho Sinh viên"} #${i}`,
            company: companies[compIdx],
            salary: salaries[salIdx].text,
            salaryValue: salaries[salIdx].value,
            location: `${districts[distIdx]}, TP. Hồ Chí Minh`,
            district: districts[distIdx],
            type: types[typeIdx],
            rating: +(4.0 + Math.random()).toFixed(1),
            tags: tagSets[tagIdx],
            avatar: `https://i.pravatar.cc/150?u=${i + 20}`,
        });
    }
    return jobs;
}

// ==================== CONSTANTS ====================
const JOB_TYPES = ["Toàn thời gian", "Bán thời gian", "Freelance", "Dự án"];
const DISTRICTS = ["Tất cả khu vực", "Quận 1", "Quận 7", "Quận 10", "Thủ Đức"];
const SALARY_MARKS = [
    { label: "0đ", value: 0 },
    { label: "500K", value: 500 },
    { label: "1M", value: 1000 },
    { label: "3M", value: 3000 },
    { label: "5M", value: 5000 },
    { label: "10M+", value: 10000 },
];
const SORT_OPTIONS = [
    { label: "Mới nhất", value: "newest" },
    { label: "Lương cao", value: "salary-desc" },
    { label: "Đánh giá cao", value: "rating" },
];
const ITEMS_PER_PAGE = 6;

// ==================== COMPONENT ====================
export default function CategoryJobList({ category, slug }: { category: CategoryInfo; slug: string }) {
    // Filter States
    const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
    const [selectedDistrict, setSelectedDistrict] = useState("Tất cả khu vực");
    const [maxSalary, setMaxSalary] = useState(10000);
    const [sortBy, setSortBy] = useState("newest");
    const [currentPage, setCurrentPage] = useState(1);

    // Generate jobs (memoized, stable per category)
    const allJobs = useMemo(() => generateJobs(category.label), [category.label]);

    // Toggle type filter
    const toggleType = (type: string) => {
        setSelectedTypes(prev =>
            prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
        );
        setCurrentPage(1);
    };

    // Apply filters
    const filteredJobs = useMemo(() => {
        let result = allJobs;

        // Filter by type
        if (selectedTypes.length > 0) {
            result = result.filter(j => selectedTypes.includes(j.type));
        }

        // Filter by district
        if (selectedDistrict !== "Tất cả khu vực") {
            result = result.filter(j => j.district === selectedDistrict);
        }

        // Filter by salary
        result = result.filter(j => j.salaryValue <= maxSalary);

        // Sort
        if (sortBy === "salary-desc") {
            result = [...result].sort((a, b) => b.salaryValue - a.salaryValue);
        } else if (sortBy === "rating") {
            result = [...result].sort((a, b) => b.rating - a.rating);
        }

        return result;
    }, [allJobs, selectedTypes, selectedDistrict, maxSalary, sortBy]);

    // Pagination
    const totalPages = Math.max(1, Math.ceil(filteredJobs.length / ITEMS_PER_PAGE));
    const paginatedJobs = filteredJobs.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    // Reset filters
    const resetFilters = () => {
        setSelectedTypes([]);
        setSelectedDistrict("Tất cả khu vực");
        setMaxSalary(10000);
        setSortBy("newest");
        setCurrentPage(1);
    };

    const hasActiveFilters = selectedTypes.length > 0 || selectedDistrict !== "Tất cả khu vực" || maxSalary < 10000;

    // Salary label helper
    const salaryLabel = (v: number) => {
        if (v >= 10000) return "10M+";
        if (v >= 1000) return `${(v / 1000).toFixed(v % 1000 === 0 ? 0 : 1)}M`;
        return `${v}K`;
    };

    // Page numbers to show
    const getPageNumbers = () => {
        const pages: number[] = [];
        const maxVisible = 5;
        let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
        const end = Math.min(totalPages, start + maxVisible - 1);
        start = Math.max(1, end - maxVisible + 1);
        for (let p = start; p <= end; p++) pages.push(p);
        return pages;
    };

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
                        Có <span className="text-primary font-bold">{filteredJobs.length}</span> vị trí đang tuyển dụng trong lĩnh vực này. Hãy chọn công việc phù hợp nhất với bạn.
                    </p>
                </div>
                <div className="flex gap-3">
                    <div className="bg-slate-50 border border-slate-200 px-6 py-3 rounded-2xl text-center">
                        <p className="text-xs font-bold text-slate-400 uppercase mb-1">Tổng việc</p>
                        <p className="text-xl font-black text-slate-900">{allJobs.length}</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 px-6 py-3 rounded-2xl text-center">
                        <p className="text-xs font-bold text-slate-400 uppercase mb-1">Đang lọc</p>
                        <p className="text-xl font-black text-primary">{filteredJobs.length}</p>
                    </div>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-10">
                {/* Sidebar Filters */}
                <aside className="w-full lg:w-72 space-y-8">
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm sticky top-24">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="font-bold text-slate-900 flex items-center gap-2">
                                <span className="material-symbols-outlined text-sm text-primary">filter_list</span>
                                Bộ lọc
                            </h3>
                            {hasActiveFilters && (
                                <button
                                    onClick={resetFilters}
                                    className="text-xs font-bold text-red-500 hover:text-red-600 transition-colors flex items-center gap-1"
                                >
                                    <span className="material-symbols-outlined text-xs">restart_alt</span>
                                    Xóa lọc
                                </button>
                            )}
                        </div>

                        <div className="space-y-6">
                            {/* Type Filter */}
                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-3">Hình thức</label>
                                <div className="space-y-2">
                                    {JOB_TYPES.map(type => (
                                        <label key={type} className="flex items-center gap-3 cursor-pointer group">
                                            <input
                                                type="checkbox"
                                                checked={selectedTypes.includes(type)}
                                                onChange={() => toggleType(type)}
                                                className="w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary shadow-sm accent-[#2563eb]"
                                            />
                                            <span className={`text-sm font-semibold transition-colors ${selectedTypes.includes(type) ? 'text-primary' : 'text-slate-600 group-hover:text-primary'}`}>
                                                {type}
                                            </span>
                                            <span className="ml-auto text-[10px] font-bold text-slate-300 bg-slate-50 px-2 py-0.5 rounded-full">
                                                {allJobs.filter(j => j.type === type).length}
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* District Filter */}
                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-3">Địa điểm</label>
                                <select
                                    value={selectedDistrict}
                                    onChange={(e) => { setSelectedDistrict(e.target.value); setCurrentPage(1); }}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-4 text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                >
                                    {DISTRICTS.map(d => (
                                        <option key={d}>{d}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Salary Filter */}
                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-3">
                                    Mức thù lao tối đa
                                </label>
                                <div className="space-y-3">
                                    <input
                                        type="range"
                                        className="w-full accent-[#2563eb] h-2 rounded-lg cursor-pointer"
                                        min="0"
                                        max="10000"
                                        step="500"
                                        value={maxSalary}
                                        onChange={(e) => { setMaxSalary(Number(e.target.value)); setCurrentPage(1); }}
                                    />
                                    <div className="flex justify-between text-xs font-bold text-slate-500">
                                        <span>0đ</span>
                                        <span className="text-primary font-black text-sm">≤ {salaryLabel(maxSalary)}</span>
                                        <span>10M+</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Active Filters Count */}
                        {hasActiveFilters && (
                            <div className="mt-6 p-3 bg-primary/5 rounded-xl border border-primary/10">
                                <p className="text-xs font-bold text-primary flex items-center gap-2">
                                    <span className="material-symbols-outlined text-sm">info</span>
                                    Đang lọc: {filteredJobs.length}/{allJobs.length} công việc
                                </p>
                            </div>
                        )}
                    </div>
                </aside>

                {/* Jobs List */}
                <div className="flex-1 space-y-6">
                    <div className="flex items-center justify-between mb-4">
                        <p className="text-sm font-bold text-slate-500">
                            Hiển thị <span className="text-slate-900">{(currentPage - 1) * ITEMS_PER_PAGE + 1}-{Math.min(currentPage * ITEMS_PER_PAGE, filteredJobs.length)}</span> / {filteredJobs.length} công việc
                        </p>
                        <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Sắp xếp:</span>
                            <select
                                value={sortBy}
                                onChange={(e) => { setSortBy(e.target.value); setCurrentPage(1); }}
                                className="bg-transparent border-none text-sm font-black text-primary outline-none cursor-pointer"
                            >
                                {SORT_OPTIONS.map(opt => (
                                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Job Cards */}
                    {paginatedJobs.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {paginatedJobs.map(job => (
                                <Link
                                    key={job.id}
                                    href={`/jobs/${job.id}`}
                                    className="group bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-primary/5 hover:border-primary/20 transition-all block"
                                >
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="h-14 w-14 bg-slate-100 rounded-2xl overflow-hidden shrink-0 border border-slate-100">
                                            <img src={job.avatar} alt={job.company} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h4 className="font-bold text-slate-900 group-hover:text-primary transition-colors truncate">
                                                {job.title}
                                            </h4>
                                            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest leading-none mt-1">{job.company}</p>
                                        </div>
                                        <div className="flex items-center gap-1 bg-primary/5 px-2.5 py-1 rounded-full shrink-0">
                                            <span className="material-symbols-outlined text-primary text-xs fill-current">star</span>
                                            <span className="text-[10px] font-black text-primary">{job.rating}</span>
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <div className="flex items-center gap-2 text-slate-600 text-sm font-medium">
                                            <span className="material-symbols-outlined text-sm">payments</span>
                                            <span className="font-black text-secondary">{job.salary}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-slate-400 text-xs font-bold">
                                            <span className="material-symbols-outlined text-sm">location_on</span>
                                            <span>{job.location}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-slate-400 text-xs font-bold">
                                            <span className="material-symbols-outlined text-sm">schedule</span>
                                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${job.type === "Toàn thời gian" ? "bg-blue-50 text-blue-600" :
                                                    job.type === "Bán thời gian" ? "bg-amber-50 text-amber-600" :
                                                        job.type === "Freelance" ? "bg-green-50 text-green-600" :
                                                            "bg-purple-50 text-purple-600"
                                                }`}>
                                                {job.type}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="mt-4 flex flex-wrap gap-2">
                                        {job.tags.map(tag => (
                                            <span key={tag} className="px-3 py-1 bg-slate-50 text-slate-500 rounded-lg text-[10px] font-black uppercase tracking-widest border border-slate-100">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="mt-5 w-full bg-slate-50 group-hover:bg-primary text-slate-400 group-hover:text-white font-black py-2.5 rounded-xl transition-all text-center text-sm shadow-sm">
                                        Xem chi tiết
                                    </div>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        /* Empty state */
                        <div className="bg-white rounded-[2.5rem] p-16 text-center border border-slate-100 shadow-sm">
                            <div className="w-20 h-20 bg-slate-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
                                <span className="material-symbols-outlined text-4xl text-slate-300">search_off</span>
                            </div>
                            <h3 className="text-xl font-black text-slate-900 mb-2">Không tìm thấy công việc</h3>
                            <p className="text-slate-500 font-medium mb-6">Thử điều chỉnh bộ lọc để xem thêm kết quả.</p>
                            <button
                                onClick={resetFilters}
                                className="bg-primary text-white font-bold px-8 py-3 rounded-xl shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                            >
                                Xóa tất cả bộ lọc
                            </button>
                        </div>
                    )}

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div className="flex justify-center items-center gap-3 pt-12">
                            <button
                                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                disabled={currentPage === 1}
                                className="h-12 w-12 bg-white rounded-2xl border border-slate-100 shadow-sm flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary/20 transition-all disabled:opacity-30 disabled:hover:text-slate-400 disabled:hover:border-slate-100"
                            >
                                <span className="material-symbols-outlined">chevron_left</span>
                            </button>

                            <div className="flex items-center gap-2">
                                {getPageNumbers().map(p => (
                                    <button
                                        key={p}
                                        onClick={() => setCurrentPage(p)}
                                        className={`h-12 w-12 rounded-2xl font-black transition-all ${p === currentPage
                                                ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-110'
                                                : 'bg-white text-slate-500 border border-slate-100 hover:border-primary/30 hover:text-primary'
                                            }`}
                                    >
                                        {p}
                                    </button>
                                ))}
                            </div>

                            <button
                                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                disabled={currentPage === totalPages}
                                className="h-12 w-12 bg-white rounded-2xl border border-slate-100 shadow-sm flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary/20 transition-all disabled:opacity-30 disabled:hover:text-slate-400 disabled:hover:border-slate-100"
                            >
                                <span className="material-symbols-outlined">chevron_right</span>
                            </button>

                            <span className="ml-4 text-xs font-bold text-slate-400">
                                Trang {currentPage}/{totalPages}
                            </span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

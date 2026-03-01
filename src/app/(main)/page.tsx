"use client"
import Link from "next/link";
import Image from "next/image";

export default function LandingPage() {
  return (
    <div className="bg-background-light text-slate-900">
      {/* Hero Section */}
      <section className="px-6 py-20 md:py-32 flex flex-col lg:flex-row items-center gap-16 max-w-[1440px] mx-auto min-h-[calc(100vh-80px)]">
        <div className="flex-1 space-y-10">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider animate-bounce-subtle">
            <span className="material-symbols-outlined text-sm">school</span>
            Nền tảng dành riêng cho sinh viên FPT
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.05] tracking-tight text-slate-900">
            Kiếm tiền từ kỹ năng <br />
            ngay khi còn là <span className="text-primary relative inline-block">
              sinh viên FPT
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 6C30.5 2.5 101 -1.5 198 6" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          <p className="text-xl text-slate-600 max-w-xl leading-relaxed">
            Nền tảng kết nối sinh viên FPT với các công việc ngắn hạn, task-based từ SME & Startup. Không cần CV, chỉ cần năng lực thực tế.
          </p>

          <div className="flex flex-wrap gap-5 pt-4">
            <Link href="/jobs" className="bg-primary hover:bg-blue-700 text-white font-black px-10 py-5 rounded-2xl shadow-2xl shadow-primary/30 hover:-translate-y-1 transition-all flex items-center gap-2 text-lg">
              Khám phá việc ngay
              <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
            <Link href="/employer" className="bg-white border-2 border-slate-200 text-slate-700 font-bold px-10 py-5 rounded-2xl hover:bg-slate-50 hover:border-slate-300 transition-all text-lg">
              Đăng tin tuyển dụng
            </Link>
          </div>

          <form action="/jobs" method="GET" className="mt-8 relative max-w-2xl flex items-center bg-white p-2 rounded-[2rem] shadow-xl border border-slate-100 group focus-within:ring-4 focus-within:ring-primary/20 transition-all">
            <span className="material-symbols-outlined text-slate-400 font-black ml-4 shrink-0 transition-colors group-focus-within:text-primary">search</span>
            <input
              name="q"
              type="text"
              placeholder="Tìm theo kỹ năng, ngôn ngữ or tên công việc..."
              className="flex-1 bg-transparent border-none py-4 px-4 text-slate-700 font-bold italic outline-none placeholder:font-medium placeholder:text-slate-400"
              autoComplete="off"
            />
            <button type="submit" className="bg-slate-900 hover:bg-black text-white font-black px-8 py-4 rounded-3xl transition-colors italic whitespace-nowrap">
              Tìm việc
            </button>
          </form>

          <div className="flex items-center gap-6 pt-8">
            <div className="flex -space-x-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-12 w-12 rounded-full border-4 border-white bg-slate-200 overflow-hidden ring-2 ring-slate-100">
                  <img
                    className="w-full h-full object-cover"
                    src={`https://i.pravatar.cc/150?u=${i + 10}`}
                    alt="User"
                  />
                </div>
              ))}
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">Hơn 12,000+ sinh viên</p>
              <p className="text-xs text-slate-500 font-medium">Đã tìm thấy công việc mơ ước tại J4U</p>
            </div>
          </div>
        </div>

        <div className="flex-1 w-full relative">
          <div className="relative rounded-[2.5rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(37,99,235,0.2)] border-8 border-white aspect-[4/5] lg:aspect-square">
            <img
              className="w-full h-full object-cover"
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
              alt="Students"
            />

            {/* Floating UI Elements */}
            <div className="absolute top-12 -left-12 bg-white p-6 rounded-3xl shadow-2xl border border-slate-100 animate-float hidden md:block">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center">
                  <span className="material-symbols-outlined text-3xl">payments</span>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase">Đã nhận</p>
                  <p className="text-xl font-black text-slate-900">+2.500.000đ</p>
                </div>
              </div>
            </div>

            <div className="absolute bottom-12 -right-8 bg-white p-6 rounded-3xl shadow-2xl border border-slate-100 animate-float-delayed hidden md:block">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center">
                  <span className="material-symbols-outlined text-3xl">star</span>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase">Đánh giá</p>
                  <p className="text-xl font-black text-slate-900">5.0 Xuất sắc</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="px-6 py-24 bg-white">
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">Việc làm theo danh mục</h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto font-medium">
              Bạn giỏi điều gì? Hãy bắt đầu kiếm tiền từ chính đam mê và tài năng của mình.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { icon: "local_shipping", label: "Giao hàng", slug: "giao-hang", color: "blue" },
              { icon: "restaurant", label: "Phục vụ", slug: "phuc-vu", color: "orange" },
              { icon: "school", label: "Gia sư", slug: "gia-su", color: "green" },
              { icon: "groups", label: "Sự kiện", slug: "su-kien", color: "purple" },
              { icon: "brush", label: "Thiết kế", slug: "thiet-ke", color: "pink" },
              { icon: "camera_enhance", label: "Media", slug: "media", color: "cyan" },
            ].map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className="group bg-slate-50 p-8 rounded-[2rem] text-center hover:bg-white hover:shadow-2xl hover:shadow-slate-200 transition-all border border-transparent hover:border-slate-100"
              >
                <div className={`w-16 h-16 mx-auto bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform`}>
                  <span className={`material-symbols-outlined text-4xl text-primary`}>{cat.icon}</span>
                </div>
                <h4 className="font-bold text-slate-900 text-lg">{cat.label}</h4>
                <p className="text-xs text-slate-400 mt-2 font-bold uppercase tracking-widest">120+ vị trí</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="px-6 py-24 bg-slate-50">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex items-end justify-between mb-16">
            <div className="space-y-2">
              <h2 className="text-4xl font-black text-slate-900 tracking-tight">Việc làm tiêu biểu</h2>
              <p className="text-slate-500 font-medium">Những cơ hội tốt nhất dành cho bạn trong tuần này</p>
            </div>
            <Link href="/jobs" className="flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all text-lg underline decoration-primary/20 hover:decoration-primary decoration-4">
              Tất cả công việc <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <Link
                key={i}
                href={`/jobs/${i}`}
                className="group bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-2xl hover:shadow-primary/5 hover:border-primary/20 transition-all"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="h-16 w-16 bg-slate-100 rounded-2xl overflow-hidden border border-slate-100">
                    <img
                      src={`https://logo.clearbit.com/apple.com?i=${i}`}
                      onError={(e) => { (e.target as any).src = 'https://ui-avatars.com/api/?name=Company'; }}
                      alt="Logo"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex items-center gap-1 bg-amber-50 px-3 py-1.5 rounded-full">
                    <span className="material-symbols-outlined text-amber-500 text-sm fill-current">star</span>
                    <span className="text-xs font-black text-amber-700">4.9</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">
                  {i === 1 ? "Thiết kế UI/UX cho Startup" : i === 2 ? "Gia sư Tiếng Anh IELTS" : "Quay phim & Edit Clip TikTok"}
                </h3>
                <p className="text-slate-500 font-medium text-sm mb-6 flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">location_on</span>
                  {i === 1 ? "Quận 1, TP.HCM" : i === 2 ? "Quận 7, TP.HCM" : "Remote (Làm việc tại nhà)"}
                </p>

                <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Ngân sách</p>
                    <p className="text-xl font-black text-slate-900 text-secondary">
                      {i === 1 ? "2.5M VNĐ" : i === 2 ? "300k / Buổi" : "1.2M VNĐ"}
                    </p>
                  </div>
                  <div className="h-12 w-12 rounded-full bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                    <span className="material-symbols-outlined font-bold">arrow_forward</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-24 bg-white">
        <div className="max-w-[1440px] mx-auto">
          <div className="bg-slate-900 rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden">
            <div className="relative z-10 space-y-8">
              <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
                Bắt đầu xây dựng <br />
                sự nghiệp tài chính từ ngay <span className="text-primary">thời sinh viên</span>
              </h2>
              <p className="text-slate-400 text-xl max-w-2xl mx-auto">
                Tham gia cùng hàng nghìn sinh viên khác đang tối ưu hóa thời gian rảnh rỗi của mình để kiến tạo tương lai.
              </p>
              <div className="flex flex-wrap justify-center gap-6 pt-4">
                <Link href="/jobs" className="bg-primary hover:bg-blue-700 text-white font-black px-12 py-5 rounded-2xl transition-all shadow-xl shadow-primary/40 text-lg">
                  Tham gia ngay hôm nay
                </Link>
                <Link href="/employer" className="bg-transparent border-2 border-slate-700 text-white font-black px-12 py-5 rounded-2xl hover:bg-slate-800 transition-all text-lg">
                  Dành cho đối tác
                </Link>
              </div>
            </div>

            {/* Decor Elements */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-primary/20 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[150px] translate-x-1/4 translate-y-1/4"></div>
          </div>
        </div>
      </section>
    </div>
  );
}

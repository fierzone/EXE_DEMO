import Link from "next/link";

export default function TermsPage() {
    return (
        <main className="flex-1 w-full max-w-[800px] mx-auto py-12 px-6">
            <div className="mb-10 text-center">
                <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full mb-4">Cập nhật lần cuối: Tháng 3, 2026</span>
                <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Điều khoản sử dụng dịch vụ</h1>
                <p className="text-slate-500">Vui lòng đọc kỹ các điều khoản dưới đây trước khi sử dụng các dịch vụ của J4U.</p>
            </div>

            <div className="prose prose-slate prose-headings:text-slate-900 prose-headings:font-bold prose-a:text-primary max-w-none bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-slate-200">
                <h3>1. Chấp nhận các điều khoản</h3>
                <p>
                    Bằng việc truy cập và sử dụng trang web J4U - Jobs for You (sau đây gọi là "J4U"), bạn xác nhận đã đọc,
                    hiểu và đồng ý tuân thủ các Điều khoản sử dụng này. Nếu bạn không đồng ý với bất kỳ phần nào của các
                    điều khoản, vui lòng không sử dụng dịch vụ của chúng tôi.
                </p>

                <h3>2. Tài khoản người dùng</h3>
                <p>
                    Người dùng (Sinh viên/Nhà tuyển dụng) có trách nhiệm cung cấp thông tin chính xác, đầy đủ và cập nhật
                    khi đăng ký tài khoản. Bạn hoàn toàn chịu trách nhiệm bảo mật thông tin đăng nhập và mọi hoạt động diễn ra
                    dưới tài khoản của bạn.
                </p>
                <ul>
                    <li>Không sử dụng tài khoản để phát tán nội dung độc hại, lừa đảo hoặc vi phạm pháp luật.</li>
                    <li>J4U có quyền đình chỉ hoặc khóa tài khoản vĩnh viễn nếu phát hiện vi phạm.</li>
                </ul>

                <h3>3. Quy định về tin tuyển dụng (Dành cho Employer)</h3>
                <p>
                    Nhà tuyển dụng khi đăng tin phải đảm bảo tính xác thực của công việc, quyền lợi và mức lương rõ ràng.
                    Nghiêm cấm đăng tải các công việc không có thật, công việc đa cấp bất chính, cờ bạc hoặc vi phạm thuần phong mỹ tục.
                    Mức lương và chế độ phải tuân theo đúng nội dung đã cam kết với ứng viên.
                </p>

                <h3>4. Quyền riêng tư và Bảo mật</h3>
                <p>
                    Chúng tôi trân trọng và bảo vệ quyền riêng tư của bạn. Mọi thông tin cá nhân thu thập (CV, lịch sử làm việc, thông tin liên lạc)
                    sẽ được mã hóa bảo mật và phục vụ duy nhất cho mục đích kết nối tuyển dụng. Vui lòng xem thêm tại trang <strong>Chính sách bảo mật</strong> để biết chi tiết.
                </p>

                <h3>5. Chính sách thanh toán và Dịch vụ nạp tiền</h3>
                <p>
                    Các giao dịch thanh toán, nạp điểm hoặc rút tiền trên nền tảng J4U (qua Ví) cần tuân theo quy định của pháp luật Việt Nam
                    và đối tác thanh toán thứ ba. Phí dịch vụ hoặc thuế có thể phát sinh dựa trên thông báo minh bạch từ J4U trước khi bạn xác nhận giao dịch.
                </p>

                <h3>6. Tài sản trí tuệ</h3>
                <p>
                    Tất cả nội dung trên trang web này (bao gồm văn bản, đồ họa, logo, biểu tượng, hình ảnh) là tài sản độc quyền
                    hoặc được cấp phép cho J4U. Việc sao chép, phân phối hoặc sử dụng trái phép các tư liệu này mà không có sự đồng ý
                    bằng văn bản đều là vi phạm pháp luật.
                </p>

                <h3>7. Liên hệ</h3>
                <p>
                    Nếu bạn có bất kỳ câu hỏi nào về bản Điều khoản sử dụng này, vui lòng liên hệ với chúng tôi qua trang
                    <Link href="/contact" className="ml-1 font-bold">Liên hệ</Link> hoặc gọi tới hotline CSKH: 1900 xxxx.
                </p>
            </div>

            <div className="mt-8 text-center flex gap-4 justify-center">
                <Link href="/" className="px-6 py-2.5 bg-slate-100 text-slate-700 font-bold rounded-xl hover:bg-slate-200 transition">Quay lại trang chủ</Link>
                <button className="px-6 py-2.5 bg-primary text-white font-bold rounded-xl hover:bg-blue-700 transition">Tôi đã hiểu và đồng ý</button>
            </div>
        </main>
    );
}

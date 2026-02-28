import Link from "next/link";
import Image from "next/image";

export default function WalletSuccessPage() {
    return (
        <main className="max-w-[1440px] mx-auto px-6 py-12 flex justify-center items-start min-h-[calc(100vh-140px)]">
            {/* Main Success Card */}
            <div className="w-full max-w-[640px] bg-white rounded-xl shadow-xl shadow-slate-200/50 overflow-hidden border border-slate-200">
                {/* Success Header */}
                <div className="pt-12 pb-8 flex flex-col items-center text-center px-8">
                    <div className="w-20 h-20 bg-success/10 text-success rounded-full flex items-center justify-center mb-6">
                        <span className="material-symbols-outlined text-5xl font-bold">check_circle</span>
                    </div>
                    <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">Rút tiền thành công</h1>
                    <p className="text-slate-500 max-w-sm">Yêu cầu rút tiền của bạn đã được tiếp nhận và đang được xử lý.</p>
                </div>

                {/* Transaction Summary */}
                <div className="px-8 mb-8">
                    <div className="bg-primary/5 rounded-xl p-6 flex flex-col items-center justify-center border border-primary/10">
                        <span className="text-sm font-medium text-primary mb-1 uppercase tracking-wider">Số tiền rút</span>
                        <span className="text-4xl font-extrabold text-slate-900">500.000 VNĐ</span>
                    </div>
                </div>

                {/* Details List */}
                <div className="px-8 pb-8 space-y-4">
                    <div className="flex items-center justify-between py-3 border-b border-slate-100">
                        <span className="text-slate-500 text-sm font-medium">Ngân hàng thụ hưởng</span>
                        <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded bg-slate-100 flex items-center justify-center overflow-hidden">
                                <img className="w-full h-auto" alt="MB Bank official logo" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGImsKCgn-AwUUombv1Bravyz0CstR-_W0AK25d3tw-WW7n_gourImhGUiIYELafc_CxJSeAXQcBfC3IOKDHnKk3ENjSeGRV637PoXUhgDP72OAphXanb5MIj48_Q-M3AzeKD7X3RBT5Wxe-g1KfwCRK4yMES3Q0zvuwjBsWJ_3z-9tkMTl0yi_jG1CTq3xDuPrMSkak4OH0fWRgzzEcaLUsguGDoBxbfmRmXnb1LF0m67aQ1Cm50O-_Z6ePEbiPD6jIP3WxBwa4U" />
                            </div>
                            <span className="text-slate-900 text-sm font-bold">MB Bank</span>
                        </div>
                    </div>
                    <div className="flex items-center justify-between py-3 border-b border-slate-100">
                        <span className="text-slate-500 text-sm font-medium">Số tài khoản</span>
                        <span className="text-slate-900 text-sm font-bold">0123456789</span>
                    </div>
                    <div className="flex items-center justify-between py-3 border-b border-slate-100">
                        <span className="text-slate-500 text-sm font-medium">Mã giao dịch</span>
                        <span className="text-slate-900 text-sm font-bold">J4U12345678</span>
                    </div>
                    <div className="flex items-center justify-between py-3">
                        <span className="text-slate-500 text-sm font-medium">Thời gian dự kiến</span>
                        <div className="flex items-center gap-1.5 text-primary">
                            <span className="material-symbols-outlined text-sm">schedule</span>
                            <span className="text-sm font-bold">Trong vòng 24h</span>
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="px-8 pb-10 flex flex-col sm:flex-row gap-4">
                    <button className="flex-1 h-12 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg transition-all flex items-center justify-center gap-2">
                        <span className="material-symbols-outlined text-xl">history</span>
                        Xem lịch sử
                    </button>
                    <Link href="/" className="flex-1 h-12 bg-primary hover:bg-primary/90 text-white font-bold rounded-lg shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2">
                        <span className="material-symbols-outlined text-xl">home</span>
                        Về trang chủ
                    </Link>
                </div>

                {/* Support Footer */}
                <div className="bg-slate-50 p-6 text-center">
                    <p className="text-xs text-slate-400">
                        Nếu bạn gặp bất kỳ vấn đề gì, vui lòng liên hệ <Link className="text-primary font-semibold hover:underline" href="#">Trung tâm hỗ trợ J4U</Link>
                    </p>
                </div>
            </div>
        </main>
    );
}

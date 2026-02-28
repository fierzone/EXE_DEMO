import Link from "next/link";

export default function WalletVerifyPage() {
    return (
        <main className="flex-grow flex items-center justify-center p-4 md:p-10 min-h-[calc(100vh-140px)]">
            {/* OTP Verification Card */}
            <div className="w-full max-w-[540px] bg-white rounded-xl shadow-xl overflow-hidden border border-slate-200">
                {/* Header section of the card */}
                <div className="bg-slate-50 p-6 border-b border-slate-200">
                    <div className="flex items-center gap-4">
                        <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                            <span className="material-symbols-outlined text-3xl font-bold">verified_user</span>
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-slate-900">Xác nhận rút tiền</h2>
                            <p className="text-sm text-slate-500">Vui lòng nhập mã OTP để hoàn tất</p>
                        </div>
                    </div>
                </div>

                {/* Card Content */}
                <div className="p-6 md:p-10">
                    <div className="mb-8 text-center">
                        <p className="text-slate-600">
                            Một mã xác thực gồm 6 chữ số đã được gửi đến số điện thoại <span className="font-bold text-slate-900">09*** ***89</span>
                        </p>
                    </div>

                    {/* OTP Input Grid */}
                    <div className="flex justify-center gap-2 md:gap-4 mb-8">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                            <input
                                key={i}
                                className="w-12 h-14 md:w-14 md:h-16 text-center text-2xl font-bold border-2 border-slate-200 rounded-lg focus:border-primary focus:ring-0 bg-white outline-none transition-all"
                                maxLength={1}
                                type="text"
                                autoFocus={i === 1}
                            />
                        ))}
                    </div>

                    {/* Timer Section */}
                    <div className="flex flex-col items-center gap-3 mb-10">
                        <div className="flex items-center gap-2 text-slate-500">
                            <span className="material-symbols-outlined text-sm">schedule</span>
                            <span className="text-sm font-medium">Mã hết hạn sau: <span className="text-primary font-bold">01:59</span></span>
                        </div>
                        <button className="text-sm text-slate-400 cursor-not-allowed font-semibold" disabled>
                            Gửi lại mã
                        </button>
                    </div>

                    {/* Action Button */}
                    <Link
                        href="/wallet/success"
                        className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/25 transition-all flex items-center justify-center gap-2 mb-6"
                    >
                        <span>Xác nhận rút tiền</span>
                        <span className="material-symbols-outlined">arrow_forward</span>
                    </Link>

                    {/* Security Footer */}
                    <div className="flex items-center justify-center gap-2 py-4 bg-slate-50 rounded-lg border border-dashed border-slate-200">
                        <span className="material-symbols-outlined text-green-500 text-lg">shield</span>
                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                            Giao dịch bảo mật bởi J4U
                        </p>
                    </div>
                </div>

                {/* Help Footer */}
                <div className="p-6 text-center border-t border-slate-200">
                    <p className="text-xs text-slate-400">
                        Bạn gặp sự cố? Liên hệ <Link className="text-primary hover:underline" href="#">Trung tâm hỗ trợ</Link>
                    </p>
                </div>
            </div>
        </main>
    );
}

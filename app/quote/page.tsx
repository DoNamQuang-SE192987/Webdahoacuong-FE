"use client";

import { useState } from "react";
import { api } from "@/services/api";

export default function QuotePage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.currentTarget);
    const customerName = formData.get("name") as string;
    const phoneNumber = formData.get("phone") as string;

    try {
      await api.createLead({ customerName, phoneNumber });
      setSuccess(true);
      (e.target as HTMLFormElement).reset();
    } catch (error) {
      alert("Đã có lỗi xảy ra, vui lòng thử lại sau!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Banner */}
      <div className="bg-slate-900 py-20 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Nhận Báo Giá Miễn Phí
          </h1>
          <p className="mt-4 text-lg text-slate-300">
            Chúng tôi sẽ phản hồi trong vòng 5 phút
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-8">
        <div className="mx-auto max-w-2xl">
          {/* Form Card */}
          <div className="rounded-2xl bg-white p-8 shadow-lg ring-1 ring-slate-200 sm:p-10">
            {success ? (
              <div className="text-center py-8">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 mb-4">
                  <svg className="h-6 w-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-900">Gửi yêu cầu thành công!</h3>
                <p className="mt-2 text-slate-600">Chúng tôi sẽ liên hệ với bạn trong thời gian sớm nhất.</p>
                <button 
                  onClick={() => setSuccess(false)}
                  className="mt-6 text-emerald-600 font-semibold hover:text-emerald-700"
                >
                  Gửi thêm yêu cầu khác
                </button>
              </div>
            ) : (
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div>
                  <label htmlFor="name" className="block text-sm font-medium leading-6 text-slate-900">
                    Họ Và Tên *
                  </label>
                  <div className="mt-2">
                    <input
                      type="text"
                      name="name"
                      id="name"
                      required
                      placeholder="Nhập họ và tên của bạn"
                      className="block w-full rounded-md border-0 py-3 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-emerald-600 sm:text-sm sm:leading-6"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium leading-6 text-slate-900">
                    Số Điện Thoại *
                  </label>
                  <div className="mt-2">
                    <input
                      type="tel"
                      name="phone"
                      id="phone"
                      required
                      placeholder="0123 456 789"
                      className="block w-full rounded-md border-0 py-3 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-emerald-600 sm:text-sm sm:leading-6"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="mt-8 flex w-full justify-center rounded-md bg-slate-900 px-3 py-4 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 transition-colors disabled:opacity-70"
                >
                  {loading ? "Đang gửi..." : "Nhận Báo Giá Ngay"}
                </button>

                <p className="mt-4 text-center text-xs text-slate-500">
                  Bằng cách gửi biểu mẫu này, bạn đồng ý để đội ngũ của chúng tôi liên hệ lại.
                </p>
              </form>
            )}
          </div>

          {/* Info Card */}
          <div className="mt-8 rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
            <h3 className="text-lg font-bold text-slate-900">Điều Gì Xảy Ra Tiếp Theo?</h3>
            <ol className="mt-4 space-y-3 text-sm text-slate-600 list-decimal list-inside">
              <li>Chuyên gia của chúng tôi sẽ gọi cho bạn trong vòng 5 phút</li>
              <li>Trao đổi về yêu cầu và sở thích của dự án</li>
              <li>Nhận báo giá chi tiết và thời gian thực hiện</li>
              <li>Lên lịch tư vấn miễn phí nếu cần</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}

import { ArrowRight } from "lucide-react";

export function CallToAction() {
  return (
    <section className="bg-slate-900 py-24">
      <div className="container mx-auto px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Nhận Báo Giá Miễn Phí Trong 5 Phút
        </h2>
        <p className="mt-4 text-lg text-slate-300">
          Bắt đầu dự án ngôi nhà mơ ước của bạn ngay hôm nay
        </p>
        <div className="mt-10 flex justify-center">
          <a
            href="/quote"
            className="flex items-center gap-2 rounded-md bg-white px-8 py-3.5 text-sm font-semibold text-slate-900 shadow-sm hover:bg-slate-100 transition-colors"
          >
            Yêu Cầu Báo Giá Miễn Phí
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

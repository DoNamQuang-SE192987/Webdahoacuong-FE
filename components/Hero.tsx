import { ArrowRight, Phone } from "lucide-react";

export function Hero() {
  return (
    <section className="relative h-[600px] w-full flex items-center justify-center bg-slate-900">
      <div 
        className="absolute inset-0 z-0 opacity-50 bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2070&auto=format&fit=crop')" }}
      ></div>
      
      <div className="container relative z-10 mx-auto px-4 text-center">
        <h1 className="mx-auto max-w-4xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
          Cửa Hàng Đá Hoa Cương Đỗ Tiến Lực
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-200">
          Chất lượng cao • Thi công chuyên nghiệp • Giá tốt nhất
        </p>
        
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="/quote"
            className="flex items-center gap-2 rounded-md bg-white px-8 py-3.5 text-sm font-semibold text-slate-900 shadow-sm hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-colors"
          >
            Yêu Cầu Báo Giá
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="tel:0123456789"
            className="flex items-center gap-2 rounded-md bg-emerald-600 px-8 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 transition-colors"
          >
            <Phone className="h-4 w-4" />
            Gọi Ngay
          </a>
        </div>
      </div>
    </section>
  );
}

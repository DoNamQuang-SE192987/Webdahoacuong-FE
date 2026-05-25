import Link from "next/link";
import { Phone } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-white font-bold text-lg">
              Đá
            </div>
            <span className="text-xl font-bold text-slate-900">Đỗ Tiến Lực</span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm font-medium text-slate-900 hover:text-emerald-600 transition-colors">
              Trang Chủ
            </Link>
            <Link href="#products" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">
              Sản Phẩm
            </Link>
            <Link href="/quote" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">
              Báo Giá
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <a
              href="tel:0123456789"
              className="hidden sm:flex items-center gap-2 rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800"
            >
              <Phone className="h-4 w-4" />
              <span>Gọi Ngay</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0f172a] text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Cửa Hàng Đá Hoa Cương Đỗ Tiến Lực</h3>
            <p className="text-sm leading-relaxed max-w-xs text-slate-400">
              Đá granite và marble chất lượng cao cho ngôi nhà mơ ước của bạn. Thi công chuyên nghiệp và giá tốt nhất.
            </p>
          </div>

          <div>
            <h3 className="text-white text-lg font-bold mb-4">Liên Kết</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Trang Chủ
                </Link>
              </li>
              <li>
                <Link href="#products" className="hover:text-white transition-colors">
                  Sản Phẩm
                </Link>
              </li>
              <li>
                <Link href="/quote" className="hover:text-white transition-colors">
                  Yêu Cầu Báo Giá
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white text-lg font-bold mb-4">Liên Hệ</h3>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 shrink-0 text-slate-500" />
                <span>0123 456 789</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 shrink-0 text-slate-500" />
                <span>info@dacaocap.vn</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-slate-500" />
                <span>123 Đường Đá, Hà Nội</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
          <p>© 2026 Đá Hoa Cương Đỗ Tiến Lực. Bản quyền thuộc về chúng tôi.</p>
        </div>
      </div>

      {/* Floating Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <a
          href="tel:0123456789"
          className="flex items-center gap-2 rounded-full bg-[#10b981] px-5 py-3 text-sm font-semibold text-white shadow-lg hover:bg-[#059669] transition-all hover:-translate-y-1"
        >
          <Phone className="h-4 w-4" />
          Gọi Ngay
        </a>
      </div>
    </footer>
  );
}

import Link from "next/link";
import { ArrowLeft, MessageCircle, Phone } from "lucide-react";

export default async function ProductDetail({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const resolvedParams = await params;
  const productId = resolvedParams.id;

  // In a real app, fetch data based on ID. Hardcoding for UI demo.
  const product = {
    id: productId,
    category: "Đá Marble",
    title: "Đá Marble Calacatta",
    description: "Đá marble Ý cao cấp với vân vàng và xám đặc trưng. Hoàn hảo để tạo không gian sang trọng cho mọi ngôi nhà.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop",
    thumbnails: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=500&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=500&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=500&auto=format&fit=crop"
    ],
    origin: "Ý",
    type: "Đá Marble",
    applications: ["Mặt Bếp", "Bàn Lavabo", "Ốp Tường", "Lát Sàn"],
    features: [
      "Chịu Nhiệt Tốt",
      "Chống Trầy Xước",
      "Dễ Vệ Sinh",
      "Bảo Hành Trọn Đời"
    ]
  };

  return (
    <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8 bg-white min-h-screen">
      <div className="mb-8">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
          <ArrowLeft className="h-4 w-4" />
          Quay Lại Sản Phẩm
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left: Images */}
        <div className="space-y-4">
          <div className="aspect-square w-full overflow-hidden rounded-2xl bg-slate-100">
            <img 
              src={product.image} 
              alt={product.title}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="grid grid-cols-3 gap-4">
            {product.thumbnails.map((thumb, index) => (
              <div key={index} className="aspect-square w-full overflow-hidden rounded-xl bg-slate-100 cursor-pointer hover:opacity-80 transition-opacity">
                <img src={thumb} alt={`Thumbnail ${index + 1}`} className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Right: Details */}
        <div className="flex flex-col">
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">{product.category}</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{product.title}</h1>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            {product.description}
          </p>

          {/* Info Box */}
          <div className="mt-8 grid grid-cols-2 gap-4 rounded-xl bg-slate-50 p-6 border border-slate-100">
            <div>
              <p className="text-sm text-slate-500">Xuất Xứ</p>
              <p className="mt-1 font-semibold text-slate-900">{product.origin}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Loại</p>
              <p className="mt-1 font-semibold text-slate-900">{product.type}</p>
            </div>
          </div>

          {/* Applications */}
          <div className="mt-8">
            <h3 className="text-lg font-bold text-slate-900">Ứng Dụng</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {product.applications.map((app, index) => (
                <span key={index} className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-800">
                  {app}
                </span>
              ))}
            </div>
          </div>

          {/* Features */}
          <div className="mt-8">
            <h3 className="text-lg font-bold text-slate-900">Đặc Điểm</h3>
            <ul className="mt-4 space-y-2">
              {product.features.map((feature, index) => (
                <li key={index} className="flex items-center text-slate-700">
                  <span className="mr-2 h-1.5 w-1.5 rounded-full bg-slate-800"></span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Actions */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link 
              href="/quote"
              className="flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 transition-colors"
            >
              Yêu Cầu Báo Giá
            </Link>
            <a 
              href="https://zalo.me/0123456789"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              Chat qua Zalo
            </a>
            <a 
              href="tel:0123456789"
              className="sm:col-span-2 flex items-center justify-center gap-2 rounded-lg bg-[#10b981] px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#059669] transition-colors"
            >
              <Phone className="h-4 w-4" />
              Gọi Ngay: 0123 456 789
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}

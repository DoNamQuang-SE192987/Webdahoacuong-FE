import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Product } from "@/types/admin";

async function getProducts(): Promise<Product[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4491'}/api/products`, { cache: 'no-store' });
    const json = await res.json();
    return json.data || [];
  } catch (error) {
    return [];
  }
}

export async function FeaturedProducts() {
  const products = await getProducts();

  return (
    <section id="products" className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Sản Phẩm Nổi Bật</h2>
          <p className="mt-4 text-lg text-slate-600">
            Khám phá bộ sưu tập đá granite và marble cao cấp
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <Link href={`/product/${product.id}`} key={product.id} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:shadow-md block">
              <div className="relative h-64 w-full overflow-hidden">
                <img 
                  src={product.image?.startsWith('http') ? product.image : `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4491'}${product.image}`} 
                  alt={product.name} 
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">{product.name}</h3>
                <p className="mt-1 font-semibold text-emerald-600">{product.price}</p>
                <p className="mt-2 text-sm text-slate-600 line-clamp-2">{product.description}</p>
              </div>
            </Link>
          ))}
          {products.length === 0 && (
            <div className="col-span-full text-center py-12 text-slate-500">Chưa có sản phẩm nào.</div>
          )}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#products"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 hover:text-emerald-600 transition-colors"
          >
            Xem Tất Cả Sản Phẩm
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

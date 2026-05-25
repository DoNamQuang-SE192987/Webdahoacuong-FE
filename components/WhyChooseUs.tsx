import { Award, ShieldCheck, Clock, Star } from "lucide-react";

const features = [
  {
    title: "Hơn 20 Năm Kinh Nghiệm",
    description: "Tay nghề cao và thi công chuyên nghiệp",
    icon: Award,
  },
  {
    title: "Bảo Hành Chất Lượng",
    description: "Vật liệu cao cấp với bảo hành trọn đời",
    icon: ShieldCheck,
  },
  {
    title: "Phục Vụ Nhanh Chóng",
    description: "Thời gian từ báo giá đến thi công nhanh gọn",
    icon: Clock,
  },
  {
    title: "Giá Tốt Nhất",
    description: "Giá cạnh tranh nhưng không giảm chất lượng",
    icon: Star,
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Tại Sao Chọn Chúng Tôi</h2>
          <p className="mt-4 text-lg text-slate-600">
            Đối tác tin cậy cho giải pháp đá cao cấp
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="flex flex-col items-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-900 text-white mb-6">
                  <Icon className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">{feature.title}</h3>
                <p className="mt-2 text-sm text-slate-600 max-w-xs">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

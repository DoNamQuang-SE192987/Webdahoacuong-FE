import { Lead, Product, Project } from "../types/admin";

export const initialLeads: Lead[] = [
  { id: "1", customerName: "Nguyễn Văn A", phoneNumber: "0901234567", status: "NEW", createdDate: "2026-05-08" },
  { id: "2", customerName: "Trần Thị B", phoneNumber: "0987654321", status: "CONTACTED", createdDate: "2026-05-07" },
  { id: "3", customerName: "Lê Văn C", phoneNumber: "0912345678", status: "COMPLETED", createdDate: "2026-05-05" },
  { id: "4", customerName: "Phạm Thu D", phoneNumber: "0934567890", status: "NEW", createdDate: "2026-05-08" },
];

export const initialProducts: Product[] = [
  {
    id: "1",
    name: "Đá Marble Calacatta",
    price: "2.500.000đ/m2",
    description: "Đá marble Ý cao cấp với vân vàng và xám đặc trưng.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: "2",
    name: "Đá Granite Black Galaxy",
    price: "1.800.000đ/m2",
    description: "Đá granite đen sang trọng với đốm vàng.",
    image: "https://images.unsplash.com/photo-1556910103-1c02745a872f?q=80&w=2070&auto=format&fit=crop"
  }
];

export const initialProjects: Project[] = [
  {
    id: "1",
    title: "Cải Tạo Bếp Hiện Đại",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: "2",
    title: "Phòng Tắm Sang Trọng",
    image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?q=80&w=2069&auto=format&fit=crop"
  }
];

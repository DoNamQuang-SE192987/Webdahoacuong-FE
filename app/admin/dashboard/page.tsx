"use client";

import { useAdminStore } from "@/store/useAdminStore";
import { Users, Package, TrendingUp, CheckCircle } from "lucide-react";

export default function DashboardPage() {
  const { leads, products } = useAdminStore();

  const totalLeads = leads.length;
  const newLeads = leads.filter(l => l.status === "NEW").length;
  const contactedLeads = leads.filter(l => l.status === "CONTACTED").length;
  const totalProducts = products.length;

  const stats = [
    { name: "Total Leads", stat: totalLeads.toString(), icon: Users, bgColor: "bg-blue-50", iconColor: "text-blue-600" },
    { name: "New Leads", stat: newLeads.toString(), icon: TrendingUp, bgColor: "bg-emerald-50", iconColor: "text-emerald-600" },
    { name: "Contacted Leads", stat: contactedLeads.toString(), icon: CheckCircle, bgColor: "bg-amber-50", iconColor: "text-amber-600" },
    { name: "Total Products", stat: totalProducts.toString(), icon: Package, bgColor: "bg-purple-50", iconColor: "text-purple-600" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight text-slate-900">Dashboard Overview</h1>
      <p className="mt-1 text-sm text-slate-500">
        Hiệu suất và tổng quan dữ liệu hệ thống.
      </p>

      <dl className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => (
          <div
            key={item.name}
            className="relative overflow-hidden rounded-2xl bg-white px-4 pb-12 pt-5 shadow-sm ring-1 ring-slate-200 sm:px-6 sm:pt-6 hover:shadow-md transition-shadow"
          >
            <dt>
              <div className={`absolute rounded-xl ${item.bgColor} p-3`}>
                <item.icon className={`h-6 w-6 ${item.iconColor}`} aria-hidden="true" />
              </div>
              <p className="ml-16 truncate text-sm font-medium text-slate-500">{item.name}</p>
            </dt>
            <dd className="ml-16 flex items-baseline pb-6 sm:pb-7">
              <p className="text-2xl font-semibold text-slate-900">{item.stat}</p>
            </dd>
          </div>
        ))}
      </dl>
      
      {/* Could add a recent leads or recent products table here to make dashboard fuller */}
    </div>
  );
}

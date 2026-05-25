"use client";

import { useAdminStore } from "@/store/useAdminStore";
import { LeadStatus } from "@/types/admin";
import { Eye, Edit, Trash2 } from "lucide-react";
import clsx from "clsx";

const statusColors: Record<LeadStatus, string> = {
  NEW: "bg-emerald-100 text-emerald-700 ring-emerald-600/20",
  CONTACTED: "bg-amber-100 text-amber-700 ring-amber-600/20",
  COMPLETED: "bg-slate-100 text-slate-700 ring-slate-600/20",
};

export default function LeadsPage() {
  const { leads, updateLeadStatus, deleteLead } = useAdminStore();

  return (
    <div>
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Lead Management</h1>
          <p className="mt-2 text-sm text-slate-500">
            Danh sách tất cả các yêu cầu báo giá từ khách hàng.
          </p>
        </div>
      </div>
      
      <div className="mt-8 flow-root">
        <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
          <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
            <div className="overflow-hidden shadow-sm ring-1 ring-slate-200 sm:rounded-2xl bg-white">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-slate-900 sm:pl-6">
                      Tên Khách Hàng
                    </th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-slate-900">
                      Số Điện Thoại
                    </th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-slate-900">
                      Ngày Tạo
                    </th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-slate-900">
                      Trạng Thái
                    </th>
                    <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                      <span className="sr-only">Actions</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {leads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-slate-50 transition-colors">
                      <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-slate-900 sm:pl-6">
                        {lead.customerName}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-slate-500">
                        {lead.phoneNumber}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-slate-500">
                        {lead.createdDate}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm">
                        <select
                          value={lead.status}
                          onChange={(e) => updateLeadStatus(lead.id, e.target.value as LeadStatus)}
                          className={clsx(
                            "rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset cursor-pointer focus:outline-none focus:ring-2 focus:ring-slate-900",
                            statusColors[lead.status]
                          )}
                        >
                          <option value="NEW" className="bg-white text-slate-900">NEW</option>
                          <option value="CONTACTED" className="bg-white text-slate-900">CONTACTED</option>
                          <option value="COMPLETED" className="bg-white text-slate-900">COMPLETED</option>
                        </select>
                      </td>
                      <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                        <div className="flex items-center justify-end gap-2">
                          <button className="text-blue-600 hover:text-blue-900 p-1 rounded-md hover:bg-blue-50 transition-colors">
                            <Eye className="h-4 w-4" />
                          </button>
                          <button 
                            onClick={() => deleteLead(lead.id)}
                            className="text-red-600 hover:text-red-900 p-1 rounded-md hover:bg-red-50 transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {leads.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-sm text-slate-500">
                        Không có dữ liệu.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { useAdminStore } from "@/store/useAdminStore";
import { Plus, Edit, Trash2, X, Upload } from "lucide-react";
import { Product } from "@/types/admin";
import { getImageUrl } from "@/services/api";

export default function ProductsPage() {
  const { products, addProduct, deleteProduct } = useAdminStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Form State
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setImagePreview(url);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) {
      alert("Vui lòng chọn ảnh!");
      return;
    }
    
    const formData = new FormData();
    formData.append("name", name);
    formData.append("price", price);
    formData.append("description", description);
    formData.append("image", selectedFile);

    await addProduct(formData);
    
    // Reset
    setName("");
    setPrice("");
    setDescription("");
    setImagePreview(null);
    setSelectedFile(null);
    setIsModalOpen(false);
  };

  return (
    <div>
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Product Management</h1>
          <p className="mt-2 text-sm text-slate-500">
            Quản lý danh sách các loại đá hiện có trong cửa hàng.
          </p>
        </div>
        <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 transition-colors"
          >
            <Plus className="h-4 w-4" />
            Thêm Sản Phẩm
          </button>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <div key={product.id} className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition-all hover:shadow-md">
            <div className="aspect-[4/3] bg-slate-100 relative group-hover:opacity-75 transition-opacity">
              <img src={getImageUrl(product.image)} alt={product.name} className="h-full w-full object-cover" />
              <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="rounded-full bg-white p-1.5 text-slate-600 shadow-sm hover:text-slate-900">
                  <Edit className="h-4 w-4" />
                </button>
                <button 
                  onClick={() => deleteProduct(product.id)}
                  className="rounded-full bg-white p-1.5 text-red-600 shadow-sm hover:text-red-900"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="flex flex-1 flex-col p-4">
              <h3 className="text-base font-bold text-slate-900">{product.name}</h3>
              <p className="mt-1 text-sm font-medium text-emerald-600">{product.price}</p>
              <p className="mt-2 text-sm text-slate-500 line-clamp-2">{product.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Add Modal */}
      {isModalOpen && (
        <div className="relative z-50" aria-labelledby="modal-title" role="dialog" aria-modal="true">
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm transition-opacity" />
          
          <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
            <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
              <div className="relative transform overflow-hidden rounded-2xl bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg">
                <div className="border-b border-slate-100 px-6 py-4 flex items-center justify-between">
                  <h3 className="text-lg font-bold leading-6 text-slate-900" id="modal-title">Thêm Sản Phẩm Mới</h3>
                  <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-500">
                    <X className="h-5 w-5" />
                  </button>
                </div>
                
                <form onSubmit={handleSubmit} className="px-6 py-6 space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-900">Ảnh Sản Phẩm</label>
                    <div className="mt-2 flex justify-center rounded-xl border border-dashed border-slate-300 px-6 py-8">
                      <div className="text-center">
                        {imagePreview ? (
                          <div className="relative h-32 w-32 mx-auto rounded-lg overflow-hidden">
                            <img src={imagePreview} alt="Preview" className="h-full w-full object-cover" />
                            <button type="button" onClick={() => setImagePreview(null)} className="absolute top-1 right-1 bg-white rounded-full p-1 shadow">
                              <X className="h-3 w-3 text-red-500" />
                            </button>
                          </div>
                        ) : (
                          <>
                            <Upload className="mx-auto h-10 w-10 text-slate-300" aria-hidden="true" />
                            <div className="mt-4 flex text-sm leading-6 text-slate-600 justify-center">
                              <label
                                htmlFor="file-upload"
                                className="relative cursor-pointer rounded-md bg-white font-semibold text-slate-900 focus-within:outline-none focus-within:ring-2 focus-within:ring-slate-900 focus-within:ring-offset-2 hover:text-slate-800"
                              >
                                <span>Upload a file</span>
                                <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleImageChange} accept="image/*" />
                              </label>
                            </div>
                            <p className="text-xs leading-5 text-slate-500">PNG, JPG, GIF up to 10MB</p>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="name" className="block text-sm font-medium leading-6 text-slate-900">Tên Sản Phẩm</label>
                    <input
                      type="text"
                      name="name"
                      id="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-2 block w-full rounded-md border-0 py-2.5 px-3 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-slate-900 sm:text-sm sm:leading-6"
                    />
                  </div>

                  <div>
                    <label htmlFor="price" className="block text-sm font-medium leading-6 text-slate-900">Giá (VND)</label>
                    <input
                      type="text"
                      name="price"
                      id="price"
                      required
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      placeholder="VD: 2.500.000đ/m2"
                      className="mt-2 block w-full rounded-md border-0 py-2.5 px-3 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-slate-900 sm:text-sm sm:leading-6"
                    />
                  </div>

                  <div>
                    <label htmlFor="description" className="block text-sm font-medium leading-6 text-slate-900">Mô tả</label>
                    <textarea
                      id="description"
                      name="description"
                      rows={3}
                      required
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="mt-2 block w-full rounded-md border-0 py-2.5 px-3 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-slate-900 sm:text-sm sm:leading-6"
                    />
                  </div>

                  <div className="mt-6 flex items-center justify-end gap-x-3 border-t border-slate-100 pt-6">
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="rounded-md px-4 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-50 transition-colors"
                    >
                      Hủy
                    </button>
                    <button
                      type="submit"
                      className="rounded-md bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
                    >
                      Lưu Sản Phẩm
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

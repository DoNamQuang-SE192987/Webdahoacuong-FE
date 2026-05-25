"use client";

import { useState } from "react";
import { useAdminStore } from "@/store/useAdminStore";
import { Plus, Trash2, X, Upload } from "lucide-react";
import { getImageUrl } from "@/services/api";

export default function ProjectsPage() {
  const { projects, addProject, deleteProject } = useAdminStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Form State
  const [title, setTitle] = useState("");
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
    formData.append("title", title);
    formData.append("image", selectedFile);

    await addProject(formData);
    
    // Reset
    setTitle("");
    setImagePreview(null);
    setSelectedFile(null);
    setIsModalOpen(false);
  };

  return (
    <div>
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Project Gallery</h1>
          <p className="mt-2 text-sm text-slate-500">
            Quản lý thư viện hình ảnh các dự án đã hoàn thành.
          </p>
        </div>
        <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 transition-colors"
          >
            <Plus className="h-4 w-4" />
            Thêm Dự Án
          </button>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <div key={project.id} className="group relative overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
            <div className="aspect-[4/3] bg-slate-100 relative">
              <img src={getImageUrl(project.image)} alt={project.title} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                <div className="flex items-end justify-between">
                  <h3 className="text-lg font-bold text-white">{project.title}</h3>
                  <button 
                    onClick={() => deleteProject(project.id)}
                    className="rounded-full bg-white/20 p-2 text-white hover:bg-red-500 hover:text-white backdrop-blur-sm transition-all"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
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
                  <h3 className="text-lg font-bold leading-6 text-slate-900" id="modal-title">Thêm Hình Ảnh Dự Án</h3>
                  <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-500">
                    <X className="h-5 w-5" />
                  </button>
                </div>
                
                <form onSubmit={handleSubmit} className="px-6 py-6 space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-900">Ảnh Công Trình</label>
                    <div className="mt-2 flex justify-center rounded-xl border border-dashed border-slate-300 px-6 py-8">
                      <div className="text-center">
                        {imagePreview ? (
                          <div className="relative h-40 w-full mx-auto rounded-lg overflow-hidden">
                            <img src={imagePreview} alt="Preview" className="h-full w-full object-cover" />
                            <button type="button" onClick={() => setImagePreview(null)} className="absolute top-2 right-2 bg-white rounded-full p-1.5 shadow">
                              <X className="h-4 w-4 text-red-500" />
                            </button>
                          </div>
                        ) : (
                          <>
                            <Upload className="mx-auto h-10 w-10 text-slate-300" aria-hidden="true" />
                            <div className="mt-4 flex text-sm leading-6 text-slate-600 justify-center">
                              <label
                                htmlFor="project-upload"
                                className="relative cursor-pointer rounded-md bg-white font-semibold text-slate-900 focus-within:outline-none hover:text-slate-800"
                              >
                                <span>Upload a photo</span>
                                <input id="project-upload" name="project-upload" type="file" className="sr-only" onChange={handleImageChange} accept="image/*" />
                              </label>
                            </div>
                            <p className="text-xs leading-5 text-slate-500">High res PNG, JPG</p>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="title" className="block text-sm font-medium leading-6 text-slate-900">Tên Dự Án</label>
                    <input
                      type="text"
                      name="title"
                      id="title"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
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
                      className="rounded-md bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 transition-colors"
                    >
                      Tải Lên Thư Viện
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
